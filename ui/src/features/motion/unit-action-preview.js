import {cachedNativePackets,decodeMotionProject,nativePackets,prefetchMotionPose} from './native-pose.js';
import {actionProjection,createUnitActionOverlays} from './unit-action-overlays.js';
import {continuousPoseClock} from './unit-action-clock.js';
import {buildDistanceDamage} from './unit-action-damage.js';
import {NativeWebGLRenderer} from './native-webgl-renderer.js';
import {initializeSceneGestures} from '../stages/scene-controls.js';
import {mountActionControls} from './unit-action-controls.js';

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

export function createUnitActionPreview(panel,read,kind='unit'){
  mountActionControls(panel,kind);
  const forward=kind==='enemy'?1:-1;
  const effectId=index=>effects[index][2]+(kind==='enemy'?'_e':'');
  const el=key=>panel.querySelector('[data-action-'+key+']');
  const canvas=el('sprite'),modeButtons=[...panel.querySelectorAll('[data-action-mode]')];
  const options=el('options'),slider=el('frame'),play=el('play'),status=el('status');
  const projects=new Map(),effectProjects=new Map(),enabled=new Set(effects.map(([key])=>key));
  const geometryKey=({id,key,form,level})=>JSON.stringify([id,key,form.index,level]);
  let renderer,body,kb,kbPending,info,infoRequest,infoKey,optionsKey,queued,seed,attackFrames=[],distribution;
  let mode='01',frame=0,duration=1,offset=0,poseClock=0,playing=false,loadVersion=0,updateTimer;
  let selectedMode='loop',attackCycle,displayedKey;
  let camera={zoom:1,center:0},cameraVersion=0,lastTick=0,animation=0,paint=0,painting=false,paintVersion=0;
  const overlays=createUnitActionOverlays(panel,schedulePaint,forward);

  function project(kind,id,form=0){
    const query=new URLSearchParams({kind,id,form}),key=query.toString();
    if(!projects.has(key))projects.set(key,request('/api/motion?'+query)
      .then(data=>decodeMotionProject(data.body,new Map(data.files.map(file=>[file.path,file])),{kind,id,form,battle:true,packed:true}))
      .then(asset=>{
        asset.poseBatchSize=kind==='effect'?16:32;
        asset.poseBatchLimit=Math.max(12,Math.min(60,Math.floor(96000/Math.max(1,asset.model.parts.length*asset.poseBatchSize))));
        if(kind==='effect')effectProjects.set(id,asset);
        asset.clocks=Object.fromEntries(['00','01'].filter(clip=>asset.motions[clip]).map(clip=>[clip,continuousPoseClock(asset.motions[clip])]));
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
      project(kind,data.id,data.form.index),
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
  const effectMask=()=>effects.reduce((value,[key],index)=>value+(enabled.has(key)?1<<index:0),0);

  function syncDistribution(){
    const mask=effectMask();
    if(info.distributionMask!==mask){
      info.distribution=buildDistanceDamage(info.geometry,info.damage,info.distributionBands,mask);
      info.distributionMask=mask;
    }
    distribution=info.distribution;
  }

  function preloadAttack(data,reuseSeed){
    const mask=effectMask();
    const key=geometryKey(data)+':'+mask;
    if(reuseSeed===undefined&&queued?.key===key&&!queued.error)return queued;
    const record={key,seed:reuseSeed??seedValue()};
    record.promise=Promise.all([prepared(data),data.attack({seed:record.seed,effects:mask})]).then(async ([preparedInfo,result])=>{
      const kinds=[...new Set(result.frames.flatMap(row=>row.effects.map(effect=>effect.kind)))];
      await Promise.all(kinds.map(index=>project('effect',effectId(index)).then(asset=>
        Promise.all(asset.animations.map(clip=>nativePackets(asset,clip.key,0))))));
      await nativePackets(preparedInfo.body,'02',0);
      return record.value={frames:result.frames,seed:record.seed};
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
    const phase=selectedMode==='loop'?(mode==='00'?'移動':mode==='01'||attackFrames[frame]?.clip===1?'待機':'攻撃')+' / ':'';
    el('time').textContent=phase+frame+'F'+(hit?' / 第'+hit+'撃':'');
  }

  function sync(){
    slider.max=duration-1;
    syncFrame();
    play.textContent=playing?'一時停止':'再生';
    for(const item of [play,slider,el('fit'),...panel.querySelectorAll('[data-action-step]')])item.disabled=!body;
    for(const button of modeButtons){
      const clip=button.dataset.actionMode;
      button.setAttribute('aria-pressed',String(selectedMode===clip));
      if(clip==='loop'){button.disabled=!body;continue;}
      button.hidden=!!body&&!body.motions[clip];
      button.disabled=!body?.motions[clip];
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
        if(info){syncDistribution();schedulePaint();}
        queued=null;
        if(mode==='02')choose(selectedMode,playing,{refresh:true});
        else warm(data);
      });
      field.append(checkbox,label);
      return field;
    }));
  }

  const movement=()=>info?.geometry.movePerFrame/10||0;
  function poseOffset(clip,at){
    if(clip==='00')return movement()*at;
    if(clip==='03')return -forward*(kb?.[at]?.x??0);
    return 0;
  }

  function bodyPose(at){
    const x=offset+poseOffset(mode,at);
    if(mode==='03')return {clip:'03',frame:kb[at].frame,x,y:kb[at].y};
    const row=mode==='02'?attackFrames[at]:null;
    // 待機素材がないときは攻撃の最終姿勢を保ち、存在しないモーションを要求しない。
    if(row?.clip===1&&!body.motions['01'])return {clip:mode,frame:body.motions[mode].frameCount-1,x,y:0};
    const clip=row?.clip===1?'01':mode;
    const age=row?row.pose:poseClock+at;
    return {clip,frame:body.clocks[clip]?.frame(age)??age,x,y:0};
  }

  function prefetchBody(asset,clip,frame,limit){
    const size=asset.poseBatchSize,next=(Math.floor(frame/size)+1)*size;
    if(next<limit)prefetchMotionPose(asset,clip,next).catch(()=>{});
  }

  function render(){
    if(!body||!panel.open||!canvas.clientWidth)return;
    const version=paintVersion,asset=body;
    try{
      const row=mode==='02'?attackFrames[frame]:null,pose=bodyPose(frame);
      const instances=[{...pose,project:asset}];
      for(const effect of row?.effects??[]){
        const projectAsset=effectProjects.get(effectId(effect.kind));
        instances.push({...effect,project:projectAsset,clip:projectAsset.animations[effect.phase].key,x:pose.x+effect.x});
      }
      const pending=[];
      const poses=instances.map(({project,clip,frame})=>{
        const packets=cachedNativePackets(project,clip,frame);
        if(packets)prefetchBody(project,clip,frame,project.clocks[clip]?.limit??project.motions[clip].frameCount);
        else pending.push(prefetchMotionPose(project,clip,frame));
        return packets;
      });
      if(pending.length){
        painting=true;
        Promise.all(pending).then(scheduleLatest,error=>{
          if(version===paintVersion){painting=false;setPlaying(false);showStatus(error.message);}
          else scheduleLatest();
        });
        return;
      }
      const width=canvas.clientWidth,height=canvas.clientHeight,ratio=Math.min(devicePixelRatio||1,2);
      const pixelsWide=Math.round(width*ratio),pixelsHigh=Math.round(height*ratio);
      if(canvas.width!==pixelsWide||canvas.height!==pixelsHigh){canvas.width=pixelsWide;canvas.height=pixelsHigh;}
      renderer??=new NativeWebGLRenderer(canvas,{preserveDrawingBuffer:false});
      renderer.beginFrame(width,height,[.047,.079,.133,1]);
      const view=actionProjection(width,height,camera,info.groundY,info.position.originY);
      overlays.paintBackground(renderer,view);
      instances.forEach((item,index)=>renderer.drawPackets(item.project.image,poses[index],[view.x(item.x),view.y(item.y),view.zoom]));
      overlays.paint(renderer,view,[pixelsWide,pixelsHigh],pose,info.geometry,attackFrames,mode==='02'?frame:-1,distribution,
        mode==='03'?null:info.position.hurtRange);
    }catch(error){setPlaying(false);showStatus(error.message);}
  }

  function scheduleLatest(){
    painting=false;
    schedulePaint();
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
      const xs=[pose.x,...overlays.distances(info.geometry,attackFrames,pose.x,distribution,info.position.hurtRange)],ys=[pose.y,0];
      for(const {positions} of packets)positions.forEach((value,index)=>{
        if(index%2)ys.push(value+pose.y);else xs.push(value+pose.x);
      });
      if(mode==='03')xs.push(offset,offset+poseOffset('03',kb.length-1));
      for(const row of attackFrames)for(const effect of row.effects){
        xs.push(pose.x+effect.x-65,pose.x+effect.x+65);
        ys.push(effect.y-110,effect.y+20);
      }
      const left=Math.min(...xs),right=Math.max(...xs),top=Math.min(...ys),bottom=Math.max(...ys);
      const height=canvas.clientHeight;
      const zoom=Math.max(.08,Math.min(3,canvas.clientWidth*.8/Math.max(1,right-left),height*.72/Math.max(1,bottom-top)));
      camera={zoom,center:(left+right)/2+bodyPose(frame).x-pose.x};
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
    const next=Math.max(0,Math.min(duration-1,value));
    if(mode==='00'&&advance)camera.center+=movement()*advance;
    if(mode==='03'&&advance)camera.center+=poseOffset(mode,next)-poseOffset(mode,frame);
    offset=base;
    frame=next;
    paintVersion++;
    syncFrame();
    schedulePaint();
  }

  function jump(value){
    const next=Math.max(0,Math.min(duration-1,value));
    seek(next,offset,next-frame);
    setPlaying(false);
  }

  function applyAction(clip,preparedInfo,attack,at,worldX,keepClock=false){
    info=preparedInfo;
    body=info.body;
    syncDistribution();
    if(!keepClock||mode!==clip)poseClock=0;
    mode=clip;
    if(attack){
      seed=attack.seed;attackFrames=attack.frames;
    }else{
      attackFrames=[];
    }
    duration=(clip==='03'?kb.length:attackFrames.length)||body.motions[clip].frameCount;
    if(selectedMode==='loop'&&clip==='00'&&movement()){
      // 仮想の敵を最大1秒の移動で感知範囲に入る位置へ置く。
      duration=Math.max(1,Math.min(30,Math.ceil(info.geometry.range/(10*Math.abs(movement())))));
    }
    if(selectedMode==='loop'&&clip==='02'&&attackCycle>0)duration=Math.min(duration,attackCycle);
    const next=Math.max(0,Math.min(duration-1,at));
    seek(next,worldX-poseOffset(clip,next));
    syncHits();
    sync();
  }

  function advance(steps){
    const next=frame+steps;
    const loop=el('loop').checked;
    const battleAttack=mode==='02'&&attackFrames.length>0;
    if(selectedMode==='loop'&&(mode==='00'&&body.motions['02']&&info.geometry.hitCount||battleAttack)){
      if(next<duration){seek(next,offset,steps);return;}
      if(battleAttack&&!loop){seek(duration-1);setPlaying(false);return;}
      if(battleAttack&&body.motions['00']&&movement()){
        applyAction('00',info,null,0,bodyPose(frame).x);return;
      }
      seek(duration-1,offset,duration-1-frame);
      const data=read(),ready=data&&(queued??preloadAttack(data));
      if(ready?.value){
        queued=null;applyAction('02',info,ready.value,0,bodyPose(frame).x);preloadAttack(data);
      }else if(ready?.error){setPlaying(false);showStatus(ready.error.message);}
      return;
    }
    const period=battleAttack&&loop?Math.max(1,duration-1):duration;
    if(next<period){seek(next,offset,steps);return;}
    if(mode==='03'){
      const remaining=next-duration;
      seek(duration-1,offset,duration-1-frame);
      const nextClip=['00','01'].find(clip=>body.motions[clip]);
      if(!nextClip){setPlaying(false);return;}
      applyAction(nextClip,info,null,0,bodyPose(frame).x);
      if(remaining)advance(remaining);
      return;
    }
    if(!loop){
      seek(duration-1,offset,duration-1-frame);
      setPlaying(false);
      return;
    }
    if(battleAttack){
      const data=read(),ready=queued?.value;
      if(ready&&data){
        queued=null;
        applyAction(mode,info,ready,Math.min(next-period,ready.frames.length-1),offset);
        preloadAttack(data);
        return;
      }
      if(queued?.error&&data)preloadAttack(data);
    }
    const passed=Math.floor(next/period)*period;
    if(mode==='01'||mode==='00')poseClock+=passed;
    seek(next%period,mode==='00'?offset+passed*movement():offset,steps);
  }

  function tick(now){
    animation=0;
    if(!playing||!panel.open||displayedKey!==infoKey)return;
    const interval=1000/(30*Number(el('speed').value));
    if(!lastTick)lastTick=now;
    const steps=Math.floor((now-lastTick)/interval);
    if(steps>0){
      lastTick+=steps*interval;
      advance(steps);
    }
    if(playing&&!animation)animation=requestAnimationFrame(tick);
  }

  async function choose(requested,autoPlay,{refresh=false}={}){
    const data=read();
    if(!data||!panel.open)return;
    const version=++loadVersion;
    clearTimeout(updateTimer);
    try{
      const nextInfo=await prepared(data);
      if(version!==loadVersion)return;
      const {motions}=nextInfo.body;
      const sameBody=body===nextInfo.body;
      let clip=requested==='loop'?(refresh&&sameBody?mode:
        motions['00']&&nextInfo.geometry.movePerFrame?'00':motions['02']?'02':'01'):requested;
      if(!motions[clip])clip=['01','00','02'].find(key=>motions[key])??Object.keys(motions)[0];
      const attack=clip==='02'&&nextInfo.geometry.hitCount?preloadAttack(data,refresh?seed:undefined):null;
      const [nextAttack]=await Promise.all([
        attack?.promise,
        clip==='03'?prepareKB():null,
        nativePackets(nextInfo.body,clip,0),
      ]);
      if(version!==loadVersion)return;
      if(attack&&!nextAttack)throw attack.error;
      if(queued===attack)queued=null;
      const worldX=body?bodyPose(frame).x:0,changed=body!==nextInfo.body;
      const keep=refresh&&!changed;
      selectedMode=requested;
      attackCycle=data.attackCycle;
      applyAction(clip,nextInfo,nextAttack,keep?frame:0,worldX,keep);
      displayedKey=geometryKey(data);
      showStatus();
      if(changed)await fit();
      if(version!==loadVersion)return;
      setPlaying(refresh?playing:autoPlay);
      warm(data);
    }catch(error){
      if(version===loadVersion){
        if(displayedKey!==infoKey)setPlaying(false);
        showStatus(error.message);
      }
    }
  }

  function warm(data){
    prepared(data).then(value=>{
      if(!panel.open||value!==info||geometryKey(data)!==infoKey)return;
      if(value.body.motions['03'])prepareKB().catch(()=>{});
      for(const clip of ['00','01','02','03'])if(value.body.motions[clip])nativePackets(value.body,clip,0).catch(()=>{});
      if(value.body.motions['02']&&value.geometry.hitCount)preloadAttack(data);
    }).catch(()=>{});
  }

  function update(restart=false){
    const data=read();
    if(!panel.open||!data)return;
    el('name').textContent=data.form.name;
    selectEffects(data.abilities);
    const key=geometryKey(data);
    if(key===infoKey)return;
    // 再計算の待機中にも、直前の条件の遅い応答を採用しない。
    loadVersion++;
    paintVersion++;
    if(body)showStatus('解析条件を更新しています…');
    infoKey=key;
    queued=null;
    clearTimeout(updateTimer);
    if(restart||!body)choose(selectedMode,true);
    else updateTimer=setTimeout(()=>choose(selectedMode,playing,{refresh:true}),110);
  }

  let wasOpen=false;
  function handleToggle(){
    if(panel.open===wasOpen)return;
    wasOpen=panel.open;
    if(panel.open){
      overlays.open();infoKey=undefined;selectedMode='loop';
      update(true);
      schedulePaint();
    }
    else{clearTimeout(updateTimer);loadVersion++;setPlaying(false);}
  }
  panel.addEventListener('toggle',handleToggle);
  for(const button of modeButtons)button.addEventListener('click',()=>choose(button.dataset.actionMode,true));
  for(const button of panel.querySelectorAll('[data-action-step]'))button.addEventListener('click',()=>jump(frame+Number(button.dataset.actionStep)));
  slider.addEventListener('input',()=>jump(slider.valueAsNumber));
  play.addEventListener('click',()=>{
    if(!playing&&frame===duration-1){
      if(mode==='02'){choose(selectedMode,true);return;}
      if(mode==='00'||mode==='01')poseClock+=duration;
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
  // 詳細画面では最初の toggle 後にモジュールが読み込まれることがある。
  if(panel.open)handleToggle();
  else if(location.hash==='#'+panel.id)panel.open=true;
  return {update};
}
