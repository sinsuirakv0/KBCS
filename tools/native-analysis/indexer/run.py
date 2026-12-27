import argparse
import contextlib
import ctypes
import json
import os
import re
import subprocess
import time
import urllib.parse
import urllib.request
import zipfile
import shutil
from pathlib import Path

from indexer.store import LOCAL, configure_output, connect, digest, import_index, read_json, sync_results, write_json
from indexer.memory import enforce_memory
from indexer.network import tool_env


@contextlib.contextmanager
def locked(path):
    # OSロックなのでプロセス終了時には解除される。
    with Path(path).open('a+b') as stream:
        if stream.seek(0, 2) == 0:
            stream.write(b'0')
            stream.flush()
        stream.seek(0)
        if os.name == 'nt':
            import msvcrt
            msvcrt.locking(stream.fileno(), msvcrt.LK_NBLCK, 1)
        else:
            import fcntl
            fcntl.flock(stream, fcntl.LOCK_EX | fcntl.LOCK_NB)
        try:
            yield
        finally:
            if os.name == 'nt':
                stream.seek(0)
                msvcrt.locking(stream.fileno(), msvcrt.LK_UNLCK, 1)


def peak_memory(process):
    if os.name != 'nt':
        try:
            values = dict(line.split(':', 1) for line in Path(f'/proc/{process.pid}/status').read_text().splitlines() if ':' in line)
            return int(values.get('VmHWM', '0 kB').split()[0]) * 1024
        except (OSError, ValueError):
            return None
    from ctypes import wintypes

    class Counters(ctypes.Structure):
        _fields_ = [('cb', wintypes.DWORD), ('faults', wintypes.DWORD)] + [
            (name, ctypes.c_size_t) for name in ('peak', 'working', 'pool_peak', 'pool',
                                               'nonpaged_peak', 'nonpaged', 'pagefile', 'pagefile_peak')]
    counters = Counters()
    counters.cb = ctypes.sizeof(counters)
    call = ctypes.windll.psapi.GetProcessMemoryInfo
    call.argtypes = [wintypes.HANDLE, ctypes.c_void_p, wintypes.DWORD]
    if call(wintypes.HANDLE(int(process._handle)), ctypes.byref(counters), counters.cb):
        return counters.peak
    return None


def stop_process(process):
    if os.name == 'nt':
        subprocess.run(['taskkill', '/PID', str(process.pid), '/T', '/F'],
                       stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=20)
    else:
        import signal
        try:
            os.killpg(process.pid, signal.SIGKILL)
        except ProcessLookupError:
            pass


def headless(config, root, snapshot, mode, timeout, initialize=False, analyze_existing=False):
    ghidra = Path(config['ghidra_home'])
    java = Path(config['java_home']) / 'bin' / ('java.exe' if os.name == 'nt' else 'java')
    heap = config.get('heap', '512M')
    if not re.fullmatch(r'\d+[mMgG]', heap):
        raise ValueError('Invalid heap value')
    if not root.resolve().is_relative_to((LOCAL / 'cache').resolve()):
        raise ValueError('Analysis project is outside the isolated work tree')
    project = root / 'project'
    project.mkdir(exist_ok=True)
    existing = project / 'cache.gpr'
    if not existing.exists() and snapshot.suffix == '.zip':
        raise RuntimeError('Project is missing; restore backup-project.zip to the project directory first')
    arguments = (['-process', config['program']] + ([] if analyze_existing else ['-readOnly'])) if existing.exists() else ['-import', str(snapshot)]
    analysis_limit = config.get('analysis_timeout_seconds', 600)
    analysis = (['-analysisTimeoutPerFile', str(analysis_limit)] if analysis_limit else []) if initialize or analyze_existing else ['-noanalysis']
    script = Path(__file__).resolve().parents[1] / 'ghidra'
    command = [str(java), '-Djava.system.class.loader=ghidra.GhidraClassLoader',
               '-Dfile.encoding=UTF8', '-Djava.awt.headless=true', '-Xmx' + heap,
               '-XX:ParallelGCThreads=1', '-XX:CICompilerCount=2',
               '-cp', str(ghidra / 'Ghidra/Framework/Utility/lib/Utility.jar'),
               'ghidra.Ghidra', 'ghidra.app.util.headless.AnalyzeHeadless',
               str(project), 'cache', *arguments, *analysis, '-max-cpu', '1',
               '-scriptPath', str(script), '-postScript']
    if mode == 'structure':
        command.extend(['ExportStructure.java', str(root), mode, config['sha256']])
    else:
        command.extend(['ExportCache.java', str(root), mode, str(timeout),
                        config.get('decompiler_style', 'decompile'), str(config.get('script_batch_seconds', 0))])
    log = root / ('full-analysis.log' if analyze_existing else 'initial-analysis.log' if initialize else f'{mode}.log')
    tick = time.perf_counter()
    peak = 0
    native_peak = 0
    next_memory_check = tick
    # JVMを直接起動して対象プロセスだけのメモリを測る。子孫デコンパイラは含まない。
    with log.open('w', encoding='utf-8') as output:
        priority = subprocess.BELOW_NORMAL_PRIORITY_CLASS if os.name == 'nt' else 0
        process = subprocess.Popen(command, stdout=output, stderr=subprocess.STDOUT, creationflags=priority, start_new_session=os.name != 'nt', env=tool_env(), cwd=LOCAL)
        try:
            batch_limit = config.get('batch_timeout_seconds', 900)
            deadline = tick + batch_limit if batch_limit else None
            while process.poll() is None:
                peak = max(peak, peak_memory(process) or 0)
                if time.perf_counter() >= next_memory_check:
                    native_private, _ = enforce_memory(process.pid, root, config.get('native_memory_limit_mb', 1536))
                    native_peak = max(native_peak, native_private)
                    next_memory_check = time.perf_counter() + 2
                if deadline is not None and time.perf_counter() > deadline:
                    stop_process(process)
                    raise TimeoutError('Batch timed out; completed journal entries can be resumed')
                time.sleep(0.5)
            if process.returncode:
                raise RuntimeError(f'Headless failed; inspect {log}')
        finally:
            if process.poll() is None:
                stop_process(process)
            process.wait()
    # Ghidraはスクリプト失敗でも終了値0を返すことがある。
    text = log.read_text(encoding='utf-8', errors='replace')
    marker = {'index': 'Cache index:', 'decompile': 'Cache decompilation complete',
              'structure': 'Structure export complete:'}[mode]
    if marker not in text:
        raise RuntimeError(f'Export script did not complete; inspect {log}')
    return {'wall_seconds': time.perf_counter()-tick, 'jvm_peak_working_set_bytes': peak,
            'heap_limit': heap, 'decompiler_child_memory_included': False,
            'native_observed_peak_private_bytes': native_peak,
            'native_memory_limit_mb': config.get('native_memory_limit_mb', 1536),
            'decompiler_style': config.get('decompiler_style', 'decompile'),
            'native_memory_measurement': 'private_bytes' if os.name == 'nt' else 'rss'}
