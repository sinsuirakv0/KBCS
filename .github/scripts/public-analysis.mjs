import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {createHash} from 'node:crypto';
import {spawn,spawnSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {PUBLIC,nativeRequest,childEnv,stage,parsePrivateOutput,verifyPublicTree} from './secure-ci.mjs';
import {createPublisher,servePublisher,makeKeys,ghExecutor,githubRequest} from './public-analysis-auth.mjs';
const SHA=/^[a-f0-9]{40}$/,DIGEST=/^[a-f0-9]{64}$/,ID=/^[1-9][0-9]{0,19}$/;
const STATE=/^(prepared|acquired|planned|receipt|incomplete|disabled|untrusted-sender|legacy-notification|receiver-superseded|superseded|proof-pending|deferred|ready|verified|already-published|outside-window|not-ready|not-yet|history-limit|history-unsettled|attempts-exhausted|duplicate|complete|pending|version-pending|assets-pending|checkpoint)$/;
const hash=b=>createHash('sha256').update(b).digest('hex');
const fail=c=>{throw Object.assign(new Error(c),{safeCode:c})};
const need=(x,c='PUBLIC_ANALYSIS_DENIED')=>{if(!x)fail(c)};
export function validatePublicAnalysis(env,event,action){
  need(![env.RUNNER_DEBUG,env.ACTIONS_STEP_DEBUG,env.ACTIONS_RUNNER_DEBUG].some(v=>['1','true'].includes(String(v).toLowerCase())),'DEBUG_FORBIDDEN');
  need(env.GITHUB_ACTIONS==='true'&&env.RUNNER_ENVIRONMENT==='github-hosted'
    &&env.GITHUB_REPOSITORY===PUBLIC.name&&env.GITHUB_REPOSITORY_ID===PUBLIC.id&&String(event.repository?.id)===PUBLIC.id
    &&event.repository?.full_name===PUBLIC.name&&event.repository?.private===false&&event.repository?.owner?.id===239111721,'PUBLIC_REPO');
  need(env.GITHUB_REF==='refs/heads/main'&&SHA.test(env.GITHUB_SHA??'')
    &&env.GITHUB_WORKFLOW_REF===PUBLIC.name+'/.github/workflows/native-analysis.yml@refs/heads/main'
    &&env.GITHUB_WORKFLOW_SHA===env.GITHUB_SHA&&env.GITHUB_RUN_ATTEMPT==='1'&&ID.test(env.GITHUB_RUN_ID??''),'PUBLIC_REF');
  need(env.KBCS_OWNER_ACTOR_ID==='239111721'&&env.KBCS_ASSETS_ACTOR_ID==='374177187'
    &&env.GITHUB_ACTOR_ID===env.KBCS_ASSETS_ACTOR_ID&&String(event.sender?.id)===env.GITHUB_ACTOR_ID
    &&event.sender?.type==='Bot'&&event.sender?.login===env.GITHUB_ACTOR&&env.GITHUB_ACTOR.endsWith('[bot]')
    &&env.GITHUB_TRIGGERING_ACTOR===env.GITHUB_ACTOR,'PUBLIC_ACTOR');
  need(['workflow_dispatch','repository_dispatch'].includes(env.GITHUB_EVENT_NAME)
    &&(env.GITHUB_EVENT_NAME!=='repository_dispatch'||event.action==='native-analysis-request'),'PUBLIC_EVENT');
  need(['verify','checkpoint'].includes(env.KBCS_PUBLIC_ANALYSIS_TOOL_MODE),'PUBLIC_ANALYZER_DISABLED');
  const request=nativeRequest(event,env,{owner:false,assets:true});
  need(request.automatic&&request.stage==='analyze'&&!request.publish_reference&&!request.source_manifest&&!request.checkpoint,'PUBLIC_REQUEST_SCOPE');
  if(['prepare','acquire','plan','restore','compute','publish','finish','cleanup'].includes(action)){
    need(env.KBCS_PUBLIC_ANALYSIS_TOOL_MODE==='checkpoint'&&env.KBCS_AUTO_MODE==='checkpoint'&&!request.check_only
      &&env.KBCS_PUBLIC_ANALYSIS_POLICY==='owner-reviewed-sliced-nonproduction-v2'
      &&SHA.test(env.ARRIVAL_ASSETS_COMMIT??'')&&DIGEST.test(env.ARRIVAL_MANIFEST_SHA??'')&&DIGEST.test(env.ARRIVAL_CHECKPOINT_KEY??''),'PUBLIC_WRITE_NOT_ENABLED');
  }
  const keyNames=['KBCS_PUBLIC_APK_READ_PEM','KBCS_PUBLIC_DEV_WRITE_PEM'];
  const permitted=action==='acquire'?keyNames[0]:['restore','publish'].includes(action)?keyNames[1]:null;
  need(keyNames.every(k=>k===permitted?Boolean(env[k]):!env[k]),'PHASE_KEY_SCOPE');
  const privateTarget=['restore','publish'].includes(action);
  need(privateTarget?SHA.test(env.KBCS_PRIVATE_RELEASE_TARGET_SHA??''):!env.KBCS_PRIVATE_RELEASE_TARGET_SHA,'PHASE_TARGET_SCOPE');
  for(const k of ['GH_TOKEN','GITHUB_TOKEN','KBCS_READ_APP_PRIVATE_KEY','KBCS_ANALYSIS_WRITE_TOKEN','BATTLECATS_APK_READ_TOKEN'])
    need(!env[k],'UNEXPECTED_CREDENTIAL');
  need(['arrival','prepare','acquire','restore','publish'].includes(action)?Boolean(env.KBCS_PUBLIC_READ_TOKEN):!env.KBCS_PUBLIC_READ_TOKEN,'PUBLIC_TOKEN_SCOPE');
  return request;
}
const out=(key,value)=>{
  need(['state','assets_commit','manifest_sha','checkpoint_key','build_id'].includes(key)&&typeof value==='string'&&/^[a-zA-Z0-9_.-]{1,128}$/.test(value),'PUBLIC_OUTPUT');
  fs.appendFileSync(process.env.GITHUB_OUTPUT,key+'='+value+'\n');
};
export function verifyBundle(workspace){
  const dir=path.join(workspace,'tools/native-analysis'),manifestPath=path.join(dir,'manifest.json');
  const raw=fs.readFileSync(manifestPath),manifest=JSON.parse(raw);
  need(manifest.schema===2&&manifest.tool_set==='public-analysis-v2','TOOL_MANIFEST');
  const expected=new Set([...Object.keys(manifest.implementation_sha256),...Object.keys(manifest.support_sha256),'manifest.json']);
  const actual=new Set();
  function walk(p){
    for(const item of fs.readdirSync(p,{withFileTypes:true})){
      const x=path.join(p,item.name),rel=path.relative(dir,x).split(path.sep).join('/');
      if(item.isDirectory()&&!item.isSymbolicLink()){walk(x);continue;}
      const st=fs.lstatSync(x);need(item.isFile()&&!item.isSymbolicLink()&&st.nlink===1&&expected.has(rel),'TOOL_TREE');
      actual.add(rel);
      if(rel!=='manifest.json')need(hash(fs.readFileSync(x))===(manifest.implementation_sha256[rel]??manifest.support_sha256[rel]),'TOOL_DIGEST');
    }
  }
  walk(dir);need(actual.size===expected.size&&[...expected].every(n=>actual.has(n)),'TOOL_TREE');
  return {dir,id:hash(raw)};
}
function spawnWorker(command,args,cwd,env,timeout){
  return new Promise((resolve,reject)=>{
    const child=spawn(command,args,{cwd,env,stdio:'ignore',detached:true});
    let expired=false,hard;
    const kill=()=>{expired=true;try{process.kill(-child.pid,'SIGTERM');}catch{}hard=setTimeout(()=>{try{process.kill(-child.pid,'SIGKILL');}catch{}},10000);hard.unref?.();};
    const timer=setTimeout(kill,timeout);
    const cleanup=()=>{clearTimeout(timer);if(hard)clearTimeout(hard);process.removeListener('SIGTERM',kill);process.removeListener('SIGINT',kill);};
    process.once('SIGTERM',kill);process.once('SIGINT',kill);
    child.once('error',()=>{cleanup();reject(new Error('ANALYSIS_WORKER_FAILED'));});
    child.once('close',status=>{cleanup();if(status===0&&!expired)resolve();else reject(new Error('ANALYSIS_WORKER_FAILED'));});
  });
}
const securityNamespaceArgs=['--user','--map-root-user','--net','--fork','--kill-child','--'];
// Read only public Actions metadata. No log, artifact or secret endpoints.
// The owner gate remains required; this is a bounded recent-run quarantine,
// not a replacement for owner review of unknown historic or external runs.
export async function verifyPriorRuns(env,request=githubRequest,now=Date.now()){
  const base='/repos/'+PUBLIC.name+'/actions',token=env.KBCS_PUBLIC_READ_TOKEN;
  const recent=now-65*60_000, runs=[];
  const created=encodeURIComponent('>='+new Date(now-30*86400_000).toISOString());
  let total;
  for(let n=1;n<=3;n++){
    const r=await request(base+'/workflows/native-analysis.yml/runs?branch=main&created='+created+'&per_page=100&page='+n,token);
    need(r.status===200&&Array.isArray(r.data?.workflow_runs)&&Number.isInteger(r.data.total_count),'PRIOR_RUN_UNKNOWN');
    if(total===undefined)total=r.data.total_count;
    need(total===r.data.total_count&&total<=300,'PRIOR_RUN_UNKNOWN');
    runs.push(...r.data.workflow_runs);
    if(runs.length===total)break;
  }
  need(runs.length===total&&new Set(runs.map(x=>x.id)).size===total,'PRIOR_RUN_UNKNOWN');
  for(const r of runs){
    if(String(r.id)===env.GITHUB_RUN_ID)continue;
    need(r.head_branch==='main'&&r.repository?.id===Number(PUBLIC.id),'PRIOR_RUN_UNKNOWN');
    if(r.actor?.id!==374177187)continue;
    const updated=Date.parse(r.updated_at);
    need(Number.isFinite(updated),'PRIOR_RUN_UNKNOWN');
    if(r.status==='queued'||r.status==='waiting'||r.status==='requested'||r.status==='pending'){
      // A queued run has no executing credential steps; any prior attempt is denied.
      need(r.run_attempt===1,'PRIOR_RUN_UNKNOWN');continue;
    }
    if(r.status!=='completed')fail('AUTH_QUARANTINED');
    if(updated<recent)continue;
    need(r.run_attempt===1&&ID.test(String(r.id)),'PRIOR_RUN_UNKNOWN');
    const j=await request(base+'/runs/'+r.id+'/attempts/1/jobs?per_page=100',token);
    need(j.status===200&&Array.isArray(j.data?.jobs)&&j.data.total_count===j.data.jobs.length&&j.data.jobs.length<=100,'PRIOR_RUN_UNKNOWN');
    for(const job of j.data.jobs){
      if(!String(job.name).startsWith('Native automatic checkpoint '))continue;
      need(job.status==='completed'&&Array.isArray(job.steps),'PRIOR_RUN_UNKNOWN');
      const steps=job.steps;
      const scoped=steps.filter(s=>/^(Scoped APK acquisition|Scoped prior checkpoint restore|Scoped checkpoint publish [0-9]{2}|Run owner-reviewed private checkpoint commissioning)$/.test(s.name));
      if(job.conclusion==='skipped'){need(scoped.every(s=>s.conclusion==='skipped'),'AUTH_QUARANTINED');continue;}
      const expectedNames=['Scoped APK acquisition','Scoped prior checkpoint restore',...Array.from({length:16},(_,n)=>'Scoped checkpoint publish '+String(n+1).padStart(2,'0'))];
      const old=steps.some(s=>s.name==='Run owner-reviewed private checkpoint commissioning');
      need(old?scoped.length===1:scoped.length===expectedNames.length&&expectedNames.every(n=>scoped.filter(s=>s.name===n).length===1),'AUTH_QUARANTINED');
      for(const s of scoped)need(s.status==='completed'&&['success','skipped'].includes(s.conclusion),'AUTH_QUARANTINED');
      // Unknown or skipped credential steps are never interpreted as a live mint.
      // A failed earlier trusted checkout/preflight may leave later steps skipped.
      need(steps.every(s=>typeof s.name==='string'),'PRIOR_RUN_UNKNOWN');
    }
  }
}
const phaseActions=new Set(['prepare','acquire','plan','restore','compute','publish','finish','cleanup']);
function privateRoot(env,action){
  const parent=fs.realpathSync(env.RUNNER_TEMP),p=path.join(parent,'kbcs-slice-'+env.GITHUB_RUN_ID+'-'+env.GITHUB_RUN_ATTEMPT);
  if(action==='prepare')fs.mkdirSync(p,{mode:0o700});
  else if(action==='cleanup'&&!fs.existsSync(p))return null;
  const st=fs.lstatSync(p);
  need(st.isDirectory()&&!st.isSymbolicLink()&&fs.realpathSync(p)===p&&(st.mode&0o077)===0&&st.uid===process.getuid(),'PHASE_ROOT');
  return p;
}
async function main(){
  const action=process.argv[2];
  need(['arrival','tests','cache','network-preflight',...phaseActions].includes(action),'PUBLIC_ACTION');
  const env=process.env,event=JSON.parse(fs.readFileSync(env.GITHUB_EVENT_PATH,'utf8')),request=validatePublicAnalysis(env,event,action);
  const persistent=phaseActions.has(action);
  const root=persistent?privateRoot(env,action):fs.mkdtempSync(path.join(env.RUNNER_TEMP,'kbcs-pubanalysis-'));
  if(action==='cleanup'){if(root)fs.rmSync(root,{recursive:true,force:true});return;}
  fs.chmodSync(root,0o700);
  let shutdown;
  const ctl=fs.mkdtempSync(path.join(root,'ctl-'));
  try{
    verifyPublicTree(ctl,{privateSha:env.KBCS_PRIVATE_RELEASE_TARGET_SHA||null});
    const {dir,id}=verifyBundle(env.GITHUB_WORKSPACE);
    if(action!=='arrival')need(env.KBCS_EXPECTED_BUILD_ID===id,'TOOL_PIN_CHANGED');
    const work=path.join(root,'work'),home=path.join(root,'home');
    for(const p of [work,home]){
      if(!persistent||action==='prepare')fs.mkdirSync(p,{mode:0o700});
      else{const s=fs.lstatSync(p);need(s.isDirectory()&&!s.isSymbolicLink()&&fs.realpathSync(p)===p&&(s.mode&0o077)===0,'PHASE_ROOT');}
    }
    const base=childEnv(env,{HOME:home,TMPDIR:root,PYTHONPATH:dir,PYTHONDONTWRITEBYTECODE:'1',
      KBCS_PUBLIC_ANALYSIS_WORKDIR:work,KBCS_PUBLIC_TOOL_CACHE:env.RUNNER_TEMP+'/kbcs-public-tool-cache-v2',
      KBCS_EXPECTED_BUILD_ID:id,KBCS_SPLIT_ROLE:persistent?'analysis-write':'analysis-read',
      AUTO_MODE:request.check_only?'verify':(env.KBCS_PUBLIC_ANALYSIS_TOOL_MODE==='verify'?'verify':env.KBCS_AUTO_MODE??''),
      ASSETS_ACTOR_ID:env.KBCS_ASSETS_ACTOR_ID,ASSETS_COMMIT:request.assets_commit,EXPECTED_VERSION:request.expected_version,
      KBCS_ANALYSIS_LABEL:request.revision_label,
      RESOLVED_COMMIT:env.ARRIVAL_ASSETS_COMMIT??'',MANIFEST_SHA:env.ARRIVAL_MANIFEST_SHA??'',CHECKPOINT_KEY:env.ARRIVAL_CHECKPOINT_KEY??''},ctl);
    const publicRead={...base,KBCS_PUBLIC_READ_TOKEN:env.KBCS_PUBLIC_READ_TOKEN??''};
    const call=(arg,timeout=180000)=>stage('python',['-B',path.join(dir,'checkpoint_run.py'),arg],{cwd:dir,env:publicRead,timeout,name:'public-'+arg});
    const parse=()=>parsePrivateOutput(base.GITHUB_OUTPUT,{state:STATE,assets_commit:SHA,manifest_sha:DIGEST,checkpoint_key:DIGEST});
    if(action==='arrival'){
      call('arrival');const result=parse();need(result.state,'PUBLIC_ARRIVAL');
      out('state',result.state);out('build_id',id);
      if(result.state==='ready'){
        need(result.assets_commit&&result.manifest_sha&&result.checkpoint_key,'PUBLIC_ARRIVAL_PROOF');
        for(const k of ['assets_commit','manifest_sha','checkpoint_key'])out(k,result[k]);
      }
      return;
    }
    if(action==='tests'){stage('python',['-B','-m','unittest','discover','-s',path.join(dir,'tests')],{cwd:dir,env:base,timeout:600000,name:'public-fixtures'});return;}
    if(action==='cache'){stage('python',['-B',path.join(dir,'checkpoint_run.py'),'cache'],{cwd:dir,env:base,timeout:600000,name:'public-runtime-cache'});return;}
    const ns=fs.readlinkSync('/proc/self/ns/net');
    if(action==='network-preflight'){
      stage('unshare',[...securityNamespaceArgs,'python','-B','-c','import os,sys; assert os.readlink("/proc/self/ns/net") != sys.argv[1]; assert {row.split(":",1)[0].strip() for row in open("/proc/net/dev").read().splitlines()[2:]} <= {"lo"}; assert len(open("/proc/net/route").read().splitlines()) <= 1',ns],
        {cwd:dir,env:base,timeout:30000,name:'public-network-namespace'});
      return;
    }
    if(action==='prepare'){call('prepare',15*60_000);const s=parse().state;need(['prepared','superseded'].includes(s),'PUBLIC_PREPARE');out('state',s);return;}
    const isolated=async(arg,extra,minutes)=>spawnWorker('unshare',[...securityNamespaceArgs,'python','-B',path.join(dir,'checkpoint_run.py'),arg],dir,
      {...base,KBCS_PARENT_NETNS:ns,...extra},minutes*60_000);
    if(['plan','compute','finish'].includes(action)){
      await isolated(action,{},action==='compute'?70:5);
      const state=parse().state;const expected={plan:['planned'],compute:['pending','complete','incomplete'],finish:['checkpoint']}[action];
      need(expected.includes(state),'KEYLESS_PHASE_FAILED');out('state',state);return;
    }
    need(['acquire','restore','publish'].includes(action),'PUBLIC_ACTION');
    // Each separate step is bounded. The supervisor receives one role's PEM;
    // no credential is passed into its Python worker or any keyless step.
    const verifyMain=async()=>{
      const r=await githubRequest('/repos/'+PUBLIC.name,env.KBCS_PUBLIC_READ_TOKEN);
      need(r.status===200&&String(r.data?.id)===PUBLIC.id&&r.data.full_name===PUBLIC.name&&r.data.private===false,'PUBLIC_MAIN');
      const m=await githubRequest('/repos/'+PUBLIC.name+'/git/ref/heads/main',env.KBCS_PUBLIC_READ_TOKEN);
      need(m.status===200&&m.data?.object?.sha===env.GITHUB_SHA,'PUBLIC_MAIN_ADVANCED');
    };
    await verifyMain();await verifyPriorRuns(env);
    const data=JSON.parse(fs.readFileSync(path.join(work,'ci-upstream.json'),'utf8'));
    // Durable no-repeat marker for every credential step of this runner job.
    const phase=JSON.parse(fs.readFileSync(path.join(work,'phase-state.json'),'utf8'));
    need(Number.isInteger(phase.sequence)&&phase.sequence>=0&&phase.sequence<16&&
      phase.phase===({acquire:'prepared',restore:'planned',publish:'pending'}[action]),'CREDENTIAL_PHASE_STATE');
    const intent=fs.openSync(path.join(work,'intent-'+action+'-'+phase.sequence),'wx',0o600);
    try{fs.writeSync(intent,'started\n');fs.fsyncSync(intent);}finally{fs.closeSync(intent);}
    const workFd=fs.openSync(work,fs.constants.O_DIRECTORY);try{fs.fsyncSync(workFd);}finally{fs.closeSync(workFd);}
    const keys=makeKeys(env,action);delete process.env.KBCS_PUBLIC_DEV_WRITE_PEM;delete process.env.KBCS_PUBLIC_APK_READ_PEM;
    const socket=path.join(root,'s');need(Buffer.byteLength(socket)<95&&!fs.existsSync(socket),'PUBLIC_RPC_PATH');
    const validateArchive=(op,files,plan,version,architecture)=>{
      stage('python',['-I','-B',path.join(dir,'verify_checkpoint.py'),op,plan,version,architecture,
        path.join(work,'ci-upstream.json'),path.join(dir,'manifest.json'),...files],
        {cwd:work,env:base,timeout:300000,name:'checkpoint-boundary'});
    };
    const publisher=createPublisher({phase:action,root:work,targetSha:env.KBCS_PRIVATE_RELEASE_TARGET_SHA??'',
      version:data.versionName,architecture:data.architecture,apkTag:data.archiveTag,keys,
      exec:ghExecutor(base,work),verifyMain,
      verifyPlan:(plan,v,a)=>validateArchive('plan',[path.join(work,'checkpoint-plan.json')],plan,v,a),
      verifyArchive:(files,plan,v,a)=>validateArchive('upload',files,plan,v,a)});
    shutdown=await servePublisher(publisher,socket);
    try{
      await isolated(action,{KBCS_PUBLIC_ANALYSIS_RPC:socket,
        ...(action==='acquire'?{}:{KBCS_PRIVATE_RELEASE_TARGET_SHA:env.KBCS_PRIVATE_RELEASE_TARGET_SHA})},
        ({acquire:25,restore:35,publish:20})[action]);
      const close=shutdown;shutdown=null;await close();
      need(parse().state==='receipt','CREDENTIAL_PHASE_RECEIPT');fs.unlinkSync(base.GITHUB_OUTPUT);
      await isolated('commit-'+action,{},5);
      const state=parse().state;
      need(({acquire:['acquired'],restore:['ready','complete'],publish:['ready','complete']})[action].includes(state),'CREDENTIAL_PHASE_COMMIT');
      out('state',state);
    }finally{if(shutdown){const close=shutdown;shutdown=null;await close();}}
  }finally{
    if(!persistent)fs.rmSync(root,{recursive:true,force:true});else fs.rmSync(ctl,{recursive:true,force:true});
  }
}
if(import.meta.url===pathToFileURL(process.argv[1]??'').href)
  main().catch(e=>{const allowed=new Set(['REVOKE_DELETE_TRANSPORT','REVOKE_DELETE_STATUS','REVOKE_READBACK_TRANSPORT','REVOKE_READBACK_STATUS','AUTH_QUARANTINED','PRIOR_RUN_UNKNOWN']);console.error('KBCS PUBLIC_ANALYSIS '+(allowed.has(e.safeCode)?e.safeCode:'FAILED'));process.exitCode=1;});
