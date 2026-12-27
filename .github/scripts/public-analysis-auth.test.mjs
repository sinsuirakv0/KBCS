import test from 'node:test';
import assert from 'node:assert/strict';
import {generateKeyPairSync,createHash} from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {DEV,DEV_READ,APK,mint,revoke,createPublisher,makeKeys} from './public-analysis-auth.mjs';
const {privateKey}=generateKeyPairSync('rsa',{modulusLength:2048});
const now=()=>Date.parse('2026-12-27T00:00:00Z');
const owner={id:239111721,login:'sinsuirakv0',type:'User'};
const target='a'.repeat(40),plan='b'.repeat(64),tag='native-analysis-1.2.3-arm64-v8a-'+plan.slice(0,16);
const hash=b=>'sha256:'+createHash('sha256').update(b).digest('hex');
function fake(overrides={}){
 const state={calls:[],mutations:[],release:null,tokens:new Map(),serial:0};
 const roleOf=t=>state.tokens.get(t)?.role??([DEV,APK].find(x=>String(x.app)===JSON.parse(Buffer.from(t.split('.')[1]||'e30','base64url').toString()).iss));
 const request=async(p,t,method='GET',body)=>{
  const role=roleOf(t);state.calls.push({p,method,role:role?.role});
  if(overrides.handler){const x=overrides.handler(p,t,method,body,role,state);if(x!==undefined)return x;}
  const repo=r=>({id:r.repoId,full_name:r.repo,private:true,owner});
  const permissions={contents:role?.contents,metadata:'read'};
  if(p==='/app')return {status:200,data:{id:role.app,owner,permissions,events:[]}};
  if(p==='/app/installations/'+role?.installation)return {status:200,data:{id:role.installation,app_id:role.app,target_id:owner.id,target_type:'User',account:owner,repository_selection:'selected',suspended_at:null,permissions,events:[]}};
  if(method==='POST'&&p.endsWith('/access_tokens')){
    const issuedRole=role===DEV&&body?.permissions?.contents==='read'?DEV_READ:role;
    const requested={contents:issuedRole.contents,metadata:'read'};
    assert.deepEqual(body,{repository_ids:[role.repoId],permissions:requested});
    const token='ghs_'+'t'.repeat(40)+String(++state.serial);state.tokens.set(token,{role:issuedRole,valid:true});
    return {status:201,data:{token,permissions:requested,expires_at:new Date(now()+3600_000).toISOString()}};
  }
  if(p==='/installation/token'&&method==='DELETE'){state.tokens.get(t).valid=false;return {status:204};}
  if(p==='/installation/repositories?per_page=2')return state.tokens.get(t)?.valid?{status:200,data:{total_count:1,repositories:[repo(role)]}}:{status:401};
  if(p==='/repos/'+role?.repo)return {status:200,data:repo(role)};
  if(p.endsWith('/git/ref/heads/main'))return {status:200,data:{object:{sha:target}}};
  if(p.includes('/git/ref/tags/'))return state.release?{status:200,data:{ref:'refs/tags/'+tag,object:{sha:target,type:'commit'}}}:{status:404};
  if(p==='/repos/'+DEV.repo+'/releases/tags/'+tag)return state.release?{status:200,data:state.release}:{status:404};
  if(p==='/repos/'+APK.repo+'/releases/tags/source-jp-1-aaaaaaaaaaaaaaaa')return {status:200,data:{tag_name:'source-jp-1-aaaaaaaaaaaaaaaa',assets:[]}};
  throw Error('unexpected mock');
 };
 const exec=async(args,timeout,token)=>{
   state.mutations.push(args);
   assert.ok(state.tokens.get(token)?.valid);
   if(args[1]==='create')state.release={tag_name:tag,body:args.at(-1),target_commitish:target,prerelease:true,draft:false,assets:[]};
   if(args[1]==='upload')for(const f of args.slice(3,-2)){const b=fs.readFileSync(f);state.release.assets.push({name:path.basename(f),size:b.length,digest:hash(b),state:'uploaded'});}
   return Buffer.alloc(0);
 };
 return {state,request,exec};
}
test('exact app scope, one revoke then 401',async()=>{
 const f=fake();const t=await mint(DEV,privateKey,f.request,now());assert.ok(t.token);await revoke(t.token,f.request);
 assert.equal(f.state.calls.filter(x=>x.method==='POST').length,1);assert.equal(f.state.calls.filter(x=>x.method==='DELETE').length,1);
});
test('unconfirmed revoke separates DELETE and readback',async()=>{
 await assert.rejects(()=>revoke('fixture',async(p,t,m)=>({status:m==='DELETE'?403:401})),/REVOKE_DELETE_STATUS/);
 await assert.rejects(()=>revoke('fixture',async(p,t,m)=>({status:m==='DELETE'?204:200})),/REVOKE_READBACK_STATUS/);
});
test('bad mint scope revoked and no operation allowed',async()=>{
 const f=fake({handler(p,t,method,body,role,state){
    if(method==='POST'&&p.endsWith('/access_tokens')){const token='ghs_'+'x'.repeat(42);state.tokens.set(token,{role,valid:true});return {status:201,data:{token,permissions:{contents:'write',metadata:'read',actions:'write'},expires_at:new Date(now()+3600_000).toISOString()}};}
 }});
 await assert.rejects(()=>mint(DEV,privateKey,f.request,now()),/MINT_SCOPE/);
 assert.equal(f.state.calls.filter(x=>x.method==='DELETE').length,1);
});
test('typed private publication once and safe readback; no token in return',async()=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'kbcs-pub-fixture-'));
 const f=fake(),keys={[DEV.role]:privateKey};
 const p=createPublisher({root,targetSha:target,version:'1.2.3',architecture:'arm64-v8a',apkTag:'source-jp-1-aaaaaaaaaaaaaaaa',keys,request:f.request,exec:f.exec,verifyMain:async()=>{},verifyPlan:()=>{},verifyArchive:()=>{},now,idleMs:99999});
 try{
  await assert.rejects(()=>p.call({kind:'gh',args:['api','repos/other/private'],timeout:1}),/MUTATION_SCOPE/);
  assert.equal(f.state.calls.length,0);
  await p.call({kind:'bind',tag,plan_sha256:plan});
  await p.call({kind:'create',tag,target,title:'Native analysis 1.2.3 / '+plan.slice(0,16),notes:'KBCS public analyzer v2; plan-sha256='+plan});
  await assert.rejects(()=>p.call({kind:'create',tag,target,title:'Native analysis 1.2.3 / '+plan.slice(0,16),notes:'KBCS public analyzer v2; plan-sha256='+plan}),/CREATE_COLLISION/);
  const directory=path.join(root,'ci-delivery');fs.mkdirSync(directory);const a=path.join(directory,'checkpoint-1-1-0.tgz'),b=a+'.json';fs.writeFileSync(a,'fixture');fs.writeFileSync(b,'fixture sidecar');
  await p.call({kind:'upload',tag,files:[a,b]});
  await assert.rejects(()=>p.call({kind:'upload',tag,files:[a,b]}),/UPLOAD_COLLISION/);
  const body=await p.call({kind:'metadata',endpoint:'repos/'+DEV.repo+'/releases/tags/'+tag});
  assert.equal(JSON.parse(body).assets.length,2);
  assert.equal(f.state.mutations.filter(a=>a[1]==='upload').length,1);
  assert.equal(f.state.mutations.filter(a=>a[1]==='create').length,1);
 }finally{await p.close();fs.rmSync(root,{recursive:true,force:true});}
 assert.equal([...f.state.tokens.values()].filter(x=>x.valid).length,0);
});
test('failed revoke poisons a publisher before later private mutations',async()=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'kbcs-pub-fixture-'));
 const f=fake({handler(p,t,m){if(m==='DELETE')return {status:503};}});
 const p=createPublisher({root,targetSha:target,version:'1.2.3',architecture:'arm64-v8a',apkTag:'source-jp-1-aaaaaaaaaaaaaaaa',keys:{[DEV.role]:privateKey},request:f.request,exec:f.exec,verifyMain:async()=>{},verifyPlan:()=>{},verifyArchive:()=>{},now,idleMs:99999});
 try{
  await p.call({kind:'metadata',endpoint:'repos/'+DEV.repo});
  await assert.rejects(()=>p.call({kind:'metadata',endpoint:'repos/'+APK.repo+'/releases/tags/source-jp-1-aaaaaaaaaaaaaaaa'}),/PHASE_ROLE_SCOPE/);
  assert.equal(f.state.calls.filter(x=>x.method==='POST').length,1);
  await assert.rejects(()=>p.close(),/REVOKE_DELETE_STATUS/);
  await assert.rejects(()=>p.call({kind:'metadata',endpoint:'repos/'+DEV.repo}),/AUTH_QUARANTINED/);
 }finally{fs.rmSync(root,{recursive:true,force:true});}
});

import {validatePublicAnalysis,verifyBundle,verifyPriorRuns} from './public-analysis.mjs';
test('new public analyzer trusted notifier guard and write disabled by default',()=>{
 const repo={id:1426264492,full_name:'sinsuirakv0/KBCS',private:false,owner:{id:239111721}};
 const event={repository:repo,sender:{id:374177187,login:'notify[bot]',type:'Bot'},inputs:{expected_version:'16.1.1',stage:'all',publish_reference:'true'}};
 const env={GITHUB_ACTIONS:'true',RUNNER_ENVIRONMENT:'github-hosted',GITHUB_REPOSITORY:'sinsuirakv0/KBCS',GITHUB_REPOSITORY_ID:'1426264492',
 GITHUB_REF:'refs/heads/main',GITHUB_SHA:target,GITHUB_WORKFLOW_SHA:target,
 GITHUB_WORKFLOW_REF:'sinsuirakv0/KBCS/.github/workflows/native-analysis.yml@refs/heads/main',GITHUB_RUN_ID:'1',GITHUB_RUN_ATTEMPT:'1',
 GITHUB_ACTOR_ID:'374177187',GITHUB_ACTOR:'notify[bot]',GITHUB_TRIGGERING_ACTOR:'notify[bot]',GITHUB_EVENT_NAME:'workflow_dispatch',
 KBCS_OWNER_ACTOR_ID:'239111721',KBCS_ASSETS_ACTOR_ID:'374177187',KBCS_PUBLIC_ANALYSIS_TOOL_MODE:'verify',KBCS_PUBLIC_READ_TOKEN:'fixture'};
 assert.equal(validatePublicAnalysis(env,event,'arrival').publish_reference,false);
 assert.throws(()=>validatePublicAnalysis({...env,KBCS_PUBLIC_ANALYSIS_TOOL_MODE:''},event,'arrival'),/PUBLIC_ANALYZER_DISABLED/);
 assert.throws(()=>validatePublicAnalysis(env,event,'prepare'),/PUBLIC_WRITE_NOT_ENABLED/);
 assert.throws(()=>validatePublicAnalysis({...env,GITHUB_WORKFLOW_SHA:'c'.repeat(40)},event,'arrival'),/PUBLIC_REF/);
 assert.throws(()=>validatePublicAnalysis({...env,GITHUB_RUN_ATTEMPT:'2'},event,'arrival'),/PUBLIC_REF/);
 assert.throws(()=>validatePublicAnalysis(env,{...event,sender:{...event.sender,id:99}},'arrival'),/PUBLIC_ACTOR/);
});
test('exact analyzer source-and-fixture manifest verifies from candidate tree',()=>{
 const x=verifyBundle(new URL('../../',import.meta.url).pathname);
 assert.match(x.id,/^[a-f0-9]{64}$/);
});

test('shutdown denies queued operation before mint or mutation',async()=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'kbcs-pub-fixture-'));
 const f=fake();let releaseWait;const wait=new Promise(r=>{releaseWait=r});let began;
 const start=new Promise(r=>{began=r});
 const p=createPublisher({root,targetSha:target,version:'1.2.3',architecture:'arm64-v8a',apkTag:'source-jp-1-aaaaaaaaaaaaaaaa',
 keys:{[DEV.role]:privateKey},request:f.request,exec:f.exec,
 verifyMain:async()=>{began();await wait;},verifyPlan:()=>{},verifyArchive:()=>{},now,idleMs:99999});
 try{
  const op=p.call({kind:'metadata',endpoint:'repos/'+DEV.repo});op.catch(()=>{});
  await start;
  const queued=p.call({kind:'metadata',endpoint:'repos/'+DEV.repo});queued.catch(()=>{});
  const close=p.close();releaseWait();
  await assert.rejects(()=>op,/AUTH_QUARANTINED/);await assert.rejects(()=>queued,/AUTH_QUARANTINED/);await close;
  assert.equal(f.state.calls.length,0);assert.equal(f.state.mutations.length,0);
 }finally{fs.rmSync(root,{recursive:true,force:true});}
});

test('one phase one key, restore narrows write App to read only',async()=>{
 const pem=privateKey.export({format:'pem',type:'pkcs8'}).toString();
 assert.deepEqual(Object.keys(makeKeys({KBCS_PUBLIC_DEV_WRITE_PEM:pem},'restore')),[DEV_READ.role]);
 assert.deepEqual(Object.keys(makeKeys({KBCS_PUBLIC_APK_READ_PEM:pem},'acquire')),[APK.role]);
 assert.throws(()=>makeKeys({KBCS_PUBLIC_APK_READ_PEM:pem,KBCS_PUBLIC_DEV_WRITE_PEM:pem},'acquire'),/PHASE_KEY_SCOPE/);
 const f=fake(),root=fs.mkdtempSync(path.join(os.tmpdir(),'kbcs-restore-fixture-'));
 const p=createPublisher({root,targetSha:target,version:'1.2.3',architecture:'arm64-v8a',apkTag:'source-jp-1-aaaaaaaaaaaaaaaa',phase:'restore',
  keys:{[DEV_READ.role]:privateKey},request:f.request,exec:f.exec,verifyMain:async()=>{},verifyPlan:()=>{},verifyArchive:()=>{},now});
 try{
  await p.call({kind:'bind',tag,plan_sha256:plan});
  await p.call({kind:'metadata',endpoint:'repos/'+DEV.repo});
  await assert.rejects(()=>p.call({kind:'create',tag,target,title:'Native analysis 1.2.3 / '+plan.slice(0,16),notes:'KBCS public analyzer v2; plan-sha256='+plan}),/MUTATION_SCOPE/);
  await assert.rejects(()=>p.call({kind:'metadata',endpoint:'repos/'+APK.repo+'/releases/tags/source-jp-1-aaaaaaaaaaaaaaaa'}),/PHASE_ROLE_SCOPE/);
  assert.equal(f.state.calls.filter(x=>x.method==='POST').length,1);
  assert.equal([...f.state.tokens.values()][0].role.contents,'read');
  assert.equal(f.state.mutations.length,0);
 }finally{await p.close();fs.rmSync(root,{recursive:true,force:true});}
});
test('acquisition cannot bind, read private dev or request mutation',async()=>{
 const f=fake(),root=fs.mkdtempSync(path.join(os.tmpdir(),'kbcs-apk-fixture-'));
 const p=createPublisher({root,targetSha:'',version:'1.2.3',architecture:'arm64-v8a',apkTag:'source-jp-1-aaaaaaaaaaaaaaaa',phase:'acquire',
  keys:{[APK.role]:privateKey},request:f.request,exec:f.exec,verifyMain:async()=>{},verifyPlan:()=>{},verifyArchive:()=>{},now});
 try{
  await assert.rejects(()=>p.call({kind:'bind',tag,plan_sha256:plan}),/BIND_SCOPE/);
  await assert.rejects(()=>p.call({kind:'metadata',endpoint:'repos/'+DEV.repo}),/PHASE_ROLE_SCOPE/);
  await p.call({kind:'metadata',endpoint:'repos/'+APK.repo+'/releases/tags/source-jp-1-aaaaaaaaaaaaaaaa'});
  await p.call({kind:'metadata',endpoint:'repos/'+APK.repo+'/releases/tags/source-jp-1-aaaaaaaaaaaaaaaa'});
  assert.equal(f.state.calls.filter(x=>x.method==='POST').length,1);
 }finally{await p.close();fs.rmSync(root,{recursive:true,force:true});}
});
test('recent credential outcome requires complete verified scopes; old uncertain run quarantined until natural expiry',async()=>{
 const env={GITHUB_RUN_ID:'2',KBCS_PUBLIC_READ_TOKEN:'fixture'};
 const run={id:1,head_branch:'main',repository:{id:1426264492},actor:{id:374177187},status:'completed',run_attempt:1,updated_at:new Date(now()-30*60_000).toISOString()};
 const names=['Scoped APK acquisition','Scoped prior checkpoint restore',...Array.from({length:16},(_,n)=>'Scoped checkpoint publish '+String(n+1).padStart(2,'0'))];
 const steps=names.map(name=>({name,status:'completed',conclusion:'success'}));
 const request=(runs,steps,status='completed')=>async p=>p.includes('/workflows/')?{status:200,data:{total_count:runs.length,workflow_runs:runs}}:
 {status:200,data:{total_count:1,jobs:[{name:'Native automatic checkpoint fixture',status,conclusion:'failure',steps}]}};
 await verifyPriorRuns(env,request([run],steps),now());
 for(const bad of ['failure','cancelled','timed_out'])await assert.rejects(()=>verifyPriorRuns(env,request([run],[{...steps[0],conclusion:bad},...steps.slice(1)]),now()),/AUTH_QUARANTINED/);
 await assert.rejects(()=>verifyPriorRuns(env,request([run],steps.slice(1)),now()),/AUTH_QUARANTINED/);
 await assert.rejects(()=>verifyPriorRuns(env,request([{...run,status:'in_progress'}],steps),now()),/AUTH_QUARANTINED/);
 await verifyPriorRuns(env,request([{...run,updated_at:new Date(now()-66*60_000).toISOString()}],[]),now());
});
