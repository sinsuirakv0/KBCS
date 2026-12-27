"""Atomic, run-bound state for fixed same-job, short credential phases."""
import hashlib,json,os,time
from pathlib import Path
from indexer.store import LOCAL,digest,read_json

PHASES={'prepared','acquired','planned','ready','pending','complete','incomplete','superseded'}
TRANSITIONS={('prepared','acquired'),('acquired','planned'),('planned','ready'),('planned','complete'),
 ('ready','pending'),('ready','incomplete'),('ready','complete'),('pending','ready'),('pending','complete')}
def need(ok):
    if not ok:raise ValueError('PHASE_BOUNDARY')
def ident():
    return {k:os.environ[k] for k in ('GITHUB_RUN_ID','GITHUB_RUN_ATTEMPT','GITHUB_SHA',
        'KBCS_EXPECTED_BUILD_ID','RESOLVED_COMMIT','MANIFEST_SHA','CHECKPOINT_KEY')} | {'boot_id':Path('/proc/sys/kernel/random/boot_id').read_text().strip()}
def atomic(path,value,*,create=False):
    p=Path(path);need(p.is_relative_to(LOCAL) and not p.is_symlink() and (not create or not p.exists()))
    temp=p.with_suffix(p.suffix+'.partial')
    with temp.open('x',encoding='utf-8') as f:
        json.dump(value,f,sort_keys=True,separators=(',',':'));f.write('\n');f.flush();os.fsync(f.fileno())
    if create:
        os.link(temp,p,follow_symlinks=False);temp.unlink()
    else:temp.replace(p)
    fd=os.open(p.parent,os.O_DIRECTORY)
    try:os.fsync(fd)
    finally:os.close(fd)
def load():
    p=LOCAL/'phase-state.json';need(p.is_file() and not p.is_symlink() and p.stat().st_nlink==1 and p.stat().st_size<2*1024**2)
    s=read_json(p)
    need(s.get('schema')==1 and s.get('identity')==ident() and s.get('phase') in PHASES
         and type(s.get('sequence')) is int and 0<=s['sequence']<=16)
    need(type(s.get('job_deadline_ns')) is int and s['job_deadline_ns']>0)
    return s
def initialize():
    state={'schema':1,'identity':ident(),'phase':'prepared','sequence':0,
        'job_deadline_ns':time.monotonic_ns()+315*60*1_000_000_000,
        'analysis_deadline_ns':None,'structure_ready':False,'pending':None}
    atomic(LOCAL/'phase-state.json',state,create=True);return state
def move(s,phase,**extra):
    need((s['phase'],phase) in TRANSITIONS and set(extra)<={'sequence','structure_ready','pending','analysis_deadline_ns'})
    new=s|extra|{'phase':phase}
    atomic(LOCAL/'phase-state.json',new)
    return new
def digest_state(s):
    return hashlib.sha256(json.dumps(s,sort_keys=True,separators=(',',':')).encode()).hexdigest()
def intended(s,receipt,phase,**extra):
    # Cred-bearing process records intent outcome only; never advances state.
    need((s['phase'],phase) in TRANSITIONS and set(extra)<={'sequence','structure_ready','pending','analysis_deadline_ns'})
    atomic(LOCAL/receipt,{'before':digest_state(s),'next':phase,'extra':extra},create=True)
def commit(receipt,expected):
    s=load();p=LOCAL/receipt
    need(p.is_file() and not p.is_symlink() and p.stat().st_nlink==1 and p.stat().st_size<2*1024**2)
    r=read_json(p);need(set(r)=={'before','next','extra'} and r['before']==digest_state(s) and r['next'] in expected)
    # Parent invokes only after one role's revoke is proven.
    out=move(s,r['next'],**r['extra'])
    p.unlink()
    return out
def time_left(s,*,margin=0,analysis=False):
    end=s['job_deadline_ns']-margin*1_000_000_000
    if analysis:
        need(type(s.get('analysis_deadline_ns')) is int)
        end=min(end,s['analysis_deadline_ns'])
    return (end-time.monotonic_ns())/1_000_000_000
def pending_record(paths,kind,complete):
    rows=[]
    for p in paths:
        p=Path(p);need(p.is_file() and not p.is_symlink() and p.stat().st_nlink==1 and p.resolve().is_relative_to(LOCAL))
        rows.append({'relative':p.relative_to(LOCAL).as_posix(),'bytes':p.stat().st_size,'sha256':digest(p)})
    need(kind in ('checkpoint','structure') and len(rows)==(2 if kind=='checkpoint' else 1))
    return {'kind':kind,'complete':bool(complete),'files':rows}
def pending_files(pending):
    need(pending and pending['kind'] in ('checkpoint','structure'))
    paths=[]
    for row in pending['files']:
        rel=Path(row['relative']);need(not rel.is_absolute() and '..' not in rel.parts and rel.as_posix()==row['relative'])
        p=LOCAL/rel
        need(p.resolve()==p and p.is_file() and not p.is_symlink() and p.stat().st_nlink==1 and p.resolve().is_relative_to(LOCAL)
            and p.stat().st_size==row['bytes'] and digest(p)==row['sha256'])
        paths.append(p)
    need(len(paths)==(2 if pending['kind']=='checkpoint' else 1))
    return paths
