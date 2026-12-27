import argparse
import contextlib
import hashlib
import http.client
import itertools
import json
import os
import re
import shutil
import sqlite3
import subprocess
import tarfile
import tempfile
import time
import urllib.request
import zipfile
import zlib
from pathlib import Path

from indexer.apk import acquire_split, validate_split_source
from indexer.complete import build_reference
from indexer.checkpoint_origin import CHECKPOINT_NAME, checkpoint_candidates, uploaded_assets
from indexer.network import ATTEMPTS, bind_checkpoint, download_asset, gh, gh_json as api, http_status, retry, tool_env
from indexer.run import headless, locked
from indexer.store import LOCAL, configure_output, digest, import_index, read_json, sync_results, write_json

from indexer.split_guard import PRIVATE_REPO as REPO, require_split, require_split_context, source_revision
RESEARCH = Path(__file__).resolve().parents[1]
STATE = {'ci-plan.json', 'ci-status.json', 'identity.json', 'index.jsonl', 'results.jsonl',
         'cache.sqlite', 'reference-summary.json', 'analysis-complete.json', 'catalog.tsv',
         'external-functions.tsv', 'README.md', 'memory-events.jsonl', 'index.log', 'decompile.log'}
REQUIRED_STATE = {'ci-plan.json', 'identity.json', 'index.jsonl', 'cache.sqlite', 'analysis-complete.json'}
CHECKPOINT_BYTES = 4 * 1024**3
ASSET_BYTES = 2 * 1024**3
INVENTORY_BYTES = 64 * 1024**2


def public_only(*, write=False):
    # 実行は公開の信頼済みworkflow、データの保管は固定した別の非公開repo。
    require_split_context(os.environ, write=write)
    require_split(os.environ, api(f'repos/{REPO}'), write=write)


def download_runtime(url, target):
    partial = target.with_suffix('.partial')
    if partial.exists() or partial.is_symlink(): raise ValueError('Runtime download collision')
    with urllib.request.urlopen(url, timeout=120) as source, partial.open('xb') as output:
        shutil.copyfileobj(source, output, 1024 * 1024)
        length = source.headers.get('Content-Length')
        if length is not None and output.tell() < int(length):
            raise http.client.IncompleteRead(b'', int(length) - output.tell())
    return partial


def runtime_cache(*, allow_download=True):
    original=Path(os.environ['KBCS_PUBLIC_TOOL_CACHE'])
    root=original.resolve()
    if original.is_symlink() or root != original: raise ValueError('Unsafe runtime cache path')
    if root.is_relative_to(LOCAL) or LOCAL.is_relative_to(root):
        raise ValueError('Public tool cache overlaps private work')
    root.mkdir(parents=True,exist_ok=True)
    runtime=read_json(RESEARCH/'ghidra/runtime.json')
    for name,filename in (('ghidra','ghidra.zip'),('apktool','apktool.jar')):
        item=runtime[name]; target=root/filename
        if not item['url'].startswith('https://github.com/') or not re.fullmatch('[a-f0-9]{64}',item['sha256']):
            raise ValueError('Invalid pinned runtime')
        if target.is_symlink() or (target.exists() and (not target.is_file() or target.stat().st_nlink!=1)):
            raise ValueError('Unsafe public runtime cache')
        if not target.exists() and not allow_download: raise ValueError('Verified runtime cache missing')
        obtained=target if target.exists() else download_runtime(item['url'],target)
        if digest(obtained)!=item['sha256']: raise ValueError('Runtime digest mismatch')
        if obtained!=target: obtained.replace(target)
    return root

def setup(*, apk_only=False):
    root=LOCAL/'runtime';root.mkdir(parents=True,exist_ok=True)
    cached=runtime_cache(allow_download=False)
    runtime=read_json(RESEARCH/'ghidra/runtime.json')
    for name in ('ghidra.zip','apktool.jar'):
        target=root/name
        if target.exists() or target.is_symlink(): raise ValueError('Runtime reuse collision')
        shutil.copyfile(cached/name,target)
        key='ghidra' if name=='ghidra.zip' else 'apktool'
        if digest(target)!=runtime[key]['sha256']: raise ValueError('Runtime copy digest mismatch')
    with open(os.environ['GITHUB_ENV'], 'a', encoding='utf-8') as output:
        output.write(f'APKTOOL={root.resolve() / "apktool.jar"}\n')
    if apk_only:
        return
    ghidra = root / f"ghidra_{runtime['ghidra_version']}_PUBLIC"
    utility = Path('Ghidra/Framework/Utility/lib/Utility.jar')
    if not ghidra.exists():
        with tempfile.TemporaryDirectory(prefix='.runtime-', dir=root) as directory:
            staging = Path(directory).resolve()
            with zipfile.ZipFile(root / 'ghidra.zip') as archive:
                for member in archive.infolist():
                    if not (staging / member.filename).resolve().is_relative_to(staging) or (member.external_attr >> 16) & 0o170000 == 0o120000:
                        raise ValueError('Unsafe runtime ZIP member')
                archive.extractall(staging)
            extracted = staging / ghidra.name
            if not (extracted / utility).is_file():
                raise RuntimeError('Ghidra runtime is incomplete')
            # ZIP展開時にUnix実行属性が失われるため、公式のnative実行物だけに付ける。
            for folder in extracted.glob('Ghidra/*/*/os/linux_*'):
                for path in folder.iterdir():
                    if path.is_file():
                        path.chmod(path.stat().st_mode | 0o111)
            extracted.rename(ghidra)
    if not (ghidra / utility).is_file():
        raise RuntimeError('Ghidra runtime is incomplete')
    with open(os.environ['GITHUB_ENV'], 'a', encoding='utf-8') as output:
        output.write(f'GHIDRA_HOME={ghidra.resolve()}\n')


def plan(data, label, java_version, total_mb):
    if not re.fullmatch(r'[A-Za-z0-9_-]{1,40}', label):
        raise ValueError('Invalid revision label')
    if total_mb < 6144:
        raise RuntimeError('At least 6 GiB RAM is required; no paid runner fallback')
    manifest = read_json(RESEARCH / 'manifest.json')
    hashes = manifest['implementation_sha256']
    if any(digest(RESEARCH / name) != value for name,value in hashes.items()):
        raise ValueError('Public analysis tool digest mismatch')

    result = {'input': data, 'label': label, 'java': java_version, 'tools': hashes,
              'heap': '1024M', 'native_memory_limit_mb': min(8192, total_mb - 3072),
              'function_timeout_seconds': 900, 'script_batch_seconds': 1200, 'schema': 2,
              'tool_set': 'public-analysis-v2'}
    result['plan_sha256'] = hashlib.sha256(json.dumps(result, sort_keys=True).encode()).hexdigest()
    result['revision'] = result['plan_sha256'][:16]
    return result


def allowed(name):
    return name in STATE or bool(re.fullmatch(r'(code/[0-9a-f]+\.c|assembly/[0-9a-f]+\.asm)', name))


def index_digest(path):
    result = hashlib.sha256()
    with path.open(encoding='utf-8-sig') as source:
        for line in source:
            row = json.loads(line)
            if row['type'] == 'complete':
                continue
            if row['type'] == 'program':
                row = {key: row[key] for key in ('type', 'sha256', 'language', 'image_base', 'ghidra', 'function_count')}
            result.update(json.dumps(row, sort_keys=True, ensure_ascii=False).encode('utf-8'))
            result.update(b'\n')
    return result.hexdigest()


def release_state(tag):
    try:
        return api(f'repos/{REPO}/releases/tags/{tag}')
    except subprocess.CalledProcessError as error:
        if http_status(error) != 404:
            raise
        return None


def unpack_checkpoint(staging, name, assets, tag, revision):
    root = staging / 'cache'
    hashes = {}
    for filename, limit in ((name + '.json', INVENTORY_BYTES), (name, ASSET_BYTES)):
        if not 0 < assets[filename]['size'] < limit:
            raise ValueError('Checkpoint asset size out of bounds')
        download_asset(REPO, tag, filename, staging)
        path = staging / filename
        hashes[filename] = digest(path)
        if assets[filename].get('digest') != 'sha256:' + hashes[filename] or path.stat().st_size != assets[filename]['size']:
            raise ValueError('Checkpoint asset digest mismatch')
    manifest = read_json(staging / (name + '.json'))
    if manifest['revision'] != revision or hashes[name] != manifest['sha256']:
        raise ValueError('Checkpoint identity mismatch')
    expected = {entry['path']: entry for entry in manifest['files']}
    if len(expected) != len(manifest['files']) or not REQUIRED_STATE <= expected.keys():
        raise ValueError('Incomplete checkpoint inventory')
    seen, total = set(), 0
    with tarfile.open(staging / name, 'r|gz') as archive:
        for member in archive:
            total += member.size
            if not member.isfile() or not allowed(member.name) or member.name not in expected or member.name in seen or member.size < 0 or total > CHECKPOINT_BYTES:
                raise ValueError('Unsafe checkpoint member')
            target = (root / member.name).resolve()
            if not target.is_relative_to(root.resolve()) or member.size != expected[member.name]['bytes']:
                raise ValueError('Checkpoint path/size mismatch')
            target.parent.mkdir(parents=True, exist_ok=True)
            with archive.extractfile(member) as source, target.open('wb') as output:
                shutil.copyfileobj(source, output, 1024 * 1024)
            if digest(target) != expected[member.name]['sha256']:
                raise ValueError('Checkpoint file digest mismatch')
            seen.add(member.name)
    if seen != expected.keys() or read_json(root / 'ci-plan.json')['revision'] != revision:
        raise ValueError('Incomplete checkpoint')
    return root


def restore(root, tag, revision):
    release = release_state(tag)
    if release is None:
        return
    if release.get('tag_name') != tag:
        raise ValueError('Private checkpoint Release tag mismatch')
    assets = uploaded_assets(release)
    candidates, unpaired = checkpoint_candidates(tag, assets)
    for name in unpaired:
        print(f'Rejected checkpoint pair: {name} (mixed origin metadata)', flush=True)
    for candidate in candidates[:3]:
        name = candidate.name
        if candidate.problem:
            # Metadata rejection consumes its original recovery-window position
            # without reading a single Release asset.
            print(f'Rejected checkpoint pair: {name} ({candidate.problem})', flush=True)
            continue
        # 正常な一式が揃うまで、作業ディレクトリには一切反映しない。
        with tempfile.TemporaryDirectory(prefix='.checkpoint-', dir=root.parent) as directory:
            try:
                restored = unpack_checkpoint(Path(directory), name, assets, tag, revision)
            except (ValueError, KeyError, TypeError, tarfile.TarError, EOFError, zlib.error) as error:
                print(f'Rejected invalid checkpoint: {name} ({type(error).__name__})', flush=True)
                continue
            restored.rename(root)
            print(f'Restored checkpoint: {name}', flush=True)
            return
    if candidates or unpaired:
        raise RuntimeError('No valid checkpoint among the latest three pairs; existing Release data was retained')


def upload_checkpoint(tag, archive, sidecar, archive_hash, *, keep=False):
    expected = {archive.name:(archive.stat().st_size,archive_hash),
                sidecar.name:(sidecar.stat().st_size,digest(sidecar))}
    # Single mutation attempt. Read back even if transport outcome is uncertain;
    # never rename/repost automatically over an unknown or partial result.
    release = release_state(tag)
    if release is None: raise RuntimeError('Checkpoint release is missing')
    pre = {a['name']:a for a in release['assets'] if a['name'] in expected}
    if pre: raise RuntimeError('Checkpoint names already exist; stop and reconcile')
    try:
        gh('release','upload',tag,str(archive),str(sidecar),'--repo',REPO,timeout=300)
    except (subprocess.CalledProcessError,subprocess.TimeoutExpired,RuntimeError):
        # Authentication/revoke ambiguity is fail-closed and may prevent reads.
        pass
    release = release_state(tag)
    if release is None: raise RuntimeError('Checkpoint upload not verified')
    uploaded = {a['name']:a for a in release['assets']
                if a['name'] in expected and a['state']=='uploaded'}
    if uploaded.keys()!=expected.keys() or any(
            (a['size'],a.get('digest'))!=(expected[name][0],'sha256:'+expected[name][1])
            for name,a in uploaded.items()):
        raise RuntimeError('Checkpoint upload unconfirmed; no retry')
    if not keep: archive.unlink();sidecar.unlink()

def stage_checkpoint(root, tag, sequence):
    output = LOCAL / 'ci-delivery'
    output.mkdir(exist_ok=True)
    run_id, attempt = os.environ['GITHUB_RUN_ID'], os.environ['GITHUB_RUN_ATTEMPT']
    if not run_id.isdigit() or not attempt.isdigit():
        raise ValueError('Invalid run identity')
    archive = output / f'checkpoint-{run_id}-{attempt}-{sequence}.tgz'
    files = []
    if archive.exists() or archive.is_symlink(): raise ValueError('Checkpoint stage collision')
    with tarfile.open(archive, 'x:gz', compresslevel=1) as target:
        for path in sorted(root.rglob('*')):
            name = path.relative_to(root).as_posix()
            if allowed(name):
                if path.is_symlink() or not path.is_file() or path.stat().st_nlink != 1 or not path.resolve().is_relative_to(root.resolve()):
                    raise ValueError('Unsafe checkpoint member')
                files.append({'path': name, 'bytes': path.stat().st_size, 'sha256': digest(path)})
                target.add(path, arcname=name, recursive=False)
    if archive.stat().st_size >= ASSET_BYTES or sum(entry['bytes'] for entry in files) > CHECKPOINT_BYTES:
        raise RuntimeError('Checkpoint exceeds the free Release asset size limit; no paid fallback')
    sidecar = archive.with_name(archive.name + '.json')
    archive_hash = digest(archive)
    write_json(sidecar, {'revision': read_json(root / 'ci-plan.json')['revision'],
                        'sha256': archive_hash, 'files': files})
    if sidecar.stat().st_size >= INVENTORY_BYTES:
        raise RuntimeError('Checkpoint inventory exceeds the restore memory budget')
    return [archive,sidecar]


def select_functions(root, style):
    attempted = set()
    journal = root / 'results.jsonl'
    if journal.exists():
        with journal.open(encoding='utf-8') as stream:
            for line in stream:
                try:
                    row = json.loads(line)
                    if row.get('style') == style and row['status'] == 'failed':
                        attempted.add(row['address'])
                except ValueError:
                    continue
    sync_results(root)
    with contextlib.closing(sqlite3.connect(root / 'cache.sqlite')) as db:
        candidates = db.execute("SELECT address FROM functions WHERE external=0 AND status!='cached' ORDER BY address")
        return list(itertools.islice((row[0] for row in candidates if row[0] not in attempted), 1000))


def decompile_batch(config, root, binary, style, selected, timeout, deadline):
    (root / 'requests.txt').write_text('\n'.join(selected), encoding='utf-8')
    for attempt in range(2):
        try:
            metrics = headless(config | {'decompiler_style': style, 'batch_timeout_seconds': max(1,min(config['batch_timeout_seconds'],int(deadline-time.monotonic())))}, root, binary, 'decompile', timeout)
        except (RuntimeError, TimeoutError) as error:
            metrics = {'interrupted': True, 'reason': type(error).__name__}
        pending = select_functions(root, style)
        if pending != selected:
            if metrics.get('interrupted'):
                print(f'{style}: preserving completed functions after a batch interruption', flush=True)
            return pending, metrics
        if attempt or time.monotonic() >= deadline:
            raise RuntimeError(f'{style}: no function progress; resume from the last checkpoint')
        print(f'{style}: no function progress; restarting the batch once', flush=True)


def ensure_release(tag, version, revision, plan_sha256):
    if release_state(tag) is not None: return
    try:
        gh('release','create',tag,'--repo',REPO,'--target',source_revision(),
           '--prerelease','--latest=false','--title',f'Native analysis {version} / {revision}',
           '--notes',f'KBCS public analyzer v2; plan-sha256={plan_sha256}')
    except (subprocess.CalledProcessError,subprocess.TimeoutExpired,RuntimeError):
        pass
    if release_state(tag) is None:
        raise RuntimeError('Private checkpoint release not verified; no retry')

def acquire_input(data, java_home, *, discover_library=False):
    if data['schemaVersion'] != 2: raise ValueError('Only verified split APK input is allowed')
    verified=acquire_split(Path(os.environ['APKTOOL']),str(java_home/'bin/java'),data,
                           discover_library=discover_library)
    library=next(row for row in verified['libraries'] if row['architecture']==data['architecture'] and row['library']==data['library'])
    if not discover_library and library['sha256']!=data['librarySha256']:
        raise ValueError('Pinned native library SHA-256 mismatch')
    return library

def prepare_plan(data,label):
    total_mb=int(next(line.split()[1] for line in Path('/proc/meminfo').read_text().splitlines() if line.startswith('MemTotal:')))//1024
    java_home=Path(os.environ['JAVA_HOME'])
    java_version=subprocess.check_output([str(java_home/'bin/java'),'-version'],stderr=subprocess.STDOUT,
        timeout=30,env=tool_env()).decode()
    return plan(data,label,java_version,total_mb)

def plan_root(settings):
    data=settings['input']
    if (not re.fullmatch(r'\d+\.\d+\.\d+',data['versionName']) or data['architecture']!='arm64-v8a'
        or not re.fullmatch('[a-f0-9]{64}',data['librarySha256']) or not re.fullmatch('[a-f0-9]{16}',settings['revision'])):
        raise ValueError('Invalid checkpoint identity')
    return LOCAL/'cache'/data['versionName']/data['architecture']/(data['librarySha256']+'-ci-'+settings['revision'])

def plan_tag(settings):
    data=settings['input']
    return f"native-analysis-{data['versionName']}-{data['architecture']}-{settings['revision']}"

def analysis_config(settings):
    return {'ghidra_home':os.environ['GHIDRA_HOME'],'java_home':os.environ['JAVA_HOME'],
        'heap':settings['heap'],'program':settings['input']['library'],
        'native_memory_limit_mb':settings['native_memory_limit_mb'],
        'analysis_timeout_seconds':0,'batch_timeout_seconds':3600,
        'script_batch_seconds':settings['script_batch_seconds']}

def initialize_index(root,binary,settings,deadline):
    # Rebuild ephemeral project after restoring a private checkpoint. Index
    # must match exactly before reusing previously cached function outputs.
    if shutil.disk_usage(root).free<3*1024**3:raise RuntimeError('Insufficient runner disk')
    data=settings['input'];config=analysis_config(settings)
    old=index_digest(root/'index.jsonl') if (root/'index.jsonl').exists() else None
    config['batch_timeout_seconds']=max(1,min(3600,int(deadline-time.monotonic())))
    metrics=headless(config,root,binary,'index',900,initialize=True)
    with (root/'index.jsonl').open(encoding='utf-8-sig') as stream:header=json.loads(stream.readline())
    if header['analysis_timed_out'] or not header['analysis_marked_complete']:
        raise RuntimeError('Ghidra analysis did not complete')
    if old and old!=index_digest(root/'index.jsonl'):
        raise RuntimeError('Rebuilt index changed; refuse cached pseudocode')
    identity={'version':data['versionName'],'version_code':data['versionCode'],'architecture':data['architecture'],
        'sha256':data['librarySha256'],'library':data['library'],'analysis_revision':settings['revision'],
        'analysis_timed_out':False,'snapshot_format':'ephemeral_project','source_manifest':data}
    import_index(root,identity);write_json(root/'identity.json',identity)
    write_json(root/'analysis-complete.json',metrics|{'index_sha256':index_digest(root/'index.jsonl')})
    if not (root/'ci-status.json').exists():write_json(root/'ci-status.json',{'complete':False})

def compute_decompile_slice(root,binary,settings,deadline):
    # Keyless 20-minute slice: many local batches may finish; one sealed
    # private checkpoint at its boundary, never discard an older verified remote pair.
    config=analysis_config(settings);progress=False
    for style in ('decompile','conservative','minimal'):
        selected=select_functions(root,style)
        while selected and time.monotonic()<deadline:
            selected,metrics=decompile_batch(config,root,binary,style,selected,settings['function_timeout_seconds'],deadline)
            write_json(root/'ci-status.json',{'complete':False,'style':style,'last_batch':metrics})
            progress=True
        if time.monotonic()>=deadline:break
    pending=any(select_functions(root,style) for style in ('decompile','conservative','minimal'))
    if not pending:
        report=build_reference(root)
        if report['internal'].get('pending',0):raise RuntimeError('Pending functions remain')
        write_json(root/'ci-status.json',{'complete':True,'report':report})
    return progress,not pending
