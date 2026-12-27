"""Independent directory/manifest verification before the private publisher mutates."""
import hashlib,json,re,sys,tarfile
from pathlib import Path
SHA=re.compile(r'[a-f0-9]{64}')
STATE={'ci-plan.json','ci-status.json','identity.json','index.jsonl','results.jsonl',
       'cache.sqlite','reference-summary.json','analysis-complete.json','catalog.tsv',
       'external-functions.tsv','README.md','memory-events.jsonl','index.log','decompile.log'}
REQUIRED={'ci-plan.json','identity.json','index.jsonl','cache.sqlite','analysis-complete.json'}
LIMIT=4*1024**3
def check(ok):
    if not ok:raise ValueError('CHECKPOINT_VALIDATION')
def sha(path):
    with Path(path).open('rb') as f:return hashlib.file_digest(f,'sha256').hexdigest()
def obj(raw):
    def unique(pairs):
        d={}
        for k,v in pairs:
            check(k not in d);d[k]=v
        return d
    return json.loads(raw,object_pairs_hook=unique)
def file_json(p,cap=64*1024**2):
    p=Path(p);check(p.stat().st_size<=cap);return obj(p.read_bytes())
def plan_check(plan,expected,manifest,digest,version,architecture):
    check(isinstance(plan,dict) and plan.get('schema')==2 and plan.get('tool_set')=='public-analysis-v2'
          and plan.get('plan_sha256')==digest and plan.get('revision')==digest[:16]
          and plan.get('tools')==manifest['implementation_sha256'])
    check(plan.get('function_timeout_seconds')==900 and plan.get('script_batch_seconds')==1200
        and plan.get('heap')=='1024M' and 3072<=plan.get('native_memory_limit_mb',0)<=8192)
    body={k:v for k,v in plan.items() if k not in ('revision','plan_sha256')}
    check(hashlib.sha256(json.dumps(body,sort_keys=True).encode()).hexdigest()==digest)
    data=plan['input'];check(data['versionName']==version and data['architecture']==architecture
        and SHA.fullmatch(data.get('librarySha256','')) and {k:v for k,v in data.items() if k!='librarySha256'}==expected)
    return plan
def member_ok(n):
    return n in STATE or re.fullmatch(r'(?:code/[0-9a-f]+\.c|assembly/[0-9a-f]+\.asm)',n)
def verify_pair(archive,sidecar,expected,manifest,digest,version,arch):
    inventory=file_json(sidecar);check(set(inventory)=={'revision','sha256','files'} and
        inventory['revision']==digest[:16] and inventory['sha256']==sha(archive))
    files={}
    for row in inventory['files']:
        check(isinstance(row,dict) and set(row)=={'path','bytes','sha256'} and all(
            [isinstance(row['path'],str),bool(member_ok(row['path'])),row['path'] not in files,
            type(row['bytes']) is int,0<=row['bytes']<LIMIT,isinstance(row['sha256'],str),
            bool(SHA.fullmatch(row['sha256']))]))
        files[row['path']]=row
    check(REQUIRED<=files.keys())
    seen=set();total=0;plan=None;identity=None
    with tarfile.open(archive,'r|gz') as tf:
        for m in tf:
            check(m.isfile() and m.name in files and m.name not in seen and m.size==files[m.name]['bytes'])
            total+=m.size;check(0<=m.size and total<=LIMIT)
            with tf.extractfile(m) as stream:
                if m.name in ('ci-plan.json','identity.json'):
                    check(m.size<2*1024**2)
                    b=stream.read();h=hashlib.sha256(b).hexdigest()
                    if m.name=='ci-plan.json':plan=plan_check(obj(b),expected,manifest,digest,version,arch)
                    else:identity=obj(b)
                else:h=hashlib.file_digest(stream,'sha256').hexdigest()
            check(h==files[m.name]['sha256']);seen.add(m.name)
    check(seen==files.keys() and plan is not None and identity is not None and
        identity.get('analysis_revision')==digest[:16] and identity.get('version')==version and
        identity.get('architecture')==arch and identity.get('sha256')==plan['input']['librarySha256'])
def verify_structure(archive,manifest,digest,version,arch,plan):
    with tarfile.open(archive,'r:') as tf:
        rows=tf.getmembers()
        check(len(rows)==2 and {m.name for m in rows}=={'structure.jsonl.gz','structure-metrics.json'} and
              all(m.isfile() and 0<m.size<2**31 for m in rows))
        m=tf.getmember('structure-metrics.json');check(m.size<16384)
        with tf.extractfile(m) as f:metadata=obj(f.read())
        with tf.extractfile('structure.jsonl.gz') as f:checksum=hashlib.file_digest(f,'sha256').hexdigest()
        ident=metadata['source']['identity']
        check(metadata['sha256']==checksum and metadata['source']['extractor_sha256']==manifest['implementation_sha256']['ghidra/ExportStructure.java']
             and ident['analysis_revision']==digest[:16] and ident['version']==version and ident['architecture']==arch and ident['sha256']==plan['input']['librarySha256'])
def main():
    action,digest,version,arch,expected_file,manifest_file,*files=sys.argv[1:]
    check(SHA.fullmatch(digest))
    expected=file_json(expected_file,2*1024**2);manifest=file_json(manifest_file,1024*1024)
    if action=='plan':
        check(len(files)==1);plan_check(file_json(files[0],2*1024**2),expected,manifest,digest,version,arch)
    elif action=='upload' and len(files)==2:
        verify_pair(*files,expected,manifest,digest,version,arch)
    elif action=='upload' and len(files)==1:
        plan=plan_check(file_json(Path(expected_file).with_name('checkpoint-plan.json'),2*1024**2),expected,manifest,digest,version,arch)
        verify_structure(files[0],manifest,digest,version,arch,plan)
    else:raise ValueError('CHECKPOINT_VALIDATION')
if __name__=='__main__':
    try:main();print('CHECKPOINT_BOUNDARY_OK')
    except Exception:print('CHECKPOINT_BOUNDARY_DENIED');sys.exit(1)
