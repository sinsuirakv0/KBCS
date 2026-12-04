import {decodeMotionProject,nativePackets,prefetchMotionPose} from './native-pose.js';
import {actionProjection,createUnitActionOverlays} from './unit-action-overlays.js';
import {buildDistanceDamage} from './unit-action-damage.js';
import {NativeWebGLRenderer} from './native-webgl-renderer.js';
import {initializeSceneGestures} from '../stages/scene-controls.js';

const effects=[
  ['wave','波動','skill_wave_attack'],
  ['mini-wave','小波動','skill_smallwave_attack'],
  ['surge','烈波','skill_volcano'],
  ['mini-surge','小烈波','skill_smallvolcano'],
  ['blast','爆波','skill_explosion'],
];

async function request(path,body){
  const response=await fetch(path,body===undefined?undefined:{
    method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),
  });
  const result=await response.json();
  if(!response.ok)throw Error(result.error||'動作を読み込めませんでした。');
  return result;
}

export function createUnitActionPreview(panel,read){
  const el=key=>panel.querySelector('[data-action-'+key+']');
  const canvas=el('sprite'),modeButtons=[...panel.querySelectorAll('[data-action-mode]')];
  const options=el('options'),slider=el('frame'),play=el('play'),status=el('status');
  const projects=new Map(),enabled=new Set(effects.map(([key])=>key));
  const geometryKey=({key,form,profile})=>JSON.stringify([key,form.index,profile.stats.level]);
  let renderer,body,kb,kbPending,info,infoRequest,infoKey,optionsKey,queued,seed,attackFrames=[],distribution=[];
  let mode='01',frame=0,duration=1,offset=0,playing=false,loadVersion=0,updateTimer;
  let camera={zoom:1,center:0,y:0},cameraVersion=0,lastTick=0,animation=0,paint=0,painting=false,paintVersion=0;
  const overlays=createUnitActionOverlays(panel,schedulePaint);

  function project(kind,id,form=0){
    const query=new URLSearchParams({kind,id,form}),key=query.toString();
    if(!projects.has(key))projects.set(key,request('/api/motion?'+query)
      .then(data=>decodeMotionProject(data.body,new Map(data.files.map(file=>[file.path,file])),{kind,id,form,battle:true}))
      .then(asset=>{
        asset.poseBatchLimit=Math.max(12,Math.min(72,Math.floor(96000/Math.max(1,asset.model.parts.length*16))));
        return asset;
      }).catch(error=>{projects.delete(key);throw error;}));
    return projects.get(key);
  }

  function prepared(data){
    const key=geometryKey(data);
    if(infoRequest?.key===key)return infoRequest.promise;
    const record={key};
    infoRequest=record;
    record.promise=Promise.all([
      project('unit',data.unitId,data.profile.effective),
      data.attack({seed:1,effects:0,geometryOnly:true}),
    ]).then(([body,result])=>({body,...result})).catch(error=>{
      if(infoRequest===record)infoRequest=null;
      throw error;
    });
    return record.promise;
  }

  function prepareKB(){
    kbPending??=request('/api/motion-timeline',{soulFrames:0,specialFrames:0}).then(result=>{
      kb=result.frames.filter(row=>row.phase===0);
      return kb;
    }).catch(error=>{kbPending=null;throw error;});
    return kbPending;
  }

  const seedValue=()=>crypto.getRandomValues(new Uint32Array(1))[0]||1;
  function preloadAttack(data,reuseSeed){
    const mask=effects.reduce((value,[key],index)=>value+(enabled.has(key)?1<<index:0),0);
    const key=geometryKey(data)+':'+mask;
    if(reuseSeed===undefined&&queued?.key===key&&!queued.error)return queued;
    const record={key,seed:reuseSeed??seedValue()};
    record.promise=Promise.all([prepared(data),data.attack({seed:record.seed,effects:mask})]).then(async ([preparedInfo,result])=>{
      const kinds=[...new Set(result.frames.flatMap(row=>row.effects.map(effect=>effect.kind)))];
      await Promise.all(kinds.map(index=>project('effect',effects[index][2]).then(asset=>
        Promise.all(asset.animations.map(clip=>nativePackets(asset,clip.key,0))))));
      await nativePackets(preparedInfo.body,'02',0);
      return record.value={
        frames:result.frames,seed:record.seed,
        distribution:buildDistanceDamage(preparedInfo.geometry,preparedInfo.damage,result.frames),
      };
    }).catch(error=>{record.error=error;return null;});
    if(reuseSeed===undefined)queued=record;
    return record;
  }

  function showStatus(message=''){
    status.textContent=message;
    status.hidden=!message;
  }

  function syncFrame(){
    slider.value=frame;
    const hit=mode==='02'&&attackFrames[frame]?.hit;
    el('time').textContent=frame+'F'+(hit?' / 第'+hit+'撃':'');
  }

  function sync(){
    slider.max=duration-1;
    syncFrame();
    play.textContent=playing?'一時停止':'再生';
    for(const item of [play,slider,el('fit'),...panel.querySelectorAll('[data-action-step]')])item.disabled=!body;
    for(const button of modeButtons){
      const clip=button.dataset.actionMode;
      button.setAttribute('aria-pressed',String(mode===clip));
      button.disabled=!body?.motions[clip]||(clip==='02'&&!info?.geometry.hitCount);
    }
  }

  function syncHits(){
    const hits=el('hits');
    hits.replaceChildren();
    if(mode!=='02')return;
    attackFrames.forEach(({hit},index)=>{
      if(!hit)return;
      const button=document.createElement('button');
      button.type='button';
      button.style.left=(100*index/Math.max(1,duration-1))+'%';
      button.title=index+'F / 第'+hit+'撃';
      button.setAttribute('aria-label',button.title+'へ');
      button.addEventListener('click',()=>jump(index));
      hits.append(button);
    });
  }

  function selectEffects(abilities){
    const available=effects.filter(([key])=>abilities.some(ability=>ability.key===key&&ability.probability>0));
    const key=available.map(([name])=>name).join(',');
    if(key===optionsKey)return;
    optionsKey=key;
    overlays.setEffectCount(available.length);
    el('effects').hidden=!available.length;
    options.replaceChildren(...available.map(([name,label])=>{
      const field=document.createElement('label'),checkbox=document.createElement('input');
      checkbox.type='checkbox';
      checkbox.value=name;
      checkbox.checked=enabled.has(name);
      checkbox.addEventListener('change',()=>{
        if(checkbox.checked)enabled.add(name);else enabled.delete(name);
        const data=read();
        if(!data)return;
        queued=null;
        if(mode==='02')choose(mode,playing,{refresh:true});
        else warm(data);
      });
      field.append(checkbox,label);
      return field;
    }));
  }

  const movement=()=>info?.geometry.movePerFrame/10||0;
  function poseOffset(clip,at){
    if(clip==='00')return movement()*at;
    if(clip==='03')return kb?.[at]?.x??0;
    return 0;
  }

  function bodyPose(at){
    const x=offset+poseOffset(mode,at);
    if(mode==='03')return {clip:'03',frame:kb[at].frame,x,y:kb[at].y};
    const row=mode==='02'?attackFrames[at]:null;
    return {clip:row?.clip===1?'01':mode,frame:row?row.pose:at,x,y:0};
  }

  function prefetchBody(asset,clip,frame,limit){
    const next=(Math.floor(frame/16)+1)*16;
    if(next<limit)prefetchMotionPose(asset,clip,next).catch(()=>{});
  }

  async function render(){
    if(!body||!panel.open||!canvas.clientWidth)return;
    const version=paintVersion,asset=body;
    painting=true;
    try{
      const row=mode==='02'?attackFrames[frame]:null,pose=bodyPose(frame);
      prefetchBody(asset,pose.clip,pose.frame,asset.motions[pose.clip].frameCount);
      const instances=[{...pose,project:asset},...await Promise.all((row?.effects??[]).map(async effect=>{
        const projectAsset=await project('effect',effects[effect.kind][2]);
        const clip=projectAsset.animations[effect.phase].key;
        prefetchBody(projectAsset,clip,effect.frame,projectAsset.motions[clip].frameCount);
        return {...effect,project:projectAsset,clip,x:pose.x+effect.x};
      }))];
      const poses=await Promise.all(instances.map(item=>nativePackets(item.project,item.clip,item.frame)));
      if(version!==paintVersion||!panel.open)return;
      const width=canvas.clientWidth,height=canvas.clientHeight,ratio=Math.min(devicePixelRatio||1,2);
      const pixelsWide=Math.round(width*ratio),pixelsHigh=Math.round(height*ratio);
      if(canvas.width!==pixelsWide||canvas.height!==pixelsHigh){canvas.width=pixelsWide;canvas.height=pixelsHigh;}
      renderer??=new NativeWebGLRenderer(canvas,{alpha:true});
      renderer.beginFrame(width,height,[0,0,0,0]);
      const view=actionProjection(width,height,camera);
      instances.forEach((item,index)=>{
        const x0=view.x(item.x),y0=view.y(item.y);
        renderer.drawPackets(item.project.image,poses[index].map(packet=>({...packet,
          positions:packet.positions.map((value,axis)=>(axis%2?y0:x0)+value*view.zoom),
        })));
      });
      overlays.paint(view,[pixelsWide,pixelsHigh],pose,info?.geometry,row,distribution);
    }catch(error){
      if(version===paintVersion){setPlaying(false);showStatus(error.message);}
    }finally{
      painting=false;
      if(version!==paintVersion)schedulePaint();
    }
  }

  function schedulePaint(){
    if(!paint&&!painting&&panel.open)paint=requestAnimationFrame(()=>{paint=0;render();});
  }

  async function fit(){
    if(!body)return;
    const version=loadVersion,stamp=cameraVersion,pose=bodyPose(frame);
    try{
      const packets=await nativePackets(body,pose.clip,pose.frame);
      if(version!==loadVersion||stamp!==cameraVersion)return;
      const xs=[pose.x,...overlays.distances(info.geometry,attackFrames,pose.x,distribution)],ys=[pose.y,0];
      for(const {positions} of packets)positions.forEach((value,index)=>{
        if(index%2)ys.push(value+pose.y);else xs.push(value+pose.x);
      });
      if(mode==='03')xs.push(offset,offset+kb.at(-1).x);
      for(const row of attackFrames)for(const effect of row.effects){
        xs.push(pose.x+effect.x-65,pose.x+effect.x+65);
        ys.push(effect.y-110,effect.y+20);
      }
      const left=Math.min(...xs),right=Math.max(...xs),top=Math.min(...ys),bottom=Math.max(...ys);
      const zoom=Math.max(.08,Math.min(3,canvas.clientWidth*.8/Math.max(1,right-left),canvas.clientHeight*.72/Math.max(1,bottom-top)));
      camera={zoom,center:(left+right)/2+bodyPose(frame).x-pose.x,y:(top+bottom)/2+canvas.clientHeight*.22/zoom};
      schedulePaint();
    }catch(error){if(version===loadVersion)showStatus(error.message);}
  }

  function setPlaying(value){
    playing=value;lastTick=0;
    if(animation)cancelAnimationFrame(animation);
    animation=value?requestAnimationFrame(tick):0;
    sync();
  }

  function seek(value,base=offset,advance=0){
    if(mode==='00'&&advance)camera.center+=movement()*advance;
    offset=base;
    frame=Math.max(0,Math.min(duration-1,value));
    paintVersion++;
    syncFrame();
    schedulePaint();
  }

  function jump(value){
    const next=Math.max(0,Math.min(duration-1,value));
    seek(next,offset,next-frame);
    setPlaying(false);
  }

  function applyAction(clip,preparedInfo,attack,at,worldX){
    info=preparedInfo;
    body=info.body;
    mode=clip;
    if(attack){
      seed=attack.seed;attackFrames=attack.frames;distribution=attack.distribution;
    }else{
      attackFrames=[];distribution=info.distribution;
    }
    duration=(clip==='03'?kb.length:attackFrames.length)||body.motions[clip].frameCount;
    const next=Math.max(0,Math.min(duration-1,at));
    seek(next,worldX-poseOffset(clip,next));
    syncHits();
    sync();
  }

  function advance(steps){
    const next=frame+steps;
    if(next<duration){seek(next,offset,steps);return;}
    if(mode==='03'){
      applyAction(body.motions['00']?'00':'01',info,null,0,bodyPose(duration-1).x);
      return;
    }
    if(!el('loop').checked){
      seek(duration-1,offset,duration-1-frame);
      setPlaying(false);
      return;
    }
    if(mode==='02'){
      const data=read(),ready=queued?.value;
      if(ready&&data){
        queued=null;
        applyAction(mode,info,ready,Math.min(next-duration,ready.frames.length-1),offset);
        preloadAttack(data);
        return;
      }
      if(queued?.error&&data)preloadAttack(data);
    }
    seek(next%duration,mode==='00'?offset+Math.floor(next/duration)*duration*movement():offset,steps);
  }

  function tick(now){
    animation=0;
    if(!playing||!panel.open)return;
    const interval=1000/(30*Number(el('speed').value));
    if(!lastTick)lastTick=now;
    const steps=Math.floor((now-lastTick)/interval);
    if(steps>0){
      lastTick+=steps*interval;
      advance(steps);
    }
    if(playing&&!animation)animation=requestAnimationFrame(tick);
  }

  async function choose(clip,autoPlay,{refresh=false}={}){
    const data=read();
    if(!data||!panel.open)return;
    const version=++loadVersion;
    clearTimeout(updateTimer);
    try{
      const nextInfo=await prepared(data);
      if(version!==loadVersion)return;
      if(!nextInfo.body.motions[clip])clip=nextInfo.body.motions['01']?'01':Object.keys(nextInfo.body.motions)[0];
      if(clip==='02'&&!nextInfo.geometry.hitCount)clip='01';
      const attack=clip==='02'?preloadAttack(data,refresh?seed:undefined):null;
      const [nextAttack]=await Promise.all([
        attack?.promise,
        clip==='03'?prepareKB():null,
        nativePackets(nextInfo.body,clip,0),
      ]);
      if(version!==loadVersion)return;
      if(attack&&!nextAttack)throw attack.error;
      if(queued===attack)queued=null;
      const worldX=body?bodyPose(frame).x:0,initial=!body;
      nextInfo.distribution??=buildDistanceDamage(nextInfo.geometry,nextInfo.damage,[]);
      applyAction(clip,nextInfo,nextAttack,refresh?frame:0,worldX);
      showStatus();
      if(initial)await fit();
      if(version!==loadVersion)return;
      setPlaying(refresh?playing:autoPlay);
      warm(data);
    }catch(error){
      if(version===loadVersion)showStatus(error.message);
    }
  }

  function warm(data){
    prepareKB().catch(()=>{});
    prepared(data).then(value=>{
      if(!panel.open||value!==info)return;
      for(const clip of ['00','01','02','03'])if(value.body.motions[clip])nativePackets(value.body,clip,0).catch(()=>{});
      if(value.geometry.hitCount){
        const record=preloadAttack(data);
        if(mode!=='02')record.promise.then(result=>{
          if(!result||record!==queued||info!==value||mode==='02')return;
          distribution=result.distribution;
          schedulePaint();
        });
      }
    }).catch(()=>{});
  }

  function update(){
    const data=read();
    if(!panel.open||!data)return;
    const {form,profile}=data;
    el('name').textContent=profile.effective===form.index?form.name:form.name+'の出撃形態（第'+(profile.effective+1)+'形態）';
    selectEffects(profile.form.abilities);
    const key=geometryKey(data);
    if(key===infoKey)return;
    infoKey=key;
    queued=null;
    clearTimeout(updateTimer);
    if(!body)choose(mode,false);
    else updateTimer=setTimeout(()=>choose(mode,playing,{refresh:true}),110);
  }

  panel.addEventListener('toggle',()=>{
    if(panel.open){overlays.open();infoKey=undefined;update();schedulePaint();}
    else{clearTimeout(updateTimer);loadVersion++;setPlaying(false);}
  });
  for(const button of modeButtons)button.addEventListener('click',()=>choose(button.dataset.actionMode,true));
  for(const button of panel.querySelectorAll('[data-action-step]'))button.addEventListener('click',()=>jump(frame+Number(button.dataset.actionStep)));
  slider.addEventListener('input',()=>jump(slider.valueAsNumber));
  play.addEventListener('click',()=>{
    if(!playing&&frame===duration-1){
      if(mode==='02'){choose('02',true);return;}
      if(mode==='00')seek(0,bodyPose(frame).x);
      else jump(0);
    }
    setPlaying(!playing);
  });
  el('fit').addEventListener('click',fit);
  initializeSceneGestures(canvas,()=>body&&{...camera,minimum:.08,maximum:5,viewport_width:canvas.clientWidth},view=>{
    camera={...camera,...view};cameraVersion++;
    schedulePaint();
  });
  new ResizeObserver(schedulePaint).observe(canvas);
  sync();
  if(location.hash==='#'+panel.id)panel.open=true;
  return {update};
}
