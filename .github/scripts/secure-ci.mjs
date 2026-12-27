import {createHash,createCipheriv,createDecipheriv,randomBytes,createSign,createPrivateKey} from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {spawnSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';

export const PUBLIC={name:'sinsuirakv0/KBCS',id:'1426264492'};
export const PRIVATE={name:'sinsuirakv0/KBCS-dev',id:'1512243522'};
const SHA=/^[0-9a-f]{40}$/,V=/^(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)$/;
const ID=/^[1-9]\d{0,19}$/;
const READ_TOKEN=/^[A-Za-z0-9_.~+\/-]{20,4096}={0,2}$/;
const MODES={build:'build.yml',analysis:'native-analysis.yml'};
const TARGETS={'windows-x64':'x86_64-pc-windows-gnullvm','macos-arm64':'aarch64-apple-darwin','macos-x64':'x86_64-apple-darwin'};
const KINDS=new Set(['phone','windows-x64','macos-arm64','macos-x64']);
const fail=code=>{throw Object.assign(new Error(code),{safeCode:code})};
const require=(ok,code)=>{if(!ok)fail(code)};
const hash=b=>createHash('sha256').update(b).digest('hex');
const fileHash=p=>hash(fs.readFileSync(p));
export const revisionId=sha=>hash(Buffer.from('KBCS private revision v1\0'+sha));
const safeStage=/^[a-z][a-z0-9-]{0,48}$/;
const seconds=start=>Math.round((Date.now()-start)/1000);
const log=(stage,outcome,sec)=>{require(safeStage.test(stage),'INVALID_STAGE');process.stdout.write('KBCS '+stage+' '+outcome+' '+sec+'s\n')};

const EXPECTED_ID_ACTIONS=new Set(['bootstrap-phone','phone','seal-phone','bootstrap-build','restore-phone','platform',
  'seal-platform','publish','verify-only','analysis-bootstrap','analysis-tests','analysis-run']);
export function validateRun(env,event,mode,action=null){
  require(![env.RUNNER_DEBUG,env.ACTIONS_STEP_DEBUG,env.ACTIONS_RUNNER_DEBUG].some(v=>['1','true'].includes(String(v).toLowerCase())),'DEBUG_FORBIDDEN');
  require(MODES[mode]&&env.GITHUB_ACTIONS==='true'&&env.RUNNER_ENVIRONMENT==='github-hosted','UNTRUSTED_RUNNER');
  require(env.GITHUB_REPOSITORY===PUBLIC.name&&env.GITHUB_REPOSITORY_ID===PUBLIC.id&&
    String(event.repository?.id)===PUBLIC.id&&event.repository?.full_name===PUBLIC.name&&event.repository?.private===false,'WRONG_PUBLIC_REPOSITORY');
  require(env.GITHUB_REF==='refs/heads/main'&&SHA.test(env.GITHUB_SHA??'')&&
    env.GITHUB_WORKFLOW_REF===PUBLIC.name+'/.github/workflows/'+MODES[mode]+'@refs/heads/main','UNTRUSTED_REF');
  require(ID.test(env.GITHUB_RUN_ID??'')&&ID.test(env.GITHUB_RUN_ATTEMPT??'')&&
    ID.test(env.GITHUB_ACTOR_ID??'')&&String(event.sender?.id)===env.GITHUB_ACTOR_ID,'UNTRUSTED_SENDER');
  require(env.GITHUB_TRIGGERING_ACTOR===env.GITHUB_ACTOR,'UNTRUSTED_RETRY');
  require(ID.test(env.KBCS_OWNER_ACTOR_ID??'')&&(!env.KBCS_ASSETS_ACTOR_ID||
    (ID.test(env.KBCS_ASSETS_ACTOR_ID)&&env.KBCS_ASSETS_ACTOR_ID!==env.KBCS_OWNER_ACTOR_ID)),'ACTOR_ROLE_COLLISION');
  const owner=env.GITHUB_ACTOR_ID===env.KBCS_OWNER_ACTOR_ID&&event.sender?.type==='User';
  const assets=env.GITHUB_ACTOR_ID===env.KBCS_ASSETS_ACTOR_ID&&event.sender?.type==='Bot'&&env.GITHUB_ACTOR.endsWith('[bot]');
  if(mode==='build')require(owner&&env.GITHUB_EVENT_NAME==='workflow_dispatch','BUILD_OWNER_ONLY');
  else{
    require(['workflow_dispatch','repository_dispatch'].includes(env.GITHUB_EVENT_NAME),'UNTRUSTED_EVENT');
    if(env.GITHUB_EVENT_NAME==='repository_dispatch')require(assets&&event.action==='native-analysis-request','ANALYSIS_DISPATCH_ONLY');
    else require(owner||assets,'ANALYSIS_ACTOR_ONLY');
  }
  require(SHA.test(env.KBCS_DEV_SOURCE_SHA??''),'SOURCE_PIN_REQUIRED');
  if(EXPECTED_ID_ACTIONS.has(action))require(/^[a-f0-9]{64}$/.test(env.KBCS_EXPECTED_BUILD_ID??''),'EXPECTED_BUILD_ID_REQUIRED');
  if(env.KBCS_EXPECTED_BUILD_ID)require(env.KBCS_EXPECTED_BUILD_ID===revisionId(env.KBCS_DEV_SOURCE_SHA),'SOURCE_PIN_CHANGED_BETWEEN_JOBS');
  return {owner,assets,privateSha:env.KBCS_DEV_SOURCE_SHA,run:env.GITHUB_RUN_ID,attempt:env.GITHUB_RUN_ATTEMPT};
}
const allowedEnvironment=new Set(['PATH','Path','HOME','USERPROFILE','USER','USERNAME','SystemRoot','SYSTEMROOT','WINDIR','windir','COMSPEC','ComSpec','PATHEXT','TEMP','TMP','TMPDIR','LANG','LC_ALL','TZ',
  'RUNNER_TEMP','RUNNER_OS','RUNNER_ARCH','RUNNER_ENVIRONMENT','GITHUB_ACTIONS','GITHUB_REPOSITORY','GITHUB_REPOSITORY_ID','GITHUB_REF','GITHUB_SHA','GITHUB_WORKFLOW_REF','GITHUB_EVENT_NAME','GITHUB_EVENT_PATH','GITHUB_RUN_ID','GITHUB_RUN_ATTEMPT','GITHUB_ACTOR','GITHUB_ACTOR_ID','GITHUB_TRIGGERING_ACTOR',
  'JAVA_HOME','JAVA_HOME_21_X64','JAVA_HOME_21_ARM64','CARGO_HOME','RUSTUP_HOME','RUSTUP_TOOLCHAIN','PYTHONHOME','MACOSX_DEPLOYMENT_TARGET','SDKROOT','DEVELOPER_DIR','NUMBER_OF_PROCESSORS','PROCESSOR_ARCHITECTURE','LOCALAPPDATA','APPDATA','ProgramFiles','ProgramFiles(x86)','ProgramData','HOMEDRIVE','HOMEPATH','SHELL','SHELLOPTS','BASH_ENV','SSH_AUTH_SOCK']);
export function childEnv(base=process.env,extra={},controlDir){
  const result={};for(const [k,v]of Object.entries(base))if(allowedEnvironment.has(k)&&!['BASH_ENV','SSH_AUTH_SOCK'].includes(k))result[k]=v;
  // 偶発的なログ/環境継承を減らす。これは同UIDの隔離・sandboxではない。
  for(const n of ['GITHUB_ENV','GITHUB_OUTPUT','GITHUB_STEP_SUMMARY','GITHUB_PATH','GITHUB_STATE'])result[n]=path.join(controlDir,n);
  return {...result,...extra,GIT_TERMINAL_PROMPT:'0',GIT_CONFIG_NOSYSTEM:'1',GIT_CONFIG_GLOBAL:path.join(controlDir,'gitconfig'),GH_CONFIG_DIR:path.join(controlDir,'gh-config'),CARGO_TERM_COLOR:'never',PYTHONUTF8:'1',CARGO_NET_RETRY:'4',CARGO_INCREMENTAL:'0'};
}
export function stage(command,args,{cwd,env,timeout=90*60*1000,read=false,name}){
  require(safeStage.test(name),'INVALID_STAGE');
  const start=Date.now(),r=spawnSync(command,args,{cwd,env,timeout,windowsHide:true,encoding:'utf8',maxBuffer:256*1024*1024,stdio:read?['ignore','pipe','ignore']:['ignore','ignore','ignore']});
  if(r.status!==0||r.error){log(name,'failed',seconds(start));fail('STAGE_FAILED_'+name.toUpperCase().replaceAll('-','_'));}
  log(name,'ok',seconds(start));return read==='raw'?r.stdout:read?r.stdout.trim():null;
}
export function parsePrivateOutput(file,allowed){
  const out={};if(!fs.existsSync(file))return out;
  const data=fs.readFileSync(file,'utf8');require(data.length<65536,'PRIVATE_OUTPUT_TOO_LARGE');
  for(const line of data.trim().split(/\r?\n/)){if(!line)continue;
    const i=line.indexOf('='),key=line.slice(0,i),value=line.slice(i+1);
    if(Object.hasOwn(allowed,key)){require(i>0&&!Object.hasOwn(out,key)&&allowed[key].test(value),'PRIVATE_OUTPUT_INVALID');out[key]=value;}
  }
  return out;
}
function output(name,value){
  require(/^[a-z][a-z0-9_-]+$/.test(name)&&/^[a-zA-Z0-9_.-]{1,160}$/.test(value),'UNSAFE_OUTPUT');
  fs.appendFileSync(process.env.GITHUB_OUTPUT,name+'='+value+'\n');
}
async function getJson(endpoint,token){
  const response=await fetch('https://api.github.com/'+endpoint,{headers:{Accept:'application/vnd.github+json','User-Agent':'KBCS-release-orchestrator','X-GitHub-Api-Version':'2022-11-28',...(token?{Authorization:'Bearer '+token}:{})},redirect:'error',signal:AbortSignal.timeout(30000)});
  require(response.ok,'API_READ_FAILED');return response.json();
}
export async function verifyRepositories(env,config,get=getJson,privateToken=env.KBCS_DEV_READ_TOKEN){
  const pub=await get('repos/'+PUBLIC.name,env.KBCS_PUBLIC_READ_TOKEN);
  require(String(pub.id)===PUBLIC.id&&pub.full_name===PUBLIC.name&&pub.private===false&&pub.default_branch==='main','PUBLIC_REPOSITORY_MISMATCH');
  const main=await get('repos/'+PUBLIC.name+'/git/ref/heads/main',env.KBCS_PUBLIC_READ_TOKEN);
  require(main.object?.sha===env.GITHUB_SHA,'WORKFLOW_MAIN_ADVANCED');
  if(!config.privateSha)return;
  require(privateToken&&privateToken!==env.KBCS_PUBLIC_READ_TOKEN,'PRIVATE_READ_TOKEN_REQUIRED');
  const dev=await get('repos/'+PRIVATE.name,privateToken);
  require(String(dev.id)===PRIVATE.id&&dev.full_name===PRIVATE.name&&dev.private===true&&dev.default_branch==='main','PRIVATE_REPOSITORY_MISMATCH');
  const privateMain=await get('repos/'+PRIVATE.name+'/git/ref/heads/main',privateToken);
  require(SHA.test(privateMain.object?.sha??''),'SOURCE_MAIN_INVALID');
  if(privateMain.object.sha!==config.privateSha){const comparison=await get('repos/'+PRIVATE.name+'/compare/'+config.privateSha+'...'+privateMain.object.sha,privateToken);require(comparison.status==='ahead'&&comparison.base_commit?.sha===config.privateSha&&comparison.merge_base_commit?.sha===config.privateSha,'SOURCE_PIN_NOT_MAIN_ANCESTOR');}
}
const resolveDir=()=>fs.mkdtempSync(path.join(process.env.RUNNER_TEMP||os.tmpdir(),'kbcs-secure-'));
const mkdir=p=>fs.mkdirSync(p,{recursive:true});
function checkoutPrivate(root,config,mode,analysisStage='all',stageName='clone-private',token=process.env.KBCS_DEV_READ_TOKEN){
  const src=path.join(root,'source'),ctl=path.join(root,'control');mkdir(src);mkdir(ctl);
  const env=childEnv(process.env,{},ctl);
  require(token,'PRIVATE_READ_TOKEN_REQUIRED');
  const auth=Buffer.from('x-access-token:'+token).toString('base64');
  const readEnv={...env,GIT_CONFIG_COUNT:'1',GIT_CONFIG_KEY_0:'http.https://github.com/.extraheader',GIT_CONFIG_VALUE_0:'AUTHORIZATION: basic '+auth};
  const git=(a,read=false,withAuth=false)=>stage('git',a,{cwd:src,env:withAuth?readEnv:env,read,name:stageName});
  const emptyTemplate=path.join(ctl,'empty-git-template');mkdir(emptyTemplate);
  git(['init','--quiet','--template='+emptyTemplate]);git(['remote','add','origin','https://github.com/'+PRIVATE.name+'.git']);
  git(['sparse-checkout','init','--cone']);
  git(['sparse-checkout','set',...(mode==='analysis'?['research/indexer','research/matcher','research/cli','research/ghidra','research/inputs','scripts',...(analysisStage==='analyze'?[]:['research/reference','research/comparisons'])]:['.cargo','.github','crates','native','scripts','ui'])]);
  git(['fetch','--no-tags','--depth=1','--filter=blob:none','origin',config.privateSha],false,true);
  git(['checkout','--detach','--quiet','FETCH_HEAD'],false,true);
  require(git(['rev-parse','HEAD'],true)===config.privateSha,'PRIVATE_CHECKOUT_MISMATCH');
  require(git(['remote','get-url','origin'],true)==='https://github.com/'+PRIVATE.name+'.git','PRIVATE_REMOTE_MISMATCH');
  // authはsubprocessのenv内だけ。remotes/configには保存しない。
  require(!fs.readFileSync(path.join(src,'.git','config'),'utf8').includes(auth),'PERSISTED_CHECKOUT_CREDENTIAL');
  return {src,ctl,env};
}
function versionAt(src){
  const text=fs.readFileSync(path.join(src,'Cargo.toml'),'utf8'),version=/^\[workspace\.package\]\s*\nversion\s*=\s*"([^"]+)"\s*$/m.exec(text)?.[1];
  require(V.test(version??''),'VERSION_INVALID');return version;
}
function context(kind,config){
  require(KINDS.has(kind),'INVALID_ARTIFACT_KIND');
  return Buffer.from(JSON.stringify([PUBLIC.id,PRIVATE.id,config.run,config.attempt,config.privateSha,kind]),'utf8');
}
function keyFromEnv(variable='KBCS_ARTIFACT_KEY'){
  const raw=process.env[variable]??'';
  require(/^[A-Za-z0-9+/]{43}=$/.test(raw),'ARTIFACT_KEY_REQUIRED');
  const key=Buffer.from(raw,'base64');require(key.length===32&&key.toString('base64')===raw,'ARTIFACT_KEY_INVALID');return key;
}
export function seal(key,aad,files){
  require(Buffer.isBuffer(key)&&key.length===32,'ARTIFACT_KEY_INVALID');
  const nonce=randomBytes(12),cipher=createCipheriv('aes-256-gcm',key,nonce);cipher.setAAD(aad);
  const plain=Buffer.from(JSON.stringify(files),'utf8'),body=Buffer.concat([cipher.update(plain),cipher.final()]);
  return Buffer.concat([Buffer.from('KBCSSEC1'),nonce,cipher.getAuthTag(),body]);
}
export function openEnvelope(key,aad,sealed){
  require(sealed.length>36&&sealed.length<400*1024*1024&&sealed.subarray(0,8).equals(Buffer.from('KBCSSEC1')),'ARTIFACT_FORMAT');
  try{const decipher=createDecipheriv('aes-256-gcm',key,sealed.subarray(8,20));decipher.setAAD(aad);decipher.setAuthTag(sealed.subarray(20,36));
    return JSON.parse(Buffer.concat([decipher.update(sealed.subarray(36)),decipher.final()]).toString('utf8'));
  }catch{fail('ARTIFACT_AUTHENTICATION');}
}
function packageNames(version,platform){require(V.test(version)&&Object.hasOwn(TARGETS,platform),'INVALID_RELEASE_IDENTITY');const name='KBCS-'+version+'-'+platform;return [name+'.zip',name+'.zip.sha256',name+'.json'];}
function verifyFiles(folder,expected){
  const names=fs.readdirSync(folder).sort();require(JSON.stringify(names)===JSON.stringify([...expected].sort()),'ARTIFACT_FILE_ALLOWLIST');
  for(const name of expected){const st=fs.lstatSync(path.join(folder,name));require(st.isFile()&&!st.isSymbolicLink()&&st.nlink===1&&st.size>0&&st.size<200*1024*1024,'INVALID_ARTIFACT_FILE');}
}
export function checkedFiles(folder,expected){verifyFiles(folder,expected);return Object.fromEntries(expected.map(name=>[name,fs.readFileSync(path.join(folder,name)).toString('base64')]));}
function unpackFiles(files,folder,expected){
  require(files&&typeof files==='object'&&!Array.isArray(files)&&JSON.stringify(Object.keys(files).sort())===JSON.stringify([...expected].sort()),'ARTIFACT_FILE_ALLOWLIST');
  mkdir(folder);for(const name of expected){const raw=files[name];require(typeof raw==='string'&&/^[A-Za-z0-9+/]+={0,2}$/.test(raw),'INVALID_ARTIFACT_BYTES');const b=Buffer.from(raw,'base64');require(b.length>0&&b.length<200*1024*1024&&b.toString('base64')===raw,'INVALID_ARTIFACT_BYTES');fs.writeFileSync(path.join(folder,name),b,{flag:'wx'});}
}
export function verifyPackage(folder,version,platform,privateSha,{publicMetadata=false,phoneDigest=null}={}){
  const [zip,checksum,meta]=packageNames(version,platform);verifyFiles(folder,[zip,checksum,meta]);
  const digest=fileHash(path.join(folder,zip));
  const metaRaw=fs.readFileSync(path.join(folder,meta),'utf8'),sumRaw=fs.readFileSync(path.join(folder,checksum),'ascii');
  const m=JSON.parse(metaRaw),h=sumRaw.trim().split(/\s+/);
  require(m.version===version&&m.target===TARGETS[platform]&&m.archive===zip&&m.sha256===digest&&h.length===2&&h[0]===digest&&h[1]===zip,'PACKAGE_INTEGRITY_MISMATCH');
  const buildId=revisionId(privateSha);
  if(publicMetadata){
    require(m.buildId===buildId&&/^[a-f0-9]{64}$/.test(m.phoneRuntimeSha256??'')&&JSON.stringify(Object.keys(m).sort())===JSON.stringify(['archive','buildId','sha256','target','version','phoneRuntimeSha256'].sort()),'PACKAGE_PUBLIC_METADATA_MISMATCH');
    phoneDigest=m.phoneRuntimeSha256;
  }else{
    require(m.commit===privateSha&&/^[a-f0-9]{64}$/.test(phoneDigest??''),'PACKAGE_PRIVATE_REVISION_MISMATCH');
  }
  const canonical=JSON.stringify({version,target:m.target,archive:zip,sha256:digest,buildId,phoneRuntimeSha256:phoneDigest},null,2)+'\n';
  const canonicalSum=digest+'  '+zip+'\n';
  if(publicMetadata){require(metaRaw===canonical&&sumRaw===canonicalSum,'PACKAGE_NONCANONICAL_METADATA');}
  else{
    fs.writeFileSync(path.join(folder,meta),canonical);
    fs.writeFileSync(path.join(folder,checksum),canonicalSum);
  }
  return {names:[zip,checksum,meta],digest,buildId,phoneDigest};
}
async function emitArtifact(folder,kind,config,expected){
  const artifact=path.join(process.env.GITHUB_WORKSPACE,'sealed-'+kind+'.bin');
  fs.writeFileSync(artifact,seal(keyFromEnv(kind==='phone'?'KBCS_PHONE_KEY':'KBCS_ARTIFACT_KEY'),context(kind,config),checkedFiles(folder,expected)),{flag:'wx'});
  require(fs.statSync(artifact).size<400*1024*1024,'SEALED_ARTIFACT_TOO_LARGE');
}
function consumeArtifact(sealedFile,kind,config,folder,expected){
  const data=openEnvelope(keyFromEnv(kind==='phone'?'KBCS_PHONE_KEY':'KBCS_ARTIFACT_KEY'),context(kind,config),fs.readFileSync(sealedFile));unpackFiles(data,folder,expected);
}
function readCtrl(ctl,name){return path.join(ctl,name);}
function runPython(src,ctl,env,args,name,timeout){return stage('python',args,{cwd:src,env,timeout,name});}
function runtimeArgs(){return ['kbcs-phone.mjs','kbcs_phone.wasm'];}
function verifyPhone(folder){const [js,wasm]=runtimeArgs().map(n=>fs.readFileSync(path.join(folder,n)));require(js.length>0&&wasm.length>8&&wasm.subarray(0,8).equals(Buffer.from([0,97,115,109,1,0,0,0])),'PHONE_RUNTIME_INVALID');return hash(Buffer.concat([createHash('sha256').update(js).digest(),createHash('sha256').update(wasm).digest()]));}
function buildGuard(src,ctl){require(fs.existsSync(path.join(src,'scripts/package.py'))&&['verify_distribution','verify_archive','check_product_binary'].every(marker=>fs.readFileSync(path.join(src,'scripts/package.py'),'utf8').includes(marker)),'DIST_GUARD_REQUIRED');}
// A dedicated GitHub App installation may read only KBCS-dev. The temporary token
// is revoked before build/test code runs, even if source verification fails.
async function appRequest(endpoint,token,method='GET',body){
  require(/^(?:app\/installations\/[1-9][0-9]*\/access_tokens|installation\/token)$/.test(endpoint),'APP_ENDPOINT');
  const res=await fetch('https://api.github.com/'+endpoint,{method,redirect:'error',signal:AbortSignal.timeout(30000),
    headers:{Authorization:'Bearer '+token,Accept:'application/vnd.github+json','Content-Type':'application/json','User-Agent':'KBCS-read-bootstrap','X-GitHub-Api-Version':'2022-11-28'},
    ...(body?{body:JSON.stringify(body)}:{})});
  require(res.status===(method==='DELETE'?204:201),'INSTALLATION_TOKEN_API_FAILED');
  return method==='DELETE'?{}:res.json();
}
export function createAppJwt(env,now=Math.floor(Date.now()/1000)){
  require(ID.test(env.KBCS_READ_APP_ID??'')&&ID.test(env.KBCS_READ_INSTALLATION_ID??''),'READ_APP_ID_REQUIRED');
  require(env.KBCS_READ_APP_PRIVATE_KEY,'READ_APP_KEY_REQUIRED');
  const key=createPrivateKey(env.KBCS_READ_APP_PRIVATE_KEY);
  require(key.asymmetricKeyType==='rsa'&&key.asymmetricKeyDetails.modulusLength>=2048,'READ_APP_KEY_INVALID');
  const json=x=>Buffer.from(JSON.stringify(x)).toString('base64url');
  const payload=json({alg:'RS256',typ:'JWT'})+'.'+json({iat:now-60,exp:now+540,iss:env.KBCS_READ_APP_ID});
  const signer=createSign('RSA-SHA256');signer.update(payload);signer.end();return payload+'.'+signer.sign(key).toString('base64url');
}
export async function mintReadInstallation(env,request=appRequest,now=Date.now()){
  const jwt=createAppJwt(env,Math.floor(now/1000));
  let token=null;
  try{
    const result=await request('app/installations/'+env.KBCS_READ_INSTALLATION_ID+'/access_tokens',jwt,'POST',{repository_ids:[Number(PRIVATE.id)],permissions:{contents:'read'}});
    // If mint succeeded but returned unexpected scope, still revoke any well-formed returned credential.
    require(typeof result?.token==='string'&&READ_TOKEN.test(result.token),'INSTALLATION_TOKEN_INVALID');
    token=result.token;
    const permissions=result.permissions??{},repos=result.repositories;
    require(permissions.contents==='read'&&Object.entries(permissions).every(([k,v])=>['contents','metadata'].includes(k)&&v==='read'),'INSTALLATION_TOKEN_SCOPE');
    require(Array.isArray(repos)&&repos.length===1&&String(repos[0]?.id)===PRIVATE.id,'INSTALLATION_REPOSITORY_SCOPE');
    const expires=Date.parse(result.expires_at);
    require(expires>now&&expires<=now+3660*1000,'INSTALLATION_TOKEN_EXPIRY');
    return token;
  }catch(e){if(token)await request('installation/token',token,'DELETE');throw e;}
}
export async function withReadInstallation(env,work,request=appRequest,now=Date.now()){
  const token=await mintReadInstallation(env,request,now);let done=false;
  try{const value=await work(token);done=true;return value;}
  finally{
    // Fail closed if revocation cannot be confirmed. No retries of mint; token expires in one hour.
    await request('installation/token',token,'DELETE');
    if(!done)log('read-bootstrap','aborted',0);
  }
}
export function noLongLivedArrivalCredentials(env=process.env){
  for(const key of ['KBCS_DEV_READ_TOKEN','KBCS_READ_APP_ID','KBCS_READ_INSTALLATION_ID','KBCS_READ_APP_PRIVATE_KEY',
    'KBCS_DEV_SOURCE_SHA','KBCS_ANALYSIS_WRITE_TOKEN','BATTLECATS_APK_READ_TOKEN','KBCS_PUBLIC_PUBLISH_TOKEN','KBCS_PHONE_KEY','KBCS_ARTIFACT_KEY','GH_TOKEN','GITHUB_TOKEN'])
    require(!env[key],'ARRIVAL_LONG_LIVED_CREDENTIAL');
}
const arrivalTokenFile=root=>path.join(root,'arrival-read-token');
export function stageArrivalToken(root,token){
  require(typeof token==='string'&&READ_TOKEN.test(token),'INSTALLATION_TOKEN_INVALID');
  fs.writeFileSync(arrivalTokenFile(root),token,{flag:'wx',mode:0o600});
}
export function readArrivalToken(root){
  const f=arrivalTokenFile(root),st=fs.lstatSync(f);
  require(st.isFile()&&!st.isSymbolicLink()&&st.nlink===1&&st.size>=20&&st.size<=4098&&(process.platform==='win32'||(st.mode&0o077)===0),'UNSAFE_ARRIVAL_TOKEN_FILE');
  const token=fs.readFileSync(f,'utf8');require(READ_TOKEN.test(token),'INSTALLATION_TOKEN_INVALID');return token;
}
export async function revokeArrival(root,request=appRequest,required=false){
  if(!fs.existsSync(root)){require(!required,'MISSING_ARRIVAL_REVOKE_RECORD');return;}
  try{await request('installation/token',readArrivalToken(root),'DELETE');}
  finally{fs.rmSync(root,{recursive:true,force:true});}
}
async function bootstrapArrival(config,root,event){
  require(!fs.existsSync(root),'SOURCE_RESTORE_COLLISION');
  nativeRequest(event,process.env,config);mkdir(root);
  let token=null;
  try{
    token=await mintReadInstallation(process.env);
    // Stage immediately, so a timed-out/interrupted bootstrap still permits the always-revoke step.
    stageArrivalToken(root,token);
    await verifyRepositories(process.env,config,getJson,token);
    checkoutPrivate(root,config,'analysis','analyze','clone-private',token);
    fs.writeFileSync(path.join(root,'pin'),config.privateSha,{flag:'wx',mode:0o600});
    // Only the minimal temporary read token persists locally. The App RSA-key-bearing process exits now.
  }catch(e){
    try{if(token)await appRequest('installation/token',token,'DELETE');}
    finally{fs.rmSync(root,{recursive:true,force:true});}
    throw e;
  }
}
function sourceRoot(env=process.env){
  require(ID.test(env.GITHUB_RUN_ID??'')&&ID.test(env.GITHUB_RUN_ATTEMPT??'')&&env.RUNNER_TEMP,'UNTRUSTED_RUNNER');
  return path.join(env.RUNNER_TEMP,'kbcs-split-'+env.GITHUB_RUN_ID+'-'+env.GITHUB_RUN_ATTEMPT);
}
function noPrivateCredentials(env=process.env){
  for(const key of ['KBCS_DEV_READ_TOKEN','KBCS_ANALYSIS_WRITE_TOKEN','BATTLECATS_APK_READ_TOKEN','KBCS_PUBLIC_PUBLISH_TOKEN',
    'KBCS_READ_APP_ID','KBCS_READ_INSTALLATION_ID','KBCS_READ_APP_PRIVATE_KEY','KBCS_PHONE_KEY','KBCS_ARTIFACT_KEY','KBCS_DEV_SOURCE_SHA','KBCS_PUBLIC_READ_TOKEN','GH_TOKEN','GITHUB_TOKEN'])
    require(!env[key],'PRIVATE_CREDENTIAL_IN_CODE_STEP');
}
export function assertNoPrivateCredentials(env){noPrivateCredentials(env);}
async function bootstrapSource(config,root,kind,emitVersion=false){
  require(!fs.existsSync(root),'SOURCE_RESTORE_COLLISION');
  mkdir(root);
  try{
    const version=await withReadInstallation(process.env,async token=>{
      await verifyRepositories(process.env,config,getJson,token);
      const {src}=checkoutPrivate(root,config,kind,'analyze','clone-private',token);
      // Git authentication is passed solely in the trusted git child environment.
      // No private scripts, dependencies or compilers are invoked here.
      if(kind==='build'){
        const version=versionAt(src);
        require(!process.env.KBCS_REQUESTED_VERSION||process.env.KBCS_REQUESTED_VERSION===version,'REQUESTED_VERSION_MISMATCH');
        return version;
      }
      return null;
    });
    // Only this record authorizes the subsequent credential-free code step.
    // Installation token was revoked and the bootstrap process will now terminate.
    fs.writeFileSync(path.join(root,'pin'),config.privateSha,{flag:'wx',mode:0o600});
    if(emitVersion){output('version',version);output('build_id',revisionId(config.privateSha));}
  }catch(e){fs.rmSync(root,{recursive:true,force:true});throw e;}
}
function resumeSource(root,config){
  const src=path.join(root,'source'),ctl=path.join(root,'control'),env=childEnv(process.env,{},ctl);
  require(fs.readFileSync(path.join(root,'pin'),'ascii')===config.privateSha,'SOURCE_RESTORE_MISMATCH');
  require(stage('git',['rev-parse','HEAD'],{cwd:src,env,name:'source-head',read:true})===config.privateSha,'PRIVATE_CHECKOUT_MISMATCH');
  return {src,ctl,env};
}
async function buildMode(action,config,root){
  noPrivateCredentials();
  const {src,ctl,env}=resumeSource(root,config),version=versionAt(src);
  require(!process.env.KBCS_REQUESTED_VERSION||process.env.KBCS_REQUESTED_VERSION===version,'REQUESTED_VERSION_MISMATCH');
  const run=(cmd,args,name,extra={})=>stage(cmd,args,{cwd:src,env:{...env,...extra},name});
  if(action==='prepare'){
    buildGuard(src,ctl);
    run('node',['--test',...fs.readdirSync(path.join(src,'ui/tests')).filter(n=>n.endsWith('.test.mjs')).map(n=>'ui/tests/'+n)],'ui-tests');
    run('python',['-m','unittest','discover','-s','scripts/tests'],'tool-tests');
    return;
  }
  if(action==='phone'){
    run('rustup',['toolchain','install','1.98.1','--profile','minimal','--target','wasm32-unknown-emscripten','--no-self-update'],'phone-rust');
    const sdk=path.join(process.env.GITHUB_WORKSPACE,'emsdk');
    const out=path.join(root,'phone');
    // Emscripten環境の起動コマンドは固定、private source引数は位置引数だけ。
    run('bash',['-c','set -euo pipefail; "$1/emsdk" install 5.0.3; "$1/emsdk" activate 5.0.3; source "$1/emsdk_env.sh"; python "$2/scripts/build-phone-runtime.py" --output "$3"','kbcs',sdk,src,out],'phone-build',{RUSTUP_TOOLCHAIN:'1.98.1'});
    verifyPhone(out);run('node',['--input-type=module','-e',"import {pathToFileURL} from 'node:url'; const m=await import(pathToFileURL(process.argv[1]).href); const r=await m.default(); for(const name of ['input','output','length','call']) if(typeof r['_kbcs_phone_'+name]!=='function') process.exit(1);",path.join(out,'kbcs-phone.mjs')],'phone-exports');return;
  }
  require(action==='platform','UNKNOWN_BUILD_ACTION');
  const platform=process.env.KBCS_PLATFORM,target=TARGETS[platform];
  require(target&&process.env.KBCS_TARGET===target,'TARGET_MISMATCH');
  require(version===process.env.KBCS_VERSION,'VERSION_CHANGED');
  buildGuard(src,ctl);
  const runtime=path.join(root,'phone');
  const phoneDigest=verifyPhone(runtime);
  const buildEnv={RUSTUP_TOOLCHAIN:'1.98.1',MACOSX_DEPLOYMENT_TARGET:'14.0',KBCS_PHONE_WASM_DIR:runtime};
  run('rustup',['toolchain','install','1.98.1','--profile','minimal','--component','clippy','--target',target,'--no-self-update'],'native-rust');
  if(platform==='windows-x64'){
    run('pwsh',['-NoProfile','-NonInteractive','-File','scripts/setup-windows-ci.ps1','-Destination',path.join(root,'llvm')],'windows-llvm');
    const bin=path.join(root,'llvm','llvm-mingw-20260922-ucrt-x86_64','bin');
    require(fs.existsSync(path.join(bin,'clang++.exe')),'WINDOWS_COMPILER_MISSING');
    Object.assign(buildEnv,{KBCS_LLVM_BIN:bin,CC:'clang',CXX:'clang++',AR:'llvm-ar',PATH:bin+path.delimiter+(env.PATH??env.Path??'')});
  }
  run('python',['scripts/build-phone-runtime.py','--output',runtime,'--verify',phoneDigest],'phone-verify');
  run('cargo',['clippy','--workspace','--all-targets','--release','--locked','--target',target,'--','-D','warnings'],'native-clippy',buildEnv);
  run('cargo',['test','--workspace','--release','--locked','--target',target],'native-tests',buildEnv);
  run('cargo',['build','--workspace','--release','--locked','--target',target],'native-build',buildEnv);
  const dist=path.join(root,'dist');
  run('python',['scripts/package.py','--target',target,'--output',dist],'package',buildEnv);
  verifyPackage(dist,version,platform,config.privateSha,{phoneDigest});
}
async function ghApi(endpoint,method='GET',body,kind='json'){
  const token=process.env.KBCS_PUBLIC_PUBLISH_TOKEN;require(token,'PUBLIC_PUBLISH_TOKEN_REQUIRED');
  require(/^(?:repos\/sinsuirakv0\/KBCS\/|https:\/\/uploads\.github\.com\/repos\/sinsuirakv0\/KBCS\/releases\/\d+\/assets\?name=)/.test(endpoint),'PUBLISH_DESTINATION');
  const url=endpoint.startsWith('https:')?endpoint:'https://api.github.com/'+endpoint;
  const response=await fetch(url,{method,redirect:'error',signal:AbortSignal.timeout(kind==='binary'?300000:30000),headers:{Authorization:'Bearer '+token,'User-Agent':'KBCS-distribution','Accept':'application/vnd.github+json','Content-Type':kind==='binary'?'application/octet-stream':'application/json','X-GitHub-Api-Version':'2022-11-28'},...(body?{body:kind==='binary'?body:JSON.stringify(body)}:{})});
  if(response.status===404&&method==='GET')return null;
  require(response.ok,'PUBLISH_HTTP_FAILURE');return response.status===204?{}:response.json();
}
function versionCompare(a,b){const aa=a.split('.').map(BigInt),bb=b.split('.').map(BigInt);for(let i=0;i<3;i++){if(aa[i]>bb[i])return 1;if(aa[i]<bb[i])return -1;}return 0;}
export function verifySealedDistribution(config,root,version,workspace=process.env.GITHUB_WORKSPACE,audit=null){
  require(V.test(version??''),'VERSION_INVALID');
  const all=[];let commonPhone=null;
  for(const platform of Object.keys(TARGETS)){
    const folder=path.join(root,platform),names=packageNames(version,platform);
    consumeArtifact(path.join(workspace,'incoming-'+platform,'sealed-'+platform+'.bin'),platform,config,folder,names);
    const verified=verifyPackage(folder,version,platform,config.privateSha,{publicMetadata:true});
    require(commonPhone===null||verified.phoneDigest===commonPhone,'PHONE_RUNTIME_MISMATCH');commonPhone=verified.phoneDigest;
    const ctl=path.join(root,'zip-audit');mkdir(ctl);
    if(audit) audit(path.join(folder,names[0]),platform,version);
    else stage('python',[path.join(workspace,'.github/scripts/audit-zip.py'),path.join(folder,names[0]),platform,version],{cwd:root,env:childEnv(process.env,{KBCS_AUDIT_PRIVATE_PIN:config.privateSha},ctl),name:'public-zip-audit',timeout:60000});
    for(const name of [names[2],names[1],names[0]])all.push({name,file:path.join(folder,name)});
  }
  return {all,commonPhone};
}
export function requireVerifyOnly(env,event){
  require(env.KBCS_PUBLISH==='false'&&[undefined,false,'false'].includes(event.inputs?.publish),'VERIFY_ONLY_NOT_REQUESTED');
  for(const key of ['KBCS_PUBLIC_PUBLISH_TOKEN','KBCS_DEV_READ_TOKEN','KBCS_READ_APP_ID','KBCS_READ_INSTALLATION_ID',
    'KBCS_READ_APP_PRIVATE_KEY','KBCS_ANALYSIS_WRITE_TOKEN','BATTLECATS_APK_READ_TOKEN','KBCS_PHONE_KEY','GH_TOKEN','GITHUB_TOKEN'])
    require(!env[key],'VERIFY_ONLY_WRITE_OR_PRIVATE_CREDENTIAL');
}
async function verifyOnly(config,root,event){
  requireVerifyOnly(process.env,event);
  // No source checkout or release API. The independent reader verifies/opens only the three
  // sealed product outputs, then destroys plaintext in the enclosing finally block.
  await verifyRepositories(process.env,{});
  verifySealedDistribution(config,root,process.env.KBCS_VERSION);
  log('verify-only','ok',0);
}
async function publish(config,root){
  require(process.env.KBCS_PUBLISH==='true'&&V.test(process.env.KBCS_VERSION??''),'PUBLISH_NOT_REQUESTED');
  const version=process.env.KBCS_VERSION,tag='kbcs-v'+version;
  const {all}=verifySealedDistribution(config,root,version);
  const prefix='repos/'+PUBLIC.name+'/',release=await ghApi(prefix+'releases/tags/'+tag);
  // Non-draft public releases are immutable by policy, even if repo setting is not enabled.
  if(release&&!release.draft){
    require(release.tag_name===tag&&release.assets.length===all.length&&all.every(a=>release.assets.some(b=>b.name===a.name&&b.size===fs.statSync(a.file).size&&b.digest==='sha256:'+fileHash(a.file))),'EXISTING_RELEASE_MISMATCH');
    log('publish','already-complete',0);return;
  }
  const existing=[];for(let page=1;page<=20;page++){const rows=await ghApi(prefix+'releases?per_page=100&page='+page);require(Array.isArray(rows),'RELEASE_LIST_INVALID');existing.push(...rows);if(rows.length<100)break;require(page<20,'RELEASE_HISTORY_LIMIT');}
  const same=existing.find(r=>r.tag_name===tag);
  require(!existing.some(r=>!r.draft&&/^kbcs-v/.test(r.tag_name)&&V.test(r.tag_name.slice(6))&&versionCompare(r.tag_name.slice(6),version)>=0),'RELEASE_VERSION_NOT_NEW');
  // Tag is created on the PUBLIC commit, never on the private source SHA.
  let ref=await ghApi(prefix+'git/ref/tags/'+tag);
  if(!ref){await ghApi(prefix+'git/refs','POST',{ref:'refs/tags/'+tag,sha:process.env.GITHUB_SHA});
    for(let i=0;i<7&&!ref;i++){await new Promise(r=>setTimeout(r,i?1000*2**(i-1):0));ref=await ghApi(prefix+'git/ref/tags/'+tag);}}
  require(ref?.object?.type==='commit'&&ref.object.sha===process.env.GITHUB_SHA,'PUBLIC_RELEASE_TAG_MISMATCH');
  const buildId=revisionId(config.privateSha);
  const note='KBCS '+version+'\n\nWindows x64 / macOS Apple Silicon / macOS Intel。ZIPとSHA-256を確認してください。\n\n[インストール手順](https://github.com/'+PUBLIC.name+'#インストール手順)\n\nBuild ID: '+buildId;
  let draft=same||release;
  if(!draft)draft=await ghApi(prefix+'releases','POST',{tag_name:tag,target_commitish:process.env.GITHUB_SHA,draft:true,prerelease:true,name:'KBCS '+version,body:note});
  require(draft.draft===true&&draft.tag_name===tag&&draft.body===note&&Number.isSafeInteger(draft.id),'DRAFT_IDENTITY_MISMATCH');
  const endpoint=prefix+'releases/'+draft.id;
  for(const a of all){
    const current=await ghApi(endpoint),found=current.assets.find(b=>b.name===a.name),size=fs.statSync(a.file).size,digest='sha256:'+fileHash(a.file);
    require(current.draft===true&&current.tag_name===tag,'DRAFT_CHANGED');
    if(found){if(found.state==='starter'&&found.size===0){await ghApi(prefix+'releases/assets/'+found.id,'DELETE');}else{require(found.size===size&&found.digest===digest,'DRAFT_ASSET_MISMATCH');continue;}}
    await ghApi('https://uploads.github.com/repos/'+PUBLIC.name+'/releases/'+draft.id+'/assets?name='+encodeURIComponent(a.name),'POST',fs.readFileSync(a.file),'binary');
  }
  const final=await ghApi(endpoint);require(final.draft===true&&final.assets.length===all.length&&all.every(a=>final.assets.some(b=>b.name===a.name&&b.size===fs.statSync(a.file).size&&b.digest==='sha256:'+fileHash(a.file))),'DRAFT_VERIFY_FAILED');
  await ghApi(endpoint,'PATCH',{draft:false,prerelease:true,make_latest:'false'});
  const after=await ghApi(endpoint);require(after.draft===false&&after.assets.length===all.length&&all.every(a=>after.assets.some(b=>b.name===a.name&&b.digest==='sha256:'+fileHash(a.file))),'PUBLISHED_VERIFY_FAILED');
  log('publish','ok',0);
}

const CHECKPOINT=/^native-analysis-\d+\.\d+\.\d+-[A-Za-z0-9_-]+-[a-f0-9]{16}$/;
const EXPECTED=/^\d{1,3}\.\d{1,2}\.\d{1,2}$/;
const SOURCE_MANIFEST=/^research\/inputs\/[A-Za-z0-9_-]+\.json$/;
const DIGEST=/^[a-f0-9]{64}$/;
export function nativeRequest(event,env,config){
  const dispatch=env.GITHUB_EVENT_NAME==='repository_dispatch',values=dispatch?event.client_payload??{}:event.inputs??{};
  require(values&&typeof values==='object'&&!Array.isArray(values),'NATIVE_INPUT_INVALID');
  const fields=['source_manifest','assets_commit','expected_version','checkpoint','stage','check_only','publish_reference','revision_label','migration_branch','expected_window','migration_base','force_manual'];
  require(Object.keys(values).every(k=>fields.includes(k)),'NATIVE_INPUT_UNKNOWN_FIELD');
  const str=k=>{const v=values[k]??'';require(typeof v==='string','NATIVE_INPUT_INVALID');return v;};
  const bool=(k,def=false)=>{const v=values[k]??def;require([true,false,'true','false'].includes(v),'NATIVE_INPUT_INVALID');return v===true||v==='true'};
  const forceManual=bool('force_manual');require(!forceManual||(config.owner&&!dispatch&&!config.assets),'NATIVE_MANUAL_OWNER_ONLY');
  const auto=dispatch||config.assets;
  // Old assets notifications sent using an owner PAT can look like manual
  // dispatches. A version/commit hint from the owner must be deliberate.
  if(!auto&&config.owner&&(str('assets_commit')||str('expected_version')))
    require(forceManual,'NATIVE_MANUAL_HINT_REQUIRES_FORCE');
  const result={automatic:auto,check_only:bool('check_only'),stage:auto?'analyze':str('stage')||'all',publish_reference:auto?false:bool('publish_reference',true),
    source_manifest:str('source_manifest'),assets_commit:str('assets_commit'),expected_version:str('expected_version'),checkpoint:str('checkpoint'),
    revision_label:str('revision_label')||'ci-v1',migration_branch:str('migration_branch'),expected_window:str('expected_window'),migration_base:str('migration_base')};
  if(auto){
    require(!result.source_manifest&&!result.checkpoint&&!result.migration_branch&&!result.expected_window&&!result.migration_base&&
      (!str('stage')||['all','analyze'].includes(str('stage')))&&(!dispatch||!bool('publish_reference',false))&&
      (!str('revision_label')||str('revision_label')==='ci-v1')&&
      Boolean(result.assets_commit)!==Boolean(result.expected_version),'NATIVE_AUTO_HINT_ONLY');
  }
  require(['all','analyze','references','backfill','match','stage-reference'].includes(result.stage)&&/^[A-Za-z0-9_-]{1,40}$/.test(result.revision_label),'NATIVE_INPUT_INVALID');
  for(const [k,re] of Object.entries({source_manifest:SOURCE_MANIFEST,assets_commit:SHA,expected_version:EXPECTED,checkpoint:CHECKPOINT,migration_branch:/^codex\/native-(?:migration|rebuild)-[a-f0-9]{16}$/,expected_window:DIGEST,migration_base:/^pinned$/})){
    require(!result[k]||re.test(result[k]),'NATIVE_INPUT_INVALID');
  }
  require([result.source_manifest,result.assets_commit,result.expected_version,result.checkpoint].filter(Boolean).length<=1,'NATIVE_SOURCE_CONFLICT');
  require(!['references','backfill','match','stage-reference'].includes(result.stage)||result.checkpoint,'NATIVE_CHECKPOINT_REQUIRED');
  require(!result.checkpoint||result.stage!=='analyze','NATIVE_CHECKPOINT_STAGE');
  if(result.stage==='stage-reference')
    require(config.owner&&!result.automatic&&!result.check_only&&/^codex\/native-rebuild-[a-f0-9]{16}$/.test(result.migration_branch)&&result.expected_window,'NATIVE_MIGRATION_INVALID');
  if(result.migration_branch||result.expected_window||result.migration_base){
    require(['references','stage-reference'].includes(result.stage)&&result.publish_reference&&result.checkpoint&&SHA.test(config.privateSha)&&
      (!result.migration_base||result.migration_base==='pinned')&&result.migration_branch&&result.expected_window,'NATIVE_MIGRATION_INVALID');
    // Only the private worker receives the actual source pin. The public
    // workflow dispatch can use a sentinel rather than reveal the SHA.
    result.migration_base=config.privateSha;
  }
  return result;
}
const analysisStates=/^(disabled|untrusted-sender|legacy-notification|receiver-superseded|superseded|proof-pending|deferred|ready|verified|already-published|outside-window|not-ready|not-yet|history-limit|history-unsettled|attempts-exhausted|duplicate|complete|pending|version-pending|assets-pending)$/;
async function analysisMode(action,config,root,event,readToken=null){
  const request=nativeRequest(event,process.env,config);
  if(action==='analysis-arrival'&&!request.automatic&&!request.check_only){output('state','manual');return;}
  if(action==='analysis-arrival'&&request.automatic&&!request.check_only&&!['verify','checkpoint'].includes(process.env.KBCS_AUTO_MODE??'')){output('state','disabled');return;}
  if(action==='analysis-run')require(process.env.ARRIVAL_STATE==='manual'||process.env.ARRIVAL_STATE==='ready','NATIVE_NO_VERIFIED_ARRIVAL');
  const read=action==='analysis-arrival'||request.check_only;
  const privateToken=read?readToken:process.env.KBCS_ANALYSIS_WRITE_TOKEN;
  const {src,ctl,env}=action==='analysis-arrival'?resumeSource(root,config):checkoutPrivate(root,config,'analysis',request.stage,'clone-private',privateToken);
  require(privateToken&&privateToken!==process.env.KBCS_PUBLIC_READ_TOKEN,'PRIVATE_ANALYSIS_TOKEN_REQUIRED');
  const workerEnv={...env,PYTHONPATH:path.join(src,'research'),GH_TOKEN:privateToken,
    KBCS_PRIVATE_SOURCE_SHA:config.privateSha,KBCS_SPLIT_ROLE:read?'analysis-read':'analysis-write',
    KBCS_PUBLIC_READ_TOKEN:process.env.KBCS_PUBLIC_READ_TOKEN||'',
    KBCS_NATIVE_REQUEST_JSON:JSON.stringify(request),
    AUTO_MODE:request.check_only?'verify':process.env.KBCS_AUTO_MODE||'',
    ASSETS_ACTOR_ID:process.env.KBCS_ASSETS_ACTOR_ID||'',ASSETS_COMMIT:request.assets_commit,EXPECTED_VERSION:request.expected_version};
  if(action==='analysis-arrival'&&!request.automatic){
    stage('python',['scripts/split-native-worker.py'],{cwd:src,env:workerEnv,name:'native-manual-check',timeout:180000});
    const result=parsePrivateOutput(readCtrl(ctl,'GITHUB_OUTPUT'),{state:/^verified$/});require(result.state==='verified','NATIVE_CHECK_FAILED');output('state',result.state);return;
  }
  if(action==='analysis-arrival'){
    stage('python',['-m','indexer.arrival'],{cwd:src,env:workerEnv,name:'native-arrival',timeout:180000});
    const result=parsePrivateOutput(readCtrl(ctl,'GITHUB_OUTPUT'),{state:/^[a-z][a-z0-9-]{0,40}$/,assets_commit:SHA,manifest_sha:DIGEST,checkpoint_key:DIGEST});
    // 状態は既知の小さい値だけを公開; unknownは止める。
    require(analysisStates.test(result.state??''),'NATIVE_ARRIVAL_STATE_UNKNOWN');
    output('state',result.state);if(result.state==='ready'){
      require(result.assets_commit&&result.manifest_sha&&result.checkpoint_key,'NATIVE_ARRIVAL_PROOF_MISSING');
      for(const [k,v]of Object.entries(result))if(k!=='state')output(k,v);
    }
    return;
  }
  require(action==='analysis-run','INVALID_ANALYSIS_ACTION');
  if(request.automatic){
    require(process.env.ARRIVAL_STATE==='ready'&&SHA.test(process.env.ARRIVAL_ASSETS_COMMIT??'')&&DIGEST.test(process.env.ARRIVAL_MANIFEST_SHA??'')&&DIGEST.test(process.env.ARRIVAL_CHECKPOINT_KEY??''),'NATIVE_ARRIVAL_PROOF_MISSING');
    Object.assign(workerEnv,{ASSETS_COMMIT:process.env.ARRIVAL_ASSETS_COMMIT,RESOLVED_COMMIT:process.env.ARRIVAL_ASSETS_COMMIT,
      MANIFEST_SHA:process.env.ARRIVAL_MANIFEST_SHA,CHECKPOINT_KEY:process.env.ARRIVAL_CHECKPOINT_KEY});
  }
  if(!read&&request.stage!=='stage-reference'){
    require(process.env.BATTLECATS_APK_READ_TOKEN&&process.env.BATTLECATS_APK_READ_TOKEN!==privateToken,'ANALYSIS_SOURCE_TOKEN_REQUIRED');
    workerEnv.BATTLECATS_APK_READ_TOKEN=process.env.BATTLECATS_APK_READ_TOKEN;
  }
  stage('python',['scripts/split-native-worker.py'],{cwd:src,env:workerEnv,name:'native-private-stage',timeout:330*60*1000});
  const result=parsePrivateOutput(readCtrl(ctl,'GITHUB_OUTPUT'),{state:/^(verified|superseded|already-complete|checkpoint|backfill|complete|materialized|staged)$/});
  require(result.state,'NATIVE_PRIVATE_STATE_MISSING');
  require((request.stage==='stage-reference')===(result.state==='materialized'),'NATIVE_PRIVATE_STATE_MISMATCH');
  require(result.state!=='staged'||(request.stage==='references'&&request.migration_base),'NATIVE_PRIVATE_STATE_MISMATCH');
  output('state',result.state);
}


// Distribution root is deliberately exact. Text notices are fixed to the reviewed bytes.
// This is an accidental-exposure guard, not protection from a malicious maintainer.
export const PUBLIC_TREE_FILES=Object.freeze([
  ".github/scripts/audit-zip.py",
  ".github/scripts/secure-ci.mjs",
  ".github/scripts/secure-ci.test.mjs",
  ".github/scripts/test_workflow_boundary.py",
  ".github/workflows/build-platform.yml",
  ".github/workflows/build.yml",
  ".github/workflows/native-analysis.yml",
  "README.md",
  "licenses/html2canvas.LICENSE",
  "licenses/noto-fonts-NOTICE.txt",
  "licenses/roboto-fonts-NOTICE.txt",
  "readme-assets/kbcs-hero.svg",
  "readme-assets/kbcs-index.svg",
  "samples/meeting-notes.md",
  "samples/project-plan.txt.md",
  "samples/reference.json.md",
  "samples/report.csv.md",
  "samples/workspace-notes.md"
,
  ".github/scripts/public-analysis-auth.mjs",
  ".github/scripts/public-analysis-auth.test.mjs",
  ".github/scripts/public-analysis.mjs",
  "tools/native-analysis/checkpoint_run.py",
  "tools/native-analysis/ghidra/ExportCache.java",
  "tools/native-analysis/ghidra/ExportStructure.java",
  "tools/native-analysis/ghidra/runtime.json",
  "tools/native-analysis/indexer/apk.py",
  "tools/native-analysis/indexer/arrival.py",
  "tools/native-analysis/indexer/checkpoint_origin.py",
  "tools/native-analysis/indexer/ci.py",
  "tools/native-analysis/indexer/ci_structure.py",
  "tools/native-analysis/indexer/complete.py",
  "tools/native-analysis/indexer/memory.py",
  "tools/native-analysis/indexer/network.py",
  "tools/native-analysis/indexer/run.py",
  "tools/native-analysis/indexer/split_guard.py",
  "tools/native-analysis/indexer/store.py",
  "tools/native-analysis/indexer/upstream.py",
  "tools/native-analysis/manifest.json",
  "tools/native-analysis/matcher/structure.py",
  "tools/native-analysis/tests/test_checkpoint.py",
  "tools/native-analysis/phase_state.py",
  "tools/native-analysis/verify_checkpoint.py"
]);
const PUBLIC_DOCUMENT_DIGESTS=Object.freeze({
  "README.md": "3e27ac28790259e68cc248d82ea0cff8551b1e2728b89c69978259e5b1275dd9",
  "licenses/html2canvas.LICENSE": "86200ce4e92d9a22c41c8647a55f7a5fddff304ff89b4d36ecc699ed8c123d2c",
  "licenses/noto-fonts-NOTICE.txt": "6a73f9541c2de74158c0e7cf6b0a58ef774f5a780bf191f2d7ec9cc53efe2bf2",
  "licenses/roboto-fonts-NOTICE.txt": "cfc7749b96f63bd31c3c42b5c471bf756814053e847c10f3eb003417bc523d30",
  "readme-assets/kbcs-hero.svg": "59ddb5c09076395ae0391419ab3a02834d2fe7251ef2eb3f5388ee3c6e0eacf3",
  "readme-assets/kbcs-index.svg": "3a5034973e54105c1a4de2942abe10124f63f7f54f083627f90446a7889b6502",
  "samples/meeting-notes.md": "c5bdd2796b5d18a17088ba8a6a08a2c97af679c8001e13eebeb6b41b602fdf5e",
  "samples/project-plan.txt.md": "e127c8b1bfb0e853b14d2f51616087b8b2cbedff7e0ca0650dbda105a4ef4a52",
  "samples/reference.json.md": "aa9623f30059783c704211ef595cd808a9d6fc0b5c253aabf01d22fe3d86f5be",
  "samples/report.csv.md": "90c488dc2bd1e37e594aa34b6a4e7ba78304127e5c32d301db881ebee240abc2",
  "samples/workspace-notes.md": "ec71a69c0d7d91973a30f269cb388ad665c4ff00506694fd5d3d00a2800c73f9"
});
const PUBLIC_ANALYZER_DIGESTS=Object.freeze({
  ".github/scripts/public-analysis-auth.mjs": "56437a58b8cdb2f253305b07545bb9c06b3246fcb36bdebfbf8099fdd0cae298",
  ".github/scripts/public-analysis-auth.test.mjs": "0e8f47dc5281a6642474a1d8e3b2365292e1c575cd1c348578cf2ba28f0c18d3",
  ".github/scripts/public-analysis.mjs": "d0e085d568226db2efda255bee78fbb95956170d33ffd291cccdb5b262674c3c",
  "tools/native-analysis/checkpoint_run.py": "76d8264163400ef59dced25ea43e08f70431b36bf216ba951d2a50c6d2d13dfd",
  "tools/native-analysis/ghidra/ExportCache.java": "ab0c4df275b7318ae3f9ebc2b0d5a74e7ec2da359834e56f3b80fd8526cdfdfb",
  "tools/native-analysis/ghidra/ExportStructure.java": "000c93520d771d366d32b461b601a611df65a58b828ad0848f100d71dabb150b",
  "tools/native-analysis/ghidra/runtime.json": "54b7efe342f29411394b5056683e5eddc8376dbb31f368dd16f533baacea2989",
  "tools/native-analysis/indexer/apk.py": "05d0902c7aed36f751707a4cfda1c41571c36376ee721adcfe17227507f1e4b5",
  "tools/native-analysis/indexer/arrival.py": "9073dfd43dc58cbd41efd1bbd6a4fa8dde85b5235131b6ad93725901c544d24b",
  "tools/native-analysis/indexer/checkpoint_origin.py": "acbd826cb9b0597f29037d8b0570382c9d36b0ecd7b5b7fd2896da97bcc1b296",
  "tools/native-analysis/indexer/ci.py": "7c46306ae6fe3696038a748ec12d773b1d3a222c8edd2141ff879e0a0b13be86",
  "tools/native-analysis/indexer/ci_structure.py": "d1a1cf6599447f4041753621465097c414855443e2cb519e69c9448f90083c06",
  "tools/native-analysis/indexer/complete.py": "2d769c5412f95ba24abe6727ee64bae5453f7f00523d72df6eeb49bdb1969062",
  "tools/native-analysis/indexer/memory.py": "82b88f3b250357ef8d867a82afd8cfa6508cb66be62c953c067b68349ecfc8ca",
  "tools/native-analysis/indexer/network.py": "45db024a298e4a8c2e226503410b0df116913734bd8a86379ebb344615c38259",
  "tools/native-analysis/indexer/run.py": "739b82b0d52a813cee69b874ad72a5978d8f5bc44696e3099f18393c5f375ca4",
  "tools/native-analysis/indexer/split_guard.py": "5a0fe5d91f436de8209ff6257efec36d671bef7fc027a24492516dcc7555aa9f",
  "tools/native-analysis/indexer/store.py": "49f06f4dfc0829677f8e16acb7f79442d1d1e6a80a7ae01e97d4caf7b923fd67",
  "tools/native-analysis/indexer/upstream.py": "2de4aba9abc032a102b522158b2771a1aaf93c5c30a79ca145ec28a0d2566f40",
  "tools/native-analysis/manifest.json": "25f2910bb2cf87c74f90fbcbfb9588212c08f5541865a05180d2d41bd7c2c984",
  "tools/native-analysis/matcher/structure.py": "b94cf3c0c1061e5f204b52f6113336a0a990e49e2eee832b442b3e00eeb31d6d",
  "tools/native-analysis/phase_state.py": "847d0ac6785f848a1801d583d19c84bb7a944e93b1101b5c943768a5a88206e1",
  "tools/native-analysis/tests/test_checkpoint.py": "8b678781ae8e38e716b1861f596f2cefa45654300cd56b73499739b0af294c05",
  "tools/native-analysis/verify_checkpoint.py": "8ef71637a56ef109f72a9661ee22ae7c214df27fd3c29c343bdfba7f7aa14454"
});
export function validPublicTree(names){
  return Array.isArray(names)&&names.length===PUBLIC_TREE_FILES.length&&
    new Set(names).size===names.length&&names.every(n=>PUBLIC_TREE_FILES.includes(n));
}
export function parsePublicTree(raw){
  require(typeof raw==='string'&&raw.endsWith('\0'),'PUBLIC_TREE_INVALID');
  const records=raw.slice(0,-1).split('\0'),names=[];
  for(const r of records){
    const item=/^100644 blob [a-f0-9]{40}\t([^\r\n\t\0]+)$/.exec(r);
    require(item,'PUBLIC_TREE_FILE_MODE');names.push(item[1]);
  }
  require(validPublicTree(names),'PUBLIC_TREE_CONTAINS_NON_DISTRIBUTION_SOURCE');return names;
}
const PUBLIC_SECRET_PATTERN=/(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{40,}|-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----)/;
export function verifyPublicContents(files,privateSha,env={}){
  require(files&&validPublicTree(Object.keys(files))&&(privateSha===null||SHA.test(privateSha??'')),'PUBLIC_CONTENT_INPUT');
  const pins=privateSha===null?[]:[privateSha,privateSha.toUpperCase()],needles=[
    ...pins.map(v=>Buffer.from(v)),...pins.map(v=>Buffer.from(v,'utf16le')),...(privateSha===null?[]:[Buffer.from(privateSha,'hex')])];
  for(const n of ['KBCS_READ_APP_PRIVATE_KEY','KBCS_ANALYSIS_WRITE_TOKEN','BATTLECATS_APK_READ_TOKEN',
    'KBCS_PHONE_KEY','KBCS_ARTIFACT_KEY','KBCS_PUBLIC_READ_TOKEN','KBCS_PUBLIC_PUBLISH_TOKEN',
    'KBCS_PUBLIC_DEV_WRITE_PEM','KBCS_PUBLIC_APK_READ_PEM','KBCS_PRIVATE_RELEASE_TARGET_SHA']){
    const v=env[n];if(typeof v==='string'&&v.length>=20)needles.push(Buffer.from(v));
  }
  for(const [file,bytes] of Object.entries(files)){
    require(Buffer.isBuffer(bytes)&&bytes.length>0&&bytes.length<1024*1024,'PUBLIC_CONTENT_INVALID');
    require(!needles.some(n=>bytes.includes(n))&&!PUBLIC_SECRET_PATTERN.test(bytes.toString('utf8')),'PUBLIC_CONTENT_CREDENTIAL_OR_PRIVATE_PIN');
    if(Object.hasOwn(PUBLIC_ANALYZER_DIGESTS,file))
      require(hash(bytes)===PUBLIC_ANALYZER_DIGESTS[file],'PUBLIC_ANALYZER_CHANGED');
    if(Object.hasOwn(PUBLIC_DOCUMENT_DIGESTS,file))
      require(hash(bytes)===PUBLIC_DOCUMENT_DIGESTS[file],'PUBLIC_DOCUMENT_CHANGED');
  }
}
export function verifyPublicTree(root,config){
  const ctl=path.join(root,'public-control');mkdir(ctl);
  const env=childEnv(process.env,{},ctl),cwd=process.env.GITHUB_WORKSPACE;
  const list=parsePublicTree(stage('git',['ls-tree','-r','-z','HEAD'],
    {cwd,env,name:'public-tree-allowlist',read:'raw',timeout:30000}));
  const head=stage('git',['rev-parse','HEAD'],{cwd,env,name:'public-head',read:true});
  require(head===process.env.GITHUB_SHA,'PUBLIC_HEAD_CHANGED');
  stage('git',['diff','--no-ext-diff','--quiet','--ignore-cr-at-eol','HEAD','--'],
    {cwd,env,name:'public-code-integrity',timeout:30000});
  // Read committed blobs rather than Windows CRLF-converted worktree copies.
  const blobs=Object.fromEntries(list.map(name=>[name,Buffer.from(stage('git',['cat-file','blob','HEAD:'+name],
    {cwd,env,name:'public-blob-check',read:'raw',timeout:30000}),'utf8')]));
  verifyPublicContents(blobs,config.privateSha,process.env);
}

async function main(){
  const action=process.argv[2],mode=action?.startsWith('analysis-')?'analysis':'build';
  if(action==='cleanup'||action==='analysis-cleanup'){fs.rmSync(sourceRoot(),{recursive:true,force:true});return;}
  if(action==='analysis-arrival-revoke'){noLongLivedArrivalCredentials();await revokeArrival(sourceRoot(),appRequest,process.env.KBCS_ARRIVAL_REVOKE_REQUIRED==='true');return;}
  const codeActions=new Set(['prepare','phone','platform','analysis-tests']);
  const persisted=new Set([...codeActions,'bootstrap-build','bootstrap-prepare','bootstrap-phone','restore-phone','seal-phone','seal-platform','analysis-bootstrap','analysis-arrival-bootstrap','analysis-arrival']);
  const existingRoot=persisted.has(action)?sourceRoot():null;
  const event=JSON.parse(fs.readFileSync(process.env.GITHUB_EVENT_PATH,'utf8'));
  if(codeActions.has(action))noPrivateCredentials();
  if(action==='analysis-arrival')noLongLivedArrivalCredentials();
  // Credential-free code steps inherit no live source/read/write/release keys. The trust pin comes
  // from the authenticated bootstrap record, not a public variable or a workflow output.
  const runEnv=codeActions.has(action)||action==='analysis-arrival'?{...process.env,KBCS_DEV_SOURCE_SHA:fs.readFileSync(path.join(existingRoot,'pin'),'ascii')}:process.env;
  const config=validateRun(runEnv,event,mode,action);
  const root=existingRoot??resolveDir();
  let guard;
  try{
    guard=resolveDir();verifyPublicTree(guard,config);
    if(['bootstrap-build','bootstrap-prepare','bootstrap-phone','analysis-bootstrap'].includes(action)){
      await bootstrapSource(config,root,mode,action==='bootstrap-prepare');return;
    }
    if(action==='restore-phone'){
      resumeSource(root,config);require(!fs.existsSync(path.join(root,'phone')),'PHONE_RESTORE_COLLISION');
      consumeArtifact(path.join(process.env.GITHUB_WORKSPACE,'incoming-phone','sealed-phone.bin'),'phone',config,path.join(root,'phone'),runtimeArgs());
      verifyPhone(path.join(root,'phone'));return;
    }
    if(action==='seal-phone'){
      resumeSource(root,config);const folder=path.join(root,'phone');verifyPhone(folder);await emitArtifact(folder,'phone',config,runtimeArgs());return;
    }
    if(action==='seal-platform'){
      const {src}=resumeSource(root,config),version=versionAt(src),platform=process.env.KBCS_PLATFORM;
      require(version===process.env.KBCS_VERSION&&Object.hasOwn(TARGETS,platform),'VERSION_CHANGED');
      const folder=path.join(root,'dist'),result=verifyPackage(folder,version,platform,config.privateSha,{publicMetadata:true});
      require(result.phoneDigest===verifyPhone(path.join(root,'phone')),'PHONE_RUNTIME_MISMATCH');
      await emitArtifact(folder,platform,config,result.names);return;
    }
    if(action==='publish'){
      await verifyRepositories(process.env,{});
      await publish(config,root);return;
    }
    if(action==='verify-only'){
      await verifyOnly(config,root,event);return;
    }
    if(action==='analysis-tests'){
      const {src,env}=resumeSource(root,config);
      stage('python',['-m','unittest','indexer.test_store','indexer.test_reference','indexer.test_ci','indexer.test_rebuild_delivery','indexer.test_arrival','matcher.test_matching','matcher.test_tracking','indexer.test_split_guard'],
        {cwd:src,env:{...env,PYTHONPATH:path.join(src,'research')},name:'native-fixture-tests',timeout:15*60*1000});return;
    }
    if(mode==='analysis'){
      if(action==='analysis-arrival-bootstrap'){await bootstrapArrival(config,root,event);return;}
      if(action==='analysis-arrival'){
        const token=readArrivalToken(root);
        // A separate process (always step) revokes the temporary token and removes the checkout,
        // whether this worker succeeds or fails. No App private RSA key is present here.
        await analysisMode(action,config,root,event,token);
        output('build_id',revisionId(config.privateSha));return;
      }
      require(action==='analysis-run','INVALID_ANALYSIS_ACTION');
      await verifyRepositories(process.env,config,getJson,process.env.KBCS_ANALYSIS_WRITE_TOKEN);
      await analysisMode(action,config,root,event);return;
    }
    if(codeActions.has(action)){await buildMode(action,config,root);return;}
    fail('UNKNOWN_ACTION');
  }finally{
    if(guard)fs.rmSync(guard,{recursive:true,force:true});
    if(!existingRoot)fs.rmSync(root,{recursive:true,force:true});
  }
}
if(import.meta.url===pathToFileURL(process.argv[1]??'').href){main().catch(e=>{process.stderr.write('KBCS '+(e.safeCode||'INTERNAL_FAILURE')+'\n');process.exitCode=1;});}
