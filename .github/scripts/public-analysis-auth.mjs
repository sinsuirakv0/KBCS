import fs from 'node:fs';
import path from 'node:path';
import net from 'node:net';
import {createPrivateKey,sign,createHash} from 'node:crypto';
import {spawn} from 'node:child_process';
const OWNER='sinsuirakv0',OWNER_ID=239111721;
export const DEV={role:'dev-write',repo:OWNER+'/KBCS-dev',repoId:1512243522,app:6417525,installation:198092587,contents:'write'};
export const DEV_READ={...DEV,role:'dev-read',contents:'read',grantContents:'write'};
export const APK={role:'apk-read',repo:OWNER+'/battlecats-apk',repoId:1341136018,app:6417549,installation:198093224,contents:'read'};
const SHA=/^[a-f0-9]{40}$/,DIGEST=/^[a-f0-9]{64}$/,TOKEN=/^ghs_[A-Za-z0-9_.-]{20,12284}$/;
const NAME=/^(?:checkpoint-[0-9]+-[0-9]+-[0-9]+\.tgz(?:\.json)?|native-structure-[a-f0-9]{20}\.tar)$/;
const fail=code=>{throw Object.assign(new Error(code),{safeCode:code})};
const need=(ok,code='PRIVATE_OPERATION_DENIED')=>{if(!ok)fail(code)};
const exact=(x,keys)=>x&&typeof x==='object'&&!Array.isArray(x)&&Object.keys(x).length===keys.length&&keys.every(k=>Object.hasOwn(x,k));
const owner=x=>x?.id===OWNER_ID&&x.login===OWNER&&x.type==='User';
const repo=(x,role)=>x?.id===role.repoId&&x.full_name===role.repo&&x.private===true&&owner(x.owner);
const perms=(p,role)=>p&&p.contents===role.contents&&(p.metadata===undefined||p.metadata==='read')&&Object.keys(p).every(k=>k==='contents'||k==='metadata');
const payload=x=>Buffer.from(JSON.stringify(x)).toString('base64url');
export function createJwt(key,role,now=Date.now()){
  const t=Math.floor(now/1000);need(key.asymmetricKeyType==='rsa'&&key.asymmetricKeyDetails.modulusLength>=2048,'APP_KEY');
  const data=payload({alg:'RS256',typ:'JWT'})+'.'+payload({iat:t-60,exp:t+300,iss:String(role.app)});
  return data+'.'+sign('RSA-SHA256',Buffer.from(data),key).toString('base64url');
}
export async function githubRequest(endpoint,token,method='GET',body){
  need(/^\/[A-Za-z0-9_.~/-]+(?:\?[A-Za-z0-9_.~=&%-]+)?$/.test(endpoint)&&!endpoint.includes('..'),'API_PATH');
  const response=await fetch('https://api.github.com'+endpoint,{method,redirect:'error',cache:'no-store',signal:AbortSignal.timeout(30000),
    headers:{Authorization:'Bearer '+token,Accept:'application/vnd.github+json','Content-Type':'application/json',
      'X-GitHub-Api-Version':'2026-03-10','User-Agent':'KBCS-public-analysis/2','Cache-Control':'no-cache'},
    ...(body===undefined?{}:{body:JSON.stringify(body)})});
  const status=response.status;
  if(![200,201].includes(status)){try{await response.body?.cancel();}catch{}return {status};}
  const reader=response.body?.getReader();need(reader,'API_BODY');
  let size=0,parts=[];
  try{for(;;){const r=await reader.read();if(r.done)break;size+=r.value.byteLength;need(size<=4*1024**2,'API_BODY_LIMIT');parts.push(Buffer.from(r.value));}
    return {status,data:JSON.parse(Buffer.concat(parts).toString('utf8'))};
  }finally{try{await reader.cancel();}catch{}reader.releaseLock();}
}
const req=(r,status,code)=>{need(r?.status===status,code);return r.data;};
export async function revoke(token,request=githubRequest){
  let r;
  try{r=await request('/installation/token',token,'DELETE');}catch{fail('REVOKE_DELETE_TRANSPORT');}
  need(r.status===204,'REVOKE_DELETE_STATUS');
  try{r=await request('/installation/repositories?per_page=2',token);}catch{fail('REVOKE_READBACK_TRANSPORT');}
  need(r.status===401,'REVOKE_READBACK_STATUS');
}
export async function mint(role,key,request=githubRequest,now=Date.now()){
  const jwt=createJwt(key,role,now);
  const grantRole={...role,contents:role.grantContents??role.contents};
  const a=req(await request('/app',jwt),200,'APP_METADATA');
  need(a?.id===role.app&&owner(a.owner)&&perms(a.permissions,grantRole)&&Array.isArray(a.events)&&!a.events.length,'APP_METADATA');
  const i=req(await request('/app/installations/'+role.installation,jwt),200,'INSTALL_METADATA');
  need(i?.id===role.installation&&i.app_id===role.app&&i.target_id===OWNER_ID&&i.target_type==='User'&&owner(i.account)
    &&i.repository_selection==='selected'&&i.suspended_at===null&&perms(i.permissions,grantRole)&&Array.isArray(i.events)&&!i.events.length,'INSTALL_METADATA');
  let token;
  try{
    const issued=req(await request('/app/installations/'+role.installation+'/access_tokens',jwt,'POST',
      {repository_ids:[role.repoId],permissions:{contents:role.contents,metadata:'read'}}),201,'MINT_RESPONSE');
    if(typeof issued?.token==='string'&&TOKEN.test(issued.token))token=issued.token;
    need(token,'MINT_TOKEN_FORMAT');
    const expires=Date.parse(issued.expires_at);
    need(Number.isFinite(expires)&&expires-now>10*60_000&&expires-now<=3660_000&&perms(issued.permissions,role)
      &&(issued.repository_selection===undefined||issued.repository_selection==='selected')
      &&(issued.repositories===undefined||(Array.isArray(issued.repositories)&&issued.repositories.length===1&&repo(issued.repositories[0],role))),'MINT_SCOPE');
    const list=req(await request('/installation/repositories?per_page=2',token),200,'MINT_SCOPE');
    const meta=req(await request('/repos/'+role.repo,token),200,'MINT_SCOPE');
    need(list.total_count===1&&Array.isArray(list.repositories)&&list.repositories.length===1&&repo(list.repositories[0],role)&&repo(meta,role),'MINT_SCOPE');
    return {token,expires};
  }catch(e){if(token)await revoke(token,request);throw e;}
}
export function createPublisher({root,targetSha,version,architecture,apkTag,keys,phase='publish',request=githubRequest,exec,verifyMain,verifyArchive,verifyPlan,now=Date.now,idleMs=0}){
  need(['acquire','restore','publish'].includes(phase),'PHASE_SCOPE');
  const devRole=phase==='restore'?DEV_READ:DEV;
  const allowedRole=phase==='acquire'?APK:devRole;
  need(Object.keys(keys).length===1&&Object.hasOwn(keys,allowedRole.role),'PHASE_KEY_SCOPE');
  need((phase==='acquire'||SHA.test(targetSha))&&/^\d+\.\d+\.\d+$/.test(version)&&architecture==='arm64-v8a'&&/^source-jp-\d+-[a-f0-9]{16}$/.test(apkTag),'PUBLISH_CONTEXT');
  const base=fs.realpathSync(root),writeRoot=path.join(base,'ci-delivery'),cacheRoot=path.join(base,'cache'),apkRoot=path.join(base,'apk');
  const pathGuard=(p,baseDir,file=false)=>{
    need(typeof p==='string'&&p.length<4096&&path.isAbsolute(p)&&path.normalize(p)===p&&p.startsWith(baseDir+path.sep),'PRIVATE_PATH');
    const x=fs.realpathSync(p),st=fs.lstatSync(p);
    need(x===p&&!st.isSymbolicLink()&&(file?(st.isFile()&&st.nlink===1&&st.size>0&&st.size<2**31):st.isDirectory()),'PRIVATE_PATH');
  };
  let binding=null,active=null,closed=false,poisoned=false,mints=0,idle,closing,tail=Promise.resolve();
  const attempted=new Set();
  function enqueue(f){const r=tail.then(f);tail=r.catch(()=>{});return r;}
  async function stopLease(){
    if(idle){clearTimeout(idle);idle=null;}
    if(!active)return;
    const a=active;active=null;
    try{await revoke(a.token,request);}catch(e){poisoned=true;throw e;}
  }
  function idleRevoke(){
    if(idleMs<=0)return;
    idle=setTimeout(()=>{enqueue(async()=>{await stopLease();}).catch(()=>{});},idleMs);
    idle.unref?.();
  }
  async function lease(role,timeout){
    need(role===allowedRole,'PHASE_ROLE_SCOPE');
    need(!closed&&!poisoned,'AUTH_QUARANTINED');
    if(idle){clearTimeout(idle);idle=null;}
    const t=now(),margin=Math.max(10*60_000,(timeout+120)*1000);
    if(active&&(active.role!==role||active.expires-t<margin||t-active.started+(timeout+120)*1000>45*60_000))await stopLease();
    if(!active){
      need(++mints<=1,'MINT_BUDGET');
      await verifyMain();
      need(!closed&&!poisoned,'AUTH_QUARANTINED');
      try{active={...(await mint(role,keys[role.role],request,t)),role,started:t};}
      catch(e){poisoned=true;throw e;}
    }
    need(!closed&&!poisoned,'AUTH_QUARANTINED');
    need(active.expires-now()>=margin,'LEASE_WINDOW');
    return active.token;
  }
  const marker=()=> 'KBCS public analyzer v2; plan-sha256='+binding.plan;
  const releasePath=()=>'/repos/'+DEV.repo+'/releases/tags/'+binding.tag;
  function verifyRelease(data){
    need(binding&&data?.tag_name===binding.tag&&data.body===marker()&&data.target_commitish===targetSha
      &&data.prerelease===true&&data.draft===false&&Array.isArray(data.assets),'CHECKPOINT_RELEASE_SCOPE');
    return data;
  }
  async function readRelease(token){
    const r=await request(releasePath(),token);
    if(r.status===404)return null;
    const row=verifyRelease(req(r,200,'CHECKPOINT_RELEASE_READ'));
    // Validate immutable tag target too, not just the release display metadata.
    const ref=await request('/repos/'+DEV.repo+'/git/ref/tags/'+binding.tag,token);
    need(ref.status===200&&ref.data?.ref==='refs/tags/'+binding.tag
      &&ref.data?.object?.type==='commit'&&ref.data.object.sha===targetSha,'CHECKPOINT_TAG_MISMATCH');
    return row;
  }
  function classify(input){
    need(input&&typeof input==='object','PRIVATE_ARGS');
    if(input.kind==='metadata'){
      need(exact(input,['kind','endpoint']),'API_SCOPE');
      if(input.endpoint==='repos/'+DEV.repo)return {role:devRole,kind:'meta',timeout:90};
      if(binding&&input.endpoint===releasePath().slice(1))return {role:devRole,kind:'read-release',timeout:90};
      if(input.endpoint==='repos/'+APK.repo+'/releases/tags/'+apkTag)return {role:APK,kind:'api',timeout:90};
      fail('API_SCOPE');
    }
    if(input.kind==='download'){
      need(exact(input,['kind','tag','repo','name','directory']),'DOWNLOAD_SCOPE');
      const {repo:r,tag,name,directory:dir}=input;
      if(r===APK.repo){need(tag===apkTag&&name==='source.tar','APK_SCOPE');pathGuard(dir,apkRoot);}
      else{
        need(binding&&r===DEV.repo&&tag===binding.tag&&NAME.test(name),'DOWNLOAD_SCOPE');
        pathGuard(dir,cacheRoot);
        need(path.basename(dir).startsWith('.checkpoint-')||path.basename(dir)==='structure-delivery','DOWNLOAD_STAGING_SCOPE');
      }
      need(!fs.existsSync(path.join(dir,name)),'DOWNLOAD_COLLISION');
      return {role:r===APK.repo?APK:devRole,kind:'download',timeout:900,
        args:['release','download',tag,'--repo',r,'--pattern',name,'--dir',dir]};
    }
    need(phase==='publish'&&binding&&input.tag===binding.tag,'MUTATION_SCOPE');
    if(input.kind==='create'){
      need(exact(input,['kind','tag','target','title','notes'])&&input.target===targetSha
        &&input.title===('Native analysis '+version+' / '+binding.plan.slice(0,16))&&input.notes===marker(),'CREATE_SCOPE');
      return {role:DEV,kind:'create',timeout:90,names:['@create'],
        args:['release','create',binding.tag,'--repo',DEV.repo,'--target',targetSha,'--prerelease','--latest=false','--title',input.title,'--notes',input.notes]};
    }
    if(input.kind==='upload'){
      need(exact(input,['kind','tag','files'])&&Array.isArray(input.files)&&[1,2].includes(input.files.length),'UPLOAD_SCOPE');
      const files=input.files;need(files.every(f=>typeof f==='string'),'UPLOAD_PATH');
      const names=files.map(f=>path.basename(f));need(names.every(n=>NAME.test(n)),'UPLOAD_NAME');
      if(files.length===2){
        need(names[0].endsWith('.tgz')&&names[1]===names[0]+'.json','UPLOAD_PAIR');
        files.forEach(f=>pathGuard(f,writeRoot,true));
      }else{
        need(/^native-structure-[a-f0-9]{20}\.tar$/.test(names[0])&&path.basename(path.dirname(files[0]))==='structure-delivery','UPLOAD_STRUCTURE');
        pathGuard(files[0],cacheRoot,true);
      }
      return {role:DEV,kind:'upload',timeout:300,names,files};
    }
    fail('GH_SCOPE');
  }
  function stageUpload(files){
    const dir=fs.mkdtempSync(path.join(base,'publish-'));fs.chmodSync(dir,0o700);
    try{
      const staged=files.map(source=>{
        const target=path.join(dir,path.basename(source)),fd=fs.openSync(source,fs.constants.O_RDONLY|fs.constants.O_NOFOLLOW);
        let out;
        try{
          const st=fs.fstatSync(fd);need(st.isFile()&&st.nlink===1&&st.size>0&&st.size<2**31,'UPLOAD_FILE');
          out=fs.openSync(target,'wx',0o600);const h=createHash('sha256'),b=Buffer.allocUnsafe(1024*1024);let n,total=0;
          while((n=fs.readSync(fd,b,0,b.length,null))>0){total+=n;h.update(b.subarray(0,n));let at=0;while(at<n)at+=fs.writeSync(out,b,at,n-at);}
          const after=fs.fstatSync(fd);need(total===st.size&&after.size===st.size&&after.ino===st.ino&&after.mtimeMs===st.mtimeMs,'UPLOAD_CHANGED');
          fs.fsyncSync(out);return {path:target,size:total,digest:'sha256:'+h.digest('hex')};
        }finally{fs.closeSync(fd);if(out!==undefined)fs.closeSync(out);}
      });
      verifyArchive(staged.map(x=>x.path),binding.plan,version,architecture);
      return {dir,staged};
    }catch(e){fs.rmSync(dir,{recursive:true,force:true});throw e;}
  }
  async function operation(input){
    need(!closed&&!poisoned,'AUTH_QUARANTINED');
    if(input?.kind==='bind'){
      need(phase!=='acquire'&&exact(input,['kind','tag','plan_sha256'])&&!binding&&DIGEST.test(input.plan_sha256)
        &&input.tag==='native-analysis-'+version+'-'+architecture+'-'+input.plan_sha256.slice(0,16),'BIND_SCOPE');
      verifyPlan(input.plan_sha256,version,architecture);
      binding={tag:input.tag,plan:input.plan_sha256};return Buffer.alloc(0);
    }
    const a=classify(input);
    need(a.role===allowedRole,'PHASE_ROLE_SCOPE');
    // Freeze and independently inspect staged archive before mutation. A
    // bounded credential phase mints at most one token; the lease window
    // is rechecked after the archive validation, then revoked at close.
    const staging=a.kind==='upload'?stageUpload(a.files):null;
    let token;
    try{token=await lease(a.role,a.timeout);}catch(e){if(staging)fs.rmSync(staging.dir,{recursive:true,force:true});throw e;}
    try{
      if(a.kind==='meta'){const meta=req(await request('/repos/'+DEV.repo,token),200,'PRIVATE_META');need(repo(meta,DEV),'PRIVATE_META');return Buffer.from(JSON.stringify(meta));}
      if(a.kind==='read-release'){
        const r=await readRelease(token);if(r===null)throw Object.assign(new Error('NOT_FOUND'),{httpStatus:404});
        return Buffer.from(JSON.stringify(r));
      }
      if(a.kind==='api'){
        const r=req(await request('/repos/'+APK.repo+'/releases/tags/'+apkTag,token),200,'APK_META');
        need(r?.tag_name===apkTag,'APK_META');return Buffer.from(JSON.stringify(r));
      }
      if(a.kind==='download'&&a.role.repo===DEV.repo)need(await readRelease(token),'CHECKPOINT_RELEASE_READ');
      if(['create','upload'].includes(a.kind)){
        await verifyMain();
        const r=await readRelease(token);
        if(a.kind==='create'){
          need(!r,'CREATE_COLLISION');
          const ref=await request('/repos/'+DEV.repo+'/git/ref/heads/main',token);need(ref.status===200&&ref.data?.object?.sha===targetSha,'PRIVATE_TARGET_CHANGED');
          const tag=await request('/repos/'+DEV.repo+'/git/ref/tags/'+binding.tag,token);need(tag.status===404,'CREATE_TAG_COLLISION');
        }else need(r&&a.names.every(n=>!r.assets.some(x=>x.name===n)),'UPLOAD_COLLISION');
        need(!closed&&!poisoned,'AUTH_QUARANTINED');
        for(const n of a.names){need(!attempted.has(n),'DUPLICATE_MUTATION');attempted.add(n);}
      }
      if(staging){
        try{await exec(['release','upload',binding.tag,...staging.staged.map(x=>x.path),'--repo',DEV.repo],a.timeout,token);}catch{}
        const r=await readRelease(token);
        const valid=r&&staging.staged.every(x=>r.assets.filter(i=>i.name===path.basename(x.path)&&i.state==='uploaded'&&i.size===x.size&&i.digest===x.digest).length===1);
        need(valid,'UPLOAD_READBACK_UNCONFIRMED');return Buffer.alloc(0);
      }
      if(a.kind==='create'){
        try{await exec(a.args,a.timeout,token);}catch{}
        need(await readRelease(token),'CREATE_READBACK_UNCONFIRMED');return Buffer.alloc(0);
      }
      return await exec(a.args,a.timeout,token);
    }finally{
      if(staging)fs.rmSync(staging.dir,{recursive:true,force:true});
      if(active)idleRevoke();
    }
  }
  return {call:input=>enqueue(()=>operation(input)),close:()=>{
    closed=true;
    if(!closing)closing=enqueue(async()=>{await stopLease();need(!poisoned,'AUTH_QUARANTINED');});
    return closing;
  }};
}

export function makeKeys(env,phase){
  need(['acquire','restore','publish'].includes(phase),'PHASE_KEY_SCOPE');
  if(phase==='acquire'){
    need(typeof env.KBCS_PUBLIC_APK_READ_PEM==='string'&&!env.KBCS_PUBLIC_DEV_WRITE_PEM,'PHASE_KEY_SCOPE');
    return {[APK.role]:createPrivateKey(env.KBCS_PUBLIC_APK_READ_PEM)};
  }
  need(typeof env.KBCS_PUBLIC_DEV_WRITE_PEM==='string'&&!env.KBCS_PUBLIC_APK_READ_PEM,'PHASE_KEY_SCOPE');
  return {[(phase==='restore'?DEV_READ:DEV).role]:createPrivateKey(env.KBCS_PUBLIC_DEV_WRITE_PEM)};
}
export function ghExecutor(baseEnv,cwd){
  return (args,seconds,token)=>new Promise((resolve,reject)=>{
    const allowed=new Set(['HOME','LANG','LC_ALL','TZ','TMPDIR','TMP','TEMP','GH_CONFIG_DIR']);
    const clean=Object.fromEntries(Object.entries(baseEnv).filter(([k])=>allowed.has(k)));
    const child=spawn('/usr/bin/gh',args,{cwd,env:{...clean,PATH:'/usr/bin:/bin',GH_TOKEN:token,GH_HOST:'github.com',GH_PROMPT_DISABLED:'1',GH_NO_UPDATE_NOTIFIER:'1'},
      stdio:['ignore','pipe','pipe']});
    let stdout=[],size=0,stderr=Buffer.alloc(0),stopped=false;
    const timer=setTimeout(()=>{stopped=true;child.kill('SIGKILL');},seconds*1000);
    child.stdout.on('data',b=>{size+=b.length;if(size>4*1024**2){stopped=true;child.kill('SIGKILL');}else stdout.push(b);});
    child.stderr.on('data',b=>{if(stderr.length<4096)stderr=Buffer.concat([stderr,b.subarray(0,4096-stderr.length)]);});
    child.on('error',()=>{clearTimeout(timer);reject(new Error('GH_FAILED'));});
    child.on('close',code=>{
      clearTimeout(timer);
      if(!stopped&&code===0){resolve(Buffer.concat(stdout));return;}
      const m=/\bHTTP (\d{3})\b/.exec(stderr.toString('utf8'));stderr.fill(0);stdout=[];
      reject(Object.assign(new Error('GH_FAILED'),{httpStatus:m?Number(m[1]):undefined}));
    });
  });
}

export async function servePublisher(publisher,socket){
  let clients=new Set();
  const server=net.createServer({allowHalfOpen:true},client=>{
    if(clients.size>=4){client.destroy();return;}clients.add(client);client.on('error',()=>client.destroy());client.on('close',()=>clients.delete(client));
    client.setTimeout(1200_000,()=>client.destroy());let input=Buffer.alloc(0);
    client.on('data',b=>{if(input.length+b.length>8192){client.destroy();return;}input=Buffer.concat([input,b]);});
    client.on('end',async()=>{
      let response={ok:false};
      try{
        const text=new TextDecoder('utf-8',{fatal:true}).decode(input);
        need(text.endsWith('\n')&&text.split('\n').length===2,'RPC_PACKET');
        const b=await publisher.call(JSON.parse(text));
        response={ok:true,data:Buffer.from(b).toString('base64')};
      }catch(e){if(Number.isInteger(e.httpStatus)&&e.httpStatus>=400&&e.httpStatus<=599)response={ok:false,status:e.httpStatus};}
      if(!client.destroyed)client.end(JSON.stringify(response)+'\n');
    });
  });
  await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(socket,()=>{server.off('error',reject);resolve();});});
  fs.chmodSync(socket,0o600);
  return async()=>{
    const cleanup=publisher.close();
    for(const c of clients)c.destroy();
    await Promise.all([new Promise(resolve=>server.close(resolve)),cleanup]);
  };
}
