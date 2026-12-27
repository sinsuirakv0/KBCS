"""Same-job phase-sliced checkpoint pipeline. Keyless analysis only."""
from datetime import datetime,timezone
from pathlib import Path
import json,os,signal,sys,time
from indexer import arrival,ci,ci_structure,upstream
from indexer.run import locked
from indexer.store import LOCAL,read_json,write_json,digest
from indexer.network import bind_checkpoint,SOCKET
import phase_state as phase

def _stop(*_):raise KeyboardInterrupt
def emit(state,meta=None):
    result={'state':state}|(meta or {})
    with Path(os.environ['GITHUB_OUTPUT']).open('a',encoding='utf-8') as out:
        for k,v in result.items():out.write(f'{k}={v}\n')
def runtime_env():
    r=read_json(Path(__file__).parent/'ghidra/runtime.json')
    env={'APKTOOL':str(LOCAL/'runtime/apktool.jar'),
         'GHIDRA_HOME':str(LOCAL/'runtime'/f"ghidra_{r['ghidra_version']}_PUBLIC")}
    if any(not Path(p).resolve().is_relative_to((LOCAL/'runtime').resolve()) or not Path(p).exists() for p in env.values()):
        raise ValueError('Runtime path boundary')
    os.environ.update(env)
def isolated(keyless):
    if (os.readlink('/proc/self/ns/net')==os.environ['KBCS_PARENT_NETNS']
        or {row.split(':',1)[0].strip() for row in Path('/proc/net/dev').read_text().splitlines()[2:]}-{'lo'}
        or len(Path('/proc/net/route').read_text().splitlines())>1):
        raise ValueError('Network isolation not active')
    forbidden=('GH_TOKEN','GITHUB_TOKEN','KBCS_PUBLIC_READ_TOKEN','KBCS_PUBLIC_DEV_WRITE_PEM','KBCS_PUBLIC_APK_READ_PEM','KBCS_READ_APP_PRIVATE_KEY')
    if any(os.environ.get(n) for n in forbidden) or (keyless and os.environ.get(SOCKET)):
        raise ValueError('Credential inherited by compute worker')
    if not keyless and not os.environ.get(SOCKET):raise ValueError('Missing phase RPC')
def settings():
    s=read_json(LOCAL/'checkpoint-plan.json')
    if not s.get('plan_sha256'):raise ValueError('Missing plan')
    return s
def verified_input():
    data=read_json(LOCAL/'ci-upstream.json');root=LOCAL/'apk'/str(data['compactVersion'])
    proof=read_json(root/'verified.json');enriched=proof['version']
    if {k:v for k,v in enriched.items() if k!='librarySha256'}!=data:raise ValueError('Input identity changed')
    binary=root/'libraries'/data['architecture']/data['library']
    if (binary.is_symlink() or not binary.is_file() or not binary.resolve().is_relative_to(root.resolve())
       or digest(binary)!=enriched['librarySha256']):raise ValueError('Verified native input changed')
    return enriched,binary
def context():
    plan=settings();data,binary=verified_input()
    if data!=plan['input']:raise ValueError('Plan input changed')
    root=ci.plan_root(plan);tag=ci.plan_tag(plan)
    return plan,binary,root,tag
def commit(action):
    if action=='commit-acquire':
        return phase.commit('acquire-receipt.json',{'acquired'})
    if action=='commit-restore':
        return phase.commit('restore-receipt.json',{'ready','complete'})
    if action=='commit-publish':
        s=phase.load();paths=phase.pending_files(s['pending'])
        result=phase.commit('publish-receipt.json',{'ready','complete'})
        # Only discard exact locally staged checkpoint from this completed
        # publication. The private release pair is retained, untouched.
        if s['pending']['kind']=='checkpoint':
            for p in paths:p.unlink()
        return result
    raise ValueError('Unknown commit')
def main(action):
    if action=='cache':
        ci.runtime_cache();print('RUNTIME_CACHE_VERIFIED');return
    if action=='arrival':
        state,meta=arrival.plan(os.environ,read_json(Path(os.environ['GITHUB_EVENT_PATH'])),datetime.now(timezone.utc))
        emit(state,{k:meta[k] for k in ('assets_commit','manifest_sha','checkpoint_key') if k in meta});return
    if action=='prepare':
        if not arrival.confirm(os.environ):emit('superseded');return
        probe=upstream.probe(assets_commit=os.environ['RESOLVED_COMMIT'])
        if probe.state!='ready' or probe.data is None:raise ValueError('Verified generation disappeared')
        write_json(LOCAL/'ci-upstream.json',probe.data)
        if not arrival.confirm(os.environ,compare_staged_input=True):emit('superseded');return
        ci.setup();runtime_env();phase.initialize();emit('prepared');return
    if action.startswith('commit-'):
        isolated(True);emit(commit(action)['phase']);return
    s=phase.load()
    if action=='acquire':
        isolated(False);phase.need(s['phase']=='prepared' and phase.time_left(s,margin=1800)>1500)
        runtime_env()
        data=read_json(LOCAL/'ci-upstream.json')
        ci.acquire_input(data,Path(os.environ['JAVA_HOME']),discover_library=True)
        verified_input()
        phase.intended(s,'acquire-receipt.json','acquired');emit('receipt');return
    if action=='plan':
        isolated(True);phase.need(s['phase']=='acquired')
        runtime_env();data,_=verified_input()
        write_json(LOCAL/'checkpoint-plan.json',ci.prepare_plan(data,os.environ['KBCS_ANALYSIS_LABEL']))
        phase.move(s,'planned');emit('planned');return
    if action=='restore':
        isolated(False);phase.need(s['phase']=='planned' and phase.time_left(s,margin=1800)>2100)
        runtime_env();plan,binary,root,tag=context()
        bind_checkpoint(tag,plan['plan_sha256']);ci.public_only()
        root.parent.mkdir(parents=True,exist_ok=True)
        with locked(root.with_suffix('.lock')):
            if root.exists():raise ValueError('Restore collision')
            ci.restore(root,tag,plan['revision']);root.mkdir(exist_ok=True)
            if (root/'ci-plan.json').exists() and read_json(root/'ci-plan.json')!=plan:
                raise ValueError('Restored plan changed')
            write_json(root/'ci-plan.json',plan)
            structure=False
            if (root/'identity.json').is_file():
                structure=ci_structure.recover_structure(root,read_json(root/'identity.json'),tag,root/'structure-delivery')
            done=(root/'ci-status.json').is_file() and read_json(root/'ci-status.json').get('complete') and structure
        phase.intended(s,'restore-receipt.json','complete' if done else 'ready',structure_ready=bool(structure),
            analysis_deadline_ns=min(s['job_deadline_ns']-20*60*1_000_000_000,time.monotonic_ns()+210*60*1_000_000_000))
        emit('receipt');return
    if action=='compute':
        isolated(True);phase.need(s['phase']=='ready' and s['pending'] is None)
        if s['sequence']>=16 or phase.time_left(s,margin=1200,analysis=True)<60:
            phase.move(s,'incomplete');emit('incomplete');return
        runtime_env();plan,binary,root,tag=context()
        with locked(root.with_suffix('.lock')):
            remaining=phase.time_left(s,margin=1200,analysis=True)
            status=read_json(root/'ci-status.json') if (root/'ci-status.json').is_file() else {}
            if not status.get('complete') and not (root/'project/cache.gpr').is_file():
                ci.initialize_index(root,binary,plan,time.monotonic()+min(remaining,3600))
                paths=ci.stage_checkpoint(root,tag,s['sequence'])
                pending=phase.pending_record(paths,'checkpoint',False)
            elif not s['structure_ready']:
                cfg=ci.analysis_config(plan);cfg['batch_timeout_seconds']=max(1,min(2400,int(remaining)))
                path=ci_structure.stage_structure(root,binary,plan['input'],read_json(root/'identity.json'),
                    root/'structure-delivery',cfg)
                pending=phase.pending_record([path],'structure',bool(status.get('complete')))
            else:
                progress,complete=ci.compute_decompile_slice(root,binary,plan,time.monotonic()+min(remaining,1200))
                if not progress and not complete:
                    phase.move(s,'incomplete');emit('incomplete');return
                paths=ci.stage_checkpoint(root,tag,s['sequence'])
                pending=phase.pending_record(paths,'checkpoint',complete)
        phase.move(s,'pending',pending=pending);emit('pending');return
    if action=='publish':
        isolated(False);phase.need(s['phase']=='pending' and phase.time_left(s,margin=120)>600)
        plan,binary,root,tag=context();pending=s['pending'];files=phase.pending_files(pending)
        bind_checkpoint(tag,plan['plan_sha256']);ci.public_only(write=True)
        ci.ensure_release(tag,plan['input']['versionName'],plan['revision'],plan['plan_sha256'])
        if pending['kind']=='checkpoint':
            ci.upload_checkpoint(tag,files[0],files[1],pending['files'][0]['sha256'],keep=True)
        else:ci_structure.deliver_asset(tag,files[0])
        phase.intended(s,'publish-receipt.json','complete' if pending['complete'] else 'ready',
            sequence=s['sequence']+1,structure_ready=s['structure_ready'] or pending['kind']=='structure',pending=None)
        emit('receipt');return
    if action=='finish':
        phase.need(s['phase']=='complete' and s['pending'] is None)
        emit('checkpoint');return
    raise ValueError('Unknown phase')
if __name__=='__main__':
    signal.signal(signal.SIGTERM,_stop)
    try:main(sys.argv[1])
    except BaseException:
        print('PUBLIC_ANALYSIS_PHASE_FAILED',file=sys.stderr);sys.exit(1)
