import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {createHash,generateKeyPairSync,verify} from 'node:crypto';
import {PUBLIC,PRIVATE,validateRun,verifyRepositories,childEnv,stage,parsePrivateOutput,seal,openEnvelope,checkedFiles,verifyPackage,nativeRequest,PUBLIC_TREE_FILES,validPublicTree,parsePublicTree,verifyPublicContents,createAppJwt,withReadInstallation,assertNoPrivateCredentials,revisionId,noLongLivedArrivalCredentials,stageArrivalToken,readArrivalToken,revokeArrival,verifySealedDistribution,requireVerifyOnly} from './secure-ci.mjs';
const sha='1'.repeat(40),dev='2'.repeat(40),owner='111',assets='222';
const env={GITHUB_ACTIONS:'true',RUNNER_ENVIRONMENT:'github-hosted',GITHUB_REPOSITORY:PUBLIC.name,GITHUB_REPOSITORY_ID:PUBLIC.id,
 GITHUB_REF:'refs/heads/main',GITHUB_SHA:sha,GITHUB_WORKFLOW_REF:PUBLIC.name+'/.github/workflows/build.yml@refs/heads/main',
 GITHUB_RUN_ID:'123',GITHUB_RUN_ATTEMPT:'1',GITHUB_ACTOR_ID:owner,GITHUB_ACTOR:'owner',GITHUB_TRIGGERING_ACTOR:'owner',GITHUB_EVENT_NAME:'workflow_dispatch',
 KBCS_OWNER_ACTOR_ID:owner,KBCS_ASSETS_ACTOR_ID:assets,KBCS_DEV_SOURCE_SHA:dev,KBCS_DEV_READ_TOKEN:'FAKE_READ_ONLY',KBCS_PUBLIC_READ_TOKEN:'FAKE_PUBLIC_READ'};
const event={repository:{id:Number(PUBLIC.id),full_name:PUBLIC.name,private:false},sender:{id:Number(owner),type:'User'},inputs:{}};
const cfg=validateRun(env,event,'build');
const temporary=fn=>{const p=fs.mkdtempSync(path.join(os.tmpdir(),'kbcs-split-tests-'));try{return fn(p)}finally{fs.rmSync(p,{recursive:true,force:true})}};
test('public trusted-main allowlist: no PR, fork, wrong repo ID, branch, actor, rerunner, slug or SHA',()=>{
 assert.equal(cfg.privateSha,dev);
 assert.equal(validateRun({...env,KBCS_EXPECTED_BUILD_ID:revisionId(dev)},event,'build').privateSha,dev);
 assert.throws(()=>validateRun({...env,KBCS_EXPECTED_BUILD_ID:revisionId('8'.repeat(40))},event,'build'),/SOURCE_PIN_CHANGED_BETWEEN_JOBS/);
 for(const delta of [{GITHUB_EVENT_NAME:'pull_request'},{GITHUB_REPOSITORY_ID:'1'},{GITHUB_REPOSITORY:'sinsuirakv0/Kenkou-Battle-Cats-Simulator'},
 {GITHUB_REF:'refs/heads/ci/build-test'},{GITHUB_ACTOR_ID:assets},{GITHUB_WORKFLOW_REF:'other'},{GITHUB_TRIGGERING_ACTOR:'other'},{KBCS_DEV_SOURCE_SHA:'main'}]){
  assert.throws(()=>validateRun({...env,...delta},event,'build'),/UNTRUSTED|WRONG_|PIN_REQUIRED|OWNER_ONLY/);
 }
 assert.throws(()=>validateRun(env,{...event,repository:{...event.repository,private:true}},'build'),/WRONG_PUBLIC/);
 assert.throws(()=>validateRun(env,{...event,sender:{id:1}},'build'),/UNTRUSTED_SENDER/);
 for(const k of ['RUNNER_DEBUG','ACTIONS_STEP_DEBUG','ACTIONS_RUNNER_DEBUG'])for(const val of ['1','true'])assert.throws(()=>validateRun({...env,[k]:val},event,'build'),/DEBUG_FORBIDDEN/);
 assert.throws(()=>validateRun(env,{...event,sender:{id:Number(owner),type:'Bot'}},'build'),/BUILD_OWNER_ONLY/);
});
test('private metadata identity visibility and immutable protected main ancestor checks',async()=>{
 let map={
 ['repos/'+PUBLIC.name]:{id:Number(PUBLIC.id),full_name:PUBLIC.name,private:false,default_branch:'main'},
 ['repos/'+PUBLIC.name+'/git/ref/heads/main']:{object:{sha}},
 ['repos/'+PRIVATE.name]:{id:Number(PRIVATE.id),full_name:PRIVATE.name,private:true,default_branch:'main'},
 ['repos/'+PRIVATE.name+'/git/ref/heads/main']:{object:{sha:dev}}};
 const get=async(p,t)=>{assert(t==='FAKE_PUBLIC_READ'||t==='FAKE_READ_ONLY');return map[p]};
 await verifyRepositories(env,cfg,get);
 map['repos/'+PRIVATE.name].private=false;
 await assert.rejects(()=>verifyRepositories(env,cfg,get),/PRIVATE_REPOSITORY_MISMATCH/);
 map['repos/'+PRIVATE.name].private=true;
 map['repos/'+PRIVATE.name+'/git/ref/heads/main'].object.sha='3'.repeat(40);
 const path='repos/'+PRIVATE.name+'/compare/'+dev+'...'+'3'.repeat(40);
 map[path]={status:'ahead',base_commit:{sha:dev},merge_base_commit:{sha:dev}};
 await verifyRepositories(env,cfg,get);
 map[path].status='diverged';await assert.rejects(()=>verifyRepositories(env,cfg,get),/SOURCE_PIN_NOT_MAIN_ANCESTOR/);
});
test('private child env excludes credentials and external Actions services; hidden lint output does not escape',()=>temporary(dir=>{
 const x=childEnv({...env,GITHUB_OUTPUT:'/real/public-output',GITHUB_ENV:'/real/env',GITHUB_STEP_SUMMARY:'/real/summary',
 ACTIONS_RUNTIME_TOKEN:'SECRET_CANARY',ACTIONS_CACHE_URL:'https://bad.invalid',KBCS_ARTIFACT_KEY:'SECRET_CANARY',BATTLECATS_APK_READ_TOKEN:'SECRET_CANARY',
 GH_TOKEN:'SECRET_CANARY',AWS_SECRET_ACCESS_KEY:'SECRET_CANARY'}, {},dir);
 for(const k of ['KBCS_DEV_READ_TOKEN','KBCS_PUBLIC_READ_TOKEN','ACTIONS_RUNTIME_TOKEN','ACTIONS_CACHE_URL','KBCS_ARTIFACT_KEY','GH_TOKEN','BATTLECATS_APK_READ_TOKEN','AWS_SECRET_ACCESS_KEY'])assert(!(k in x));
 assert.equal(x.GITHUB_OUTPUT,path.join(dir,'GITHUB_OUTPUT'));assert.equal(x.GITHUB_ENV,path.join(dir,'GITHUB_ENV'));assert.equal(x.GITHUB_STEP_SUMMARY,path.join(dir,'GITHUB_STEP_SUMMARY'));
 // Actual subprocess intentionally emits raw code + secret and fails.
 const mod=new URL('./secure-ci.mjs',import.meta.url).href;
 const source="PRIVATE_SOURCE_CANARY secret:PRIVATE_SECRET_CANARY";
 const expr="import { stage,childEnv } from "+JSON.stringify(mod)+";try{stage(process.execPath,['-e',"+JSON.stringify("console.log("+JSON.stringify(source)+");console.error("+JSON.stringify(source)+");process.exit(7)")+"],{cwd:"+JSON.stringify(dir)+",env:childEnv(process.env,{},"+JSON.stringify(dir)+"),name:'native-clippy'})}catch(e){if(e.safeCode!=='STAGE_FAILED_NATIVE_CLIPPY')process.exit(3);process.exit(1)}";
 const result=spawnSync(process.execPath,['--input-type=module','-e',expr],{encoding:'utf8'});
 assert.equal(result.status,1);assert.match(result.stdout,/native-clippy failed/);assert(!result.stdout.includes('CANARY'));assert(!result.stderr.includes('CANARY'));
}));
test('control output accepts only bounded allowlisted fields and rejects invalid output',()=>temporary(dir=>{
 const p=path.join(dir,'worker-out');fs.writeFileSync(p,'state=ready\nprivate_raw=PRIVATE_ANALYSIS_CANARY\n');
 assert.deepEqual(parsePrivateOutput(p,{state:/^ready$/}),{state:'ready'});
 fs.appendFileSync(p,'state=ready\n');assert.throws(()=>parsePrivateOutput(p,{state:/^ready$/}),/PRIVATE_OUTPUT_INVALID/);
}));
test('AES-GCM sealed binary is bound to job context and never contains unencrypted payload',()=>{
 const key=Buffer.alloc(32,91),aad=Buffer.from('run/target/pin'),canary='PRIVATE_SOURCE_CANARY';
 const files={'app.zip':Buffer.from(canary).toString('base64')};
 const b=seal(key,aad,files);
 assert(!b.includes(Buffer.from(canary))&&!b.includes(Buffer.from(files['app.zip'])));
 assert.deepEqual(openEnvelope(key,aad,b),files);
 const tamper=Buffer.from(b);tamper[40]^=1;assert.throws(()=>openEnvelope(key,aad,tamper),/ARTIFACT_AUTHENTICATION/);
 assert.throws(()=>openEnvelope(key,Buffer.from('other run'),b),/ARTIFACT_AUTHENTICATION/);
 assert.throws(()=>openEnvelope(Buffer.alloc(32,1),aad,b),/ARTIFACT_AUTHENTICATION/);
});
test('compiled artifact allowlist: extra hidden source or links are rejected; public metadata removes raw private SHA',()=>temporary(dir=>{
 const version='0.1.76',platform='windows-x64',basename='KBCS-'+version+'-'+platform,zip=basename+'.zip',meta=basename+'.json',sum=zip+'.sha256';
 const bytes=Buffer.from('synthetic executable fixture, not an actual distribution'),sha=createHash('sha256').update(bytes).digest('hex');
 fs.writeFileSync(path.join(dir,zip),bytes);fs.writeFileSync(path.join(dir,sum),sha+'  '+zip+'\n');
 fs.writeFileSync(path.join(dir,meta),JSON.stringify({version,target:'x86_64-pc-windows-gnullvm',archive:zip,sha256:sha,commit:dev,localPath:'SECRET_PRIVATE_PATH'}));
 const pack=verifyPackage(dir,version,platform,dev,{phoneDigest:'a'.repeat(64)});
 assert.equal(pack.digest,sha);
 assert(!fs.readFileSync(path.join(dir,meta),'utf8').includes(dev));assert(!fs.readFileSync(path.join(dir,meta),'utf8').includes('SECRET_PRIVATE_PATH'));
 assert.equal(verifyPackage(dir,version,platform,dev,{publicMetadata:true}).digest,sha);
 const clean=fs.readFileSync(path.join(dir,meta),'utf8');
 fs.writeFileSync(path.join(dir,meta),clean.replace('{','{"archive":"PRIVATE_SOURCE_CANARY",'));
 assert.throws(()=>verifyPackage(dir,version,platform,dev,{publicMetadata:true}),/PACKAGE_NONCANONICAL_METADATA/);
 fs.writeFileSync(path.join(dir,meta),clean);
 assert.equal(Object.keys(checkedFiles(dir,[zip,sum,meta])).length,3);
 fs.writeFileSync(path.join(dir,'.source-canary'),'PRIVATE_SOURCE_CANARY');assert.throws(()=>checkedFiles(dir,[zip,sum,meta]),/ARTIFACT_FILE_ALLOWLIST/);
 fs.unlinkSync(path.join(dir,'.source-canary'));fs.unlinkSync(path.join(dir,sum));fs.symlinkSync(zip,path.join(dir,sum));assert.throws(()=>checkedFiles(dir,[zip,sum,meta]),/INVALID_ARTIFACT_FILE/);
}));
test('existing assets workflow_dispatch legacy publish flag becomes checkpoint-only; distinct/manual actor gates',()=>{
 const e={...env,GITHUB_WORKFLOW_REF:PUBLIC.name+'/.github/workflows/native-analysis.yml@refs/heads/main',GITHUB_ACTOR_ID:assets,GITHUB_ACTOR:'assets[bot]',GITHUB_TRIGGERING_ACTOR:'assets[bot]'};
 const a={...event,sender:{id:Number(assets),type:'Bot'},inputs:{assets_commit:sha,publish_reference:'true',check_only:'false'}};
 const c=validateRun(e,a,'analysis');
 assert.deepEqual([nativeRequest(a,e,c).automatic,nativeRequest(a,e,c).stage,nativeRequest(a,e,c).publish_reference],[true,'analyze',false]);
 assert.throws(()=>nativeRequest({...a,inputs:{...a.inputs,checkpoint:'native-analysis-16.1.1-arm64-v8a-aaaaaaaaaaaaaaaa'}},e,c),/NATIVE_AUTO_HINT_ONLY/);
 assert.throws(()=>nativeRequest({...a,inputs:{...a.inputs,force_manual:'true'}},e,c),/NATIVE_MANUAL_OWNER_ONLY/);
 const manual={...env,GITHUB_WORKFLOW_REF:PUBLIC.name+'/.github/workflows/native-analysis.yml@refs/heads/main',KBCS_ASSETS_ACTOR_ID:owner};
 const both={...event,inputs:{assets_commit:sha,publish_reference:'true'}};
 assert.throws(()=>validateRun(manual,both,'analysis'),/ACTOR_ROLE_COLLISION/);
 assert.throws(()=>validateRun({...env,KBCS_ASSETS_ACTOR_ID:owner},event,'build'),/ACTOR_ROLE_COLLISION/);
 const cm=validateRun({...manual,KBCS_ASSETS_ACTOR_ID:assets},both,'analysis');
 assert.throws(()=>nativeRequest(both,{...manual,KBCS_ASSETS_ACTOR_ID:assets},cm),/NATIVE_MANUAL_HINT_REQUIRES_FORCE/);
 assert(!nativeRequest({...both,inputs:{...both.inputs,force_manual:true}},{...manual,KBCS_ASSETS_ACTOR_ID:assets},cm).automatic);
 const ownerNoAssets={...manual,KBCS_ASSETS_ACTOR_ID:''};
 const cna=validateRun(ownerNoAssets,both,'analysis');
 assert.throws(()=>nativeRequest(both,ownerNoAssets,cna),/NATIVE_MANUAL_HINT_REQUIRES_FORCE/);
 assert.throws(()=>nativeRequest({...event,inputs:{expected_version:'16.1.1'}},ownerNoAssets,cna),/NATIVE_MANUAL_HINT_REQUIRES_FORCE/);
 assert.throws(()=>validateRun(e,{...a,sender:{id:Number(assets),type:'User'}},'analysis'),/ANALYSIS_ACTOR_ONLY/);
 assert.throws(()=>validateRun({...e,GITHUB_ACTOR:'not-a-bot',GITHUB_TRIGGERING_ACTOR:'not-a-bot'},a,'analysis'),/ANALYSIS_ACTOR_ONLY/);
 const dis={...e,GITHUB_EVENT_NAME:'repository_dispatch'};
 const d={...a,action:'native-analysis-request',client_payload:{expected_version:'16.1.1'}};
 assert.equal(nativeRequest(d,dis,validateRun(dis,d,'analysis')).expected_version,'16.1.1');
 assert.throws(()=>nativeRequest({...d,client_payload:{expected_version:'16.1.1',publish_reference:true}},dis,validateRun(dis,d,'analysis')),/NATIVE_AUTO_HINT_ONLY/);
});

test('current-only reference staging is owner-only with explicit nonempty private migration pins',()=>{
 const e={...env,GITHUB_WORKFLOW_REF:PUBLIC.name+'/.github/workflows/native-analysis.yml@refs/heads/main'};
 const c=validateRun(e,event,'analysis');
 const input={stage:'stage-reference',checkpoint:'native-analysis-16.0.4-arm64-v8a-aaaaaaaaaaaaaaaa',
  publish_reference:true,migration_branch:'codex/native-rebuild-'+'a'.repeat(16),expected_window:'a'.repeat(64),migration_base:c.privateSha};
 const a={...event,inputs:{...input,migration_base:'pinned'}};
 assert.equal(nativeRequest(a,e,c).stage,'stage-reference');
 assert.equal(nativeRequest(a,e,c).migration_base,c.privateSha);
 assert.equal(nativeRequest({...a,inputs:{...input,migration_base:''}},e,c).migration_base,c.privateSha);
 assert.throws(()=>nativeRequest({...a,inputs:input},e,c),/NATIVE_INPUT_INVALID/);
 for(const delta of [{publish_reference:false},{check_only:true},{migration_branch:''},{expected_window:''},{migration_branch:'codex/native-migration-'+'a'.repeat(16)}]){
  assert.throws(()=>nativeRequest({...a,inputs:{...input,migration_base:'pinned',...delta}},e,c),/NATIVE_MIGRATION_INVALID/);
 }
 assert.throws(()=>nativeRequest({...a,inputs:{...input,migration_base:'c'.repeat(40)}},e,c),/NATIVE_INPUT_INVALID/);
 const ae={...e,GITHUB_ACTOR_ID:assets,GITHUB_ACTOR:'assets[bot]',GITHUB_TRIGGERING_ACTOR:'assets[bot]'};
 const ac={...a,sender:{id:Number(assets),type:'Bot'}};
 assert.throws(()=>nativeRequest(ac,ae,validateRun(ae,ac,'analysis')),/NATIVE_AUTO_HINT_ONLY/);
});

test('verify-only mode has no write credentials and authenticates the complete three-platform distribution',()=>temporary(dir=>{
 const checkEnv={KBCS_PUBLISH:'false',KBCS_PUBLIC_READ_TOKEN:'synthetic read-only'};
 assert.doesNotThrow(()=>requireVerifyOnly(checkEnv,{inputs:{publish:'false'}}));
 assert.throws(()=>requireVerifyOnly({...checkEnv,KBCS_PUBLISH:'true'},{inputs:{publish:'false'}}),/VERIFY_ONLY_NOT_REQUESTED/);
 assert.throws(()=>requireVerifyOnly(checkEnv,{inputs:{publish:true}}),/VERIFY_ONLY_NOT_REQUESTED/);
 for (const key of ['KBCS_PUBLIC_PUBLISH_TOKEN','KBCS_DEV_READ_TOKEN','KBCS_READ_APP_PRIVATE_KEY','KBCS_ANALYSIS_WRITE_TOKEN','BATTLECATS_APK_READ_TOKEN','KBCS_PHONE_KEY','GH_TOKEN'])
  assert.throws(()=>requireVerifyOnly({...checkEnv,[key]:'synthetic token'},{inputs:{publish:false}}),/VERIFY_ONLY_WRITE_OR_PRIVATE_CREDENTIAL/);
 const version='0.1.76',key=Buffer.alloc(32,19),config={privateSha:dev,run:'111',attempt:'1'};
 const platforms={'windows-x64':'x86_64-pc-windows-gnullvm','macos-arm64':'aarch64-apple-darwin','macos-x64':'x86_64-apple-darwin'};
 const original=process.env.KBCS_ARTIFACT_KEY;process.env.KBCS_ARTIFACT_KEY=key.toString('base64');
 const create=(platform,phone='a'.repeat(64))=>{
  const name='KBCS-'+version+'-'+platform,archive=name+'.zip',raw=Buffer.from('synthetic distribution '+platform),digest=createHash('sha256').update(raw).digest('hex');
  const meta=JSON.stringify({version,target:platforms[platform],archive,sha256:digest,buildId:revisionId(dev),phoneRuntimeSha256:phone},null,2)+'\n';
  const files={[archive]:raw.toString('base64'),[archive+'.sha256']:Buffer.from(digest+'  '+archive+'\n').toString('base64'),[name+'.json']:Buffer.from(meta).toString('base64')};
  const aad=Buffer.from(JSON.stringify([PUBLIC.id,PRIVATE.id,config.run,config.attempt,config.privateSha,platform]));
  const incoming=path.join(dir,'incoming-'+platform);fs.mkdirSync(incoming,{recursive:true});
  fs.writeFileSync(path.join(incoming,'sealed-'+platform+'.bin'),seal(key,aad,files));
 };
 try{
  for(const p of Object.keys(platforms))create(p);
  const audit=[];const out=verifySealedDistribution(config,path.join(dir,'verified'),version,dir,(zip,p,v)=>{assert(fs.statSync(zip).isFile());assert.equal(v,version);audit.push(p)});
  assert.deepEqual(audit,Object.keys(platforms));assert.equal(out.all.length,9);assert.equal(out.commonPhone,'a'.repeat(64));
  create('macos-x64','b'.repeat(64));
  assert.throws(()=>verifySealedDistribution(config,path.join(dir,'badphone'),version,dir,()=>{}),/PHONE_RUNTIME_MISMATCH/);
  create('macos-x64');
  fs.unlinkSync(path.join(dir,'incoming-macos-x64','sealed-macos-x64.bin'));
  assert.throws(()=>verifySealedDistribution(config,path.join(dir,'missing'),version,dir,()=>{}));
 }finally{if(original===undefined)delete process.env.KBCS_ARTIFACT_KEY;else process.env.KBCS_ARTIFACT_KEY=original;}
}));

test('exact public distribution root requires all reviewed regular blobs; protects document and secret boundaries',()=>{
 const names=[...PUBLIC_TREE_FILES];
 assert.equal(names.length,42);
 assert.deepEqual([...names].sort(),[".github/scripts/audit-zip.py", ".github/scripts/public-analysis-auth.mjs", ".github/scripts/public-analysis-auth.test.mjs", ".github/scripts/public-analysis.mjs", ".github/scripts/secure-ci.mjs", ".github/scripts/secure-ci.test.mjs", ".github/scripts/test_workflow_boundary.py", ".github/workflows/build-platform.yml", ".github/workflows/build.yml", ".github/workflows/native-analysis.yml", "README.md", "licenses/html2canvas.LICENSE", "licenses/noto-fonts-NOTICE.txt", "licenses/roboto-fonts-NOTICE.txt", "readme-assets/kbcs-hero.svg", "readme-assets/kbcs-index.svg", "samples/meeting-notes.md", "samples/project-plan.txt.md", "samples/reference.json.md", "samples/report.csv.md", "samples/workspace-notes.md", "tools/native-analysis/checkpoint_run.py", "tools/native-analysis/ghidra/ExportCache.java", "tools/native-analysis/ghidra/ExportStructure.java", "tools/native-analysis/ghidra/runtime.json", "tools/native-analysis/indexer/apk.py", "tools/native-analysis/indexer/arrival.py", "tools/native-analysis/indexer/checkpoint_origin.py", "tools/native-analysis/indexer/ci.py", "tools/native-analysis/indexer/ci_structure.py", "tools/native-analysis/indexer/complete.py", "tools/native-analysis/indexer/memory.py", "tools/native-analysis/indexer/network.py", "tools/native-analysis/indexer/run.py", "tools/native-analysis/indexer/split_guard.py", "tools/native-analysis/indexer/store.py", "tools/native-analysis/indexer/upstream.py", "tools/native-analysis/manifest.json", "tools/native-analysis/matcher/structure.py", "tools/native-analysis/phase_state.py", "tools/native-analysis/tests/test_checkpoint.py", "tools/native-analysis/verify_checkpoint.py"]);
 assert(validPublicTree(names));
 for(const bad of ['src/core.rs','research/reference/secret.md','.github/scripts/source.patch','README.md ','ui/tests/canary.js','docs/releases/0.1.76.md','readme-assets/unreviewed.svg','samples/unreviewed.md','samples/source.js.md','samples/../README.md','tools/native-analysis/research/cli/export_actor.py','tools/native-analysis/private-material.tar','tools/native-analysis/indexer/unreviewed.py'])assert(!validPublicTree([...names,bad]));
 assert(!validPublicTree(names.slice(1)));assert(!validPublicTree([...names.slice(1),names[1]]));
 const listing=names.map(n=>'100644 blob '+sha+'\t'+n+'\0').join('');
 assert.deepEqual(parsePublicTree(listing),names);
 for(const replacement of ['120000 blob','160000 commit','100755 blob'])assert.throws(()=>parsePublicTree(listing.replace('100644 blob',replacement)),/PUBLIC_TREE_FILE_MODE/);
 const folder=new URL('../../',import.meta.url);
 const files=Object.fromEntries(names.map(n=>[n,fs.readFileSync(new URL(n,folder))]));
 assert.doesNotThrow(()=>verifyPublicContents(files,dev));
 for(const doc of ["README.md","readme-assets/kbcs-hero.svg","readme-assets/kbcs-index.svg","samples/meeting-notes.md","samples/project-plan.txt.md","samples/reference.json.md","samples/report.csv.md","samples/workspace-notes.md"]){
   const tampered=Buffer.concat([files[doc],Buffer.from('\nchanged document')]);
   assert.throws(()=>verifyPublicContents({...files,[doc]:tampered},dev),/PUBLIC_DOCUMENT_CHANGED/);
 }
 assert.throws(()=>verifyPublicContents({...files,'tools/native-analysis/indexer/ci.py':Buffer.from('changed analyzer')},dev),/PUBLIC_ANALYZER_CHANGED/);
 assert.doesNotThrow(()=>verifyPublicContents(files,null));
 assert.throws(()=>verifyPublicContents({...files,'samples/unreviewed.md':Buffer.from('unreviewed')},dev),/PUBLIC_CONTENT_INPUT/);
 const canaries=[dev,dev.toUpperCase(),['-----BEGIN RSA','PRIVATE KEY-----'].join(' '),'ghp_'+'X'.repeat(40),'github_pat_'+'x'.repeat(50)];
 for(const secret of canaries){
   const bytes=Buffer.concat([files['.github/scripts/secure-ci.test.mjs'],Buffer.from(secret)]);
   assert.throws(()=>verifyPublicContents({...files,'.github/scripts/secure-ci.test.mjs':bytes},dev),/PUBLIC_CONTENT_CREDENTIAL_OR_PRIVATE_PIN/);
 }
 const arbitrary='0123456789 synthetic scoped secret';
 assert.throws(()=>verifyPublicContents({...files,'README.md':Buffer.from(arbitrary)},dev,{KBCS_ARTIFACT_KEY:arbitrary}),/PUBLIC_CONTENT_CREDENTIAL_OR_PRIVATE_PIN/);
});



test('credential-bearing bootstrap never permits build/test action with actual secrets',()=>{
 assert.doesNotThrow(()=>assertNoPrivateCredentials({PATH:'/bin'}));
 for(const k of ['KBCS_DEV_READ_TOKEN','KBCS_READ_APP_PRIVATE_KEY','KBCS_READ_APP_ID','KBCS_READ_INSTALLATION_ID','KBCS_ANALYSIS_WRITE_TOKEN','BATTLECATS_APK_READ_TOKEN','KBCS_PUBLIC_PUBLISH_TOKEN','KBCS_DEV_SOURCE_SHA','KBCS_PHONE_KEY','KBCS_ARTIFACT_KEY','KBCS_PUBLIC_READ_TOKEN','GH_TOKEN','GITHUB_TOKEN'])
  assert.throws(()=>assertNoPrivateCredentials({[k]:'PRIVATE_SECRET_CANARY'}),/PRIVATE_CREDENTIAL_IN_CODE_STEP/);
});
test('read installation JWT is RS256, exact issuer and short-lived; scope narrowed and token revoked on success, invalid scope or checkout failure',async()=>{
 const {privateKey,publicKey}=generateKeyPairSync('rsa',{modulusLength:2048});
 const appEnv={KBCS_READ_APP_ID:'6789',KBCS_READ_INSTALLATION_ID:'9876',KBCS_READ_APP_PRIVATE_KEY:privateKey.export({format:'pem',type:'pkcs8'})};
 const now=Date.now(),jwt=createAppJwt(appEnv,Math.floor(now/1000)),[h,p,sig]=jwt.split('.');
 assert.deepEqual(JSON.parse(Buffer.from(h,'base64url')), {alg:'RS256',typ:'JWT'});
 const claims=JSON.parse(Buffer.from(p,'base64url'));assert.equal(claims.iss,'6789');assert.equal(claims.exp-claims.iat,600);
 assert(verify('RSA-SHA256',Buffer.from(h+'.'+p),publicKey,Buffer.from(sig,'base64url')));
 const token='synthetic-installation-token-NOT-LIVE',base={token,permissions:{metadata:'read',contents:'read'},repositories:[{id:Number(PRIVATE.id)}],expires_at:new Date(now+3600000).toISOString()};
 for(const bad of [null,{permissions:{contents:'write'}},{permissions:{contents:'read',actions:'write'}},{repositories:[{id:Number(PUBLIC.id)}]},{repositories:[{id:Number(PRIVATE.id)},{id:Number(PUBLIC.id)}]},{expires_at:new Date(now+7200000).toISOString()}]){
  const calls=[];let work=0;
  const request=async(ep,auth,method,body)=>{
   calls.push(method);
   if(method==='POST'){assert.equal(ep,'app/installations/9876/access_tokens');assert.deepEqual(body,{repository_ids:[Number(PRIVATE.id)],permissions:{contents:'read'}});assert.equal(auth.split('.').length,3);return {...base,...bad};}
   assert.equal(ep,'installation/token');assert.equal(auth,token);return {};
  };
  const fn=()=>withReadInstallation(appEnv,async(t)=>{work++;assert.equal(t,token);return 'ok';},request,now);
  if(bad){await assert.rejects(fn,/INSTALLATION_TOKEN_|INSTALLATION_REPOSITORY_/);assert.equal(work,0);}
  else{assert.equal(await fn(),'ok');assert.equal(work,1);}
  assert.deepEqual(calls,['POST','DELETE']);
 }
 const calls=[];
 const request=async(ep,auth,method)=>{calls.push(method);return method==='POST'?base:{}};
 await assert.rejects(()=>withReadInstallation(appEnv,async()=>{throw Error('checkout failed')},request,now),/checkout failed/);
 assert.deepEqual(calls,['POST','DELETE']);
 const revocationFailure=async(ep,auth,method)=>{if(method==='DELETE')throw Error('revoke failed');return base;};
 await assert.rejects(()=>withReadInstallation(appEnv,async()=>true,revocationFailure,now),/revoke failed/);
});

test('every downstream build/analysis action requires nonempty canonical opaque build identity',()=>{
 const aEnv={...env,GITHUB_WORKFLOW_REF:PUBLIC.name+'/.github/workflows/native-analysis.yml@refs/heads/main'};
 for(const action of ['bootstrap-phone','phone','seal-phone','bootstrap-build','restore-phone','platform','seal-platform','publish','verify-only','analysis-bootstrap','analysis-tests','analysis-run']){
  const mode=action.startsWith('analysis-')?'analysis':'build',e=mode==='analysis'?aEnv:env;
  for(const value of [undefined,'','xyz','A'.repeat(64),'0'.repeat(63)])assert.throws(()=>validateRun({...e,KBCS_EXPECTED_BUILD_ID:value},event,mode,action),/EXPECTED_BUILD_ID_REQUIRED/);
  assert.throws(()=>validateRun({...e,KBCS_EXPECTED_BUILD_ID:'f'.repeat(64)},event,mode,action),/SOURCE_PIN_CHANGED_BETWEEN_JOBS/);
  assert.equal(validateRun({...e,KBCS_EXPECTED_BUILD_ID:revisionId(dev)},event,mode,action).privateSha,dev);
 }
 for(const [mode,action,e] of [['build','bootstrap-prepare',env],['build','prepare',env],['analysis','analysis-arrival-bootstrap',aEnv],['analysis','analysis-arrival',aEnv]])
  assert.doesNotThrow(()=>validateRun({...e,KBCS_EXPECTED_BUILD_ID:undefined},event,mode,action));
});
test('read arrival worker cannot inherit App RSA/private write/release keys; token file local-only, safe mode, revocation even after worker failure',async()=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'kbcs-arrival-tests-'));
 const token='synthetic.jwt.with-readable-token-NOT-LIVE';
 assert.doesNotThrow(()=>noLongLivedArrivalCredentials({KBCS_PUBLIC_READ_TOKEN:'synthetic-public-read'}));
 for(const key of ['KBCS_DEV_READ_TOKEN','KBCS_READ_APP_ID','KBCS_READ_INSTALLATION_ID','KBCS_READ_APP_PRIVATE_KEY','KBCS_DEV_SOURCE_SHA','KBCS_ANALYSIS_WRITE_TOKEN','BATTLECATS_APK_READ_TOKEN','KBCS_PUBLIC_PUBLISH_TOKEN','KBCS_PHONE_KEY','KBCS_ARTIFACT_KEY','GH_TOKEN','GITHUB_TOKEN'])
  assert.throws(()=>noLongLivedArrivalCredentials({[key]:'PRIVATE_SECRET_CANARY'}),/ARRIVAL_LONG_LIVED_CREDENTIAL/);
 try{
  stageArrivalToken(root,token);
  assert.equal(readArrivalToken(root),token);
  assert.throws(()=>stageArrivalToken(root,token));
  const f=path.join(root,'arrival-read-token');
  if(process.platform!=='win32'){
   assert.equal(fs.statSync(f).mode&0o777,0o600);
   fs.chmodSync(f,0o644);assert.throws(()=>readArrivalToken(root),/UNSAFE_ARRIVAL_TOKEN_FILE/);
   fs.chmodSync(f,0o600);
  }
  const calls=[];try{throw Error('synthetic private worker failure');}catch{}
  await revokeArrival(root,async(ep,t,method)=>{calls.push([ep,t,method]);return {};},true);
  assert.deepEqual(calls,[['installation/token',token,'DELETE']]);assert(!fs.existsSync(root));
  await assert.rejects(()=>revokeArrival(root,()=>{},true),/MISSING_ARRIVAL_REVOKE_RECORD/);
  await revokeArrival(root,()=>{},false);
  fs.mkdirSync(root);stageArrivalToken(root,token);
  await assert.rejects(()=>revokeArrival(root,async()=>{throw Error('revoke failure')},true),/revoke failure/);
  assert(!fs.existsSync(root));
 }finally{fs.rmSync(root,{recursive:true,force:true});}
});
