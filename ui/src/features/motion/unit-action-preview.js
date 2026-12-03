import {decodeMotionProject,nativePackets} from './native-pose.js';
import {actionProjection,createUnitActionOverlays} from './unit-action-overlays.js';
import {NativeWebGLRenderer} from './native-webgl-renderer.js';
import {initializeSceneGestures} from '../stages/scene-controls.js';

const effects=[
  ['wave','波動','skill_wave_attack'],
  ['mini-wave','小波動','skill_smallwave_attack'],
  ['surge','烈波','skill_volcano'],
  ['mini-surge','小烈波','skill_smallvolcano'],
  ['blast','爆波','skill_explosion'],
];

async function request(path,body,signal){
  const response=await fetch(path,body===undefined?{signal}:{
    method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal,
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
  let renderer,body,bodyForm,optionsKey,kb,attackFrames=[],duration=1;
  let mode='01',frame=0,offset=0,playing=false,loading=false,loadVersion=0,controller,updateTimer;
  let camera={zoom:1,center:0,y:0},lastTick=0,animation=0,paint=0,painting=false,paintVersion=0;
  let attackKey,geometry,geometryKey;
  const overlays=createUnitActionOverlays(panel,schedulePaint);
  const calculationKey=({key,form,profile})=>JSON.stringify([key,form.index,profile.stats.level]);

  function project(kind,id,form=0){
    const query=new URLSearchParams({kind,id,form}),key=query.toString();
    if(!projects.has(key))projects.set(key,request('/api/motion?'+query)
      .then(data=>decodeMotionProject(data.body,new Map(data.files.map(file=>[file.path,file])),{kind,id,form,battle:true}))
      .catch(error=>{projects.delete(key);throw error;}));
    return projects.get(key);
  }

  function showStatus(message=''){
    status.textContent=message;
    status.hidden=!message;
  }

  function sync(){
    slider.max=duration-1;
    slider.value=frame;
    const hit=mode==='02'&&attackFrames[frame]?.hit;
    el('time').textContent=frame+'F'+(hit?' / 第'+hit+'撃':'');
    play.textContent=playing?'一時停止':'再生';
    play.disabled=loading||!body;
    slider.disabled=loading||!body;
    el('fit').disabled=loading||!body;
    for(const button of panel.querySelectorAll('[data-action-step]'))button.disabled=loading||!body;
    for(const button of modeButtons){
      button.setAttribute('aria-pressed',String(mode===button.dataset.actionMode));
      button.disabled=!body?.motions[button.dataset.actionMode]||(button.dataset.actionMode==='02'&&!read()?.profile.form.foreswings.length);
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
      button.addEventListener('click',()=>seek(index));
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
        if(mode==='02')choose('02',playing,{seekTo:frame});
      });
      field.append(checkbox,label);
      return field;
    }));
  }

  function bodyPose(at){
    if(mode==='03')return {clip:'03',frame:kb[at].frame,x:offset+kb[at].x,y:kb[at].y};
    const row=mode==='02'?attackFrames[at]:null;
    const clip=row?.clip===1?'01':mode;
    return {clip,frame:row?row.pose:at,x:offset,y:0};
  }

  async function render(){
    if(!body||loading||!panel.open||!canvas.clientWidth)return;
    const version=paintVersion;
    painting=true;
    try{
      const row=mode==='02'?attackFrames[frame]:null;
      const pose=bodyPose(frame),instances=[{...pose,project:body}];
      for(const effect of row?.effects??[]){
        const asset=await project('effect',effects[effect.kind][2]);
        instances.push({...effect,project:asset,clip:asset.animations[effect.phase].key,x:offset+effect.x});
      }
      const poses=await Promise.all(instances.map(item=>nativePackets(item.project,item.clip,item.frame,1)));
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
      overlays.paint(view,[pixelsWide,pixelsHigh],pose,geometry,row);
    }catch(error){
      if(version===paintVersion){setPlaying(false);showStatus(error.message);}
    }finally{
      painting=false;
      if(version!==paintVersion&&!loading)schedulePaint();
    }
  }

  function schedulePaint(){
    if(!paint&&!painting&&panel.open)paint=requestAnimationFrame(()=>{paint=0;render();});
  }

  async function fit(){
    if(!body||loading)return;
    const version=loadVersion,pose=bodyPose(frame);
    try{
      const packets=await nativePackets(body,pose.clip,pose.frame);
      if(version!==loadVersion)return;
      const xs=[pose.x,...overlays.distances(geometry,attackFrames,pose.x)],ys=[pose.y,0];
      for(const {positions} of packets)positions.forEach((value,index)=>{
        if(index%2)ys.push(value+pose.y);else xs.push(value+pose.x);
      });
      if(mode==='03')xs.push(offset,offset+kb.at(-1).x);
      for(const row of attackFrames)for(const effect of row.effects){
        xs.push(offset+effect.x-65,offset+effect.x+65);
        ys.push(effect.y-110,effect.y+20);
      }
      const left=Math.min(...xs),right=Math.max(...xs),top=Math.min(...ys),bottom=Math.max(...ys);
      const zoom=Math.max(.08,Math.min(3,canvas.clientWidth*.8/Math.max(1,right-left),canvas.clientHeight*.72/Math.max(1,bottom-top)));
      camera={zoom,center:(left+right)/2,y:(top+bottom)/2+canvas.clientHeight*.22/zoom};
      schedulePaint();
    }catch(error){if(version===loadVersion)showStatus(error.message);}
  }

  function setPlaying(value){
    playing=value;lastTick=0;
    if(animation)cancelAnimationFrame(animation);
    animation=value?requestAnimationFrame(tick):0;
    sync();
  }

  function seek(value){
    frame=Math.max(0,Math.min(duration-1,value));
    paintVersion++;
    sync();
    schedulePaint();
  }

  function tick(now){
    if(!playing||!panel.open)return;
    const interval=1000/(30*Number(el('speed').value));
    if(!lastTick)lastTick=now;
    const elapsed=now-lastTick;
    if(!painting&&!loading&&elapsed>=interval){
      lastTick=now-elapsed%interval;
      if(frame<duration-1)seek(frame+1);
      else if(mode==='03'){choose('00',true,{nextOffset:offset+kb.at(-1).x});return;}
      else if(!el('loop').checked){setPlaying(false);return;}
      else if(mode==='02'){choose('02',true,{reroll:true});return;}
      else seek(0);
    }
    animation=requestAnimationFrame(tick);
  }

  let seed;
  async function choose(clip,autoPlay,{nextOffset=0,seekTo=0,reroll=false,resetCamera=false}={}){
    const data=read();
    if(!data||!panel.open)return;
    const version=++loadVersion;
    clearTimeout(updateTimer);
    controller?.abort();
    controller=new AbortController();
    paintVersion++;
    loading=true;
    setPlaying(false);
    showStatus('動作を読み込み中');
    try{
      const form=data.profile.effective;
      const loaded=await project('unit',data.unitId,form);
      if(version!==loadVersion)return;
      if(!loaded.motions[clip])clip=loaded.motions['01']?'01':Object.keys(loaded.motions)[0];
      let nextFrames=[],nextGeometry=geometry;
      const key=calculationKey(data);
      if(clip==='02'&&data.profile.form.foreswings.length){
        if(reroll||!seed)seed=crypto.getRandomValues(new Uint32Array(1))[0]||1;
        const mask=effects.reduce((value,[key],index)=>value+(enabled.has(key)?1<<index:0),0);
        ({frames:nextFrames,geometry:nextGeometry}=await data.attack({seed,effects:mask},controller.signal));
        if(version!==loadVersion)return;
        const kinds=new Set(nextFrames.flatMap(row=>row.effects.map(effect=>effect.kind)));
        await Promise.all([...kinds].map(index=>project('effect',effects[index][2])));
      }else if(geometryKey!==key){
        ({geometry:nextGeometry}=await data.attack({seed:1,effects:0,geometryOnly:true},controller.signal));
      }
      if(clip==='03'&&!kb){
        const timeline=await request('/api/motion-timeline',{soulFrames:0,specialFrames:0},controller.signal);
        if(version!==loadVersion)return;
        kb=timeline.frames.filter(row=>row.phase===0);
      }
      if(version!==loadVersion)return;
      const formChanged=bodyForm!==form;
      body=loaded;bodyForm=form;mode=clip;offset=nextOffset;attackFrames=nextFrames;
      geometry=nextGeometry;geometryKey=key;
      duration=(clip==='03'?kb.length:nextFrames.length)||body.motions[clip].frameCount;
      loading=false;
      showStatus();
      syncHits();
      seek(seekTo);
      if(resetCamera||formChanged)await fit();
      if(version!==loadVersion)return;
      setPlaying(autoPlay);
    }catch(error){
      if(version!==loadVersion)return;
      loading=false;
      showStatus(error.message);
      sync();
    }
  }

  function update(){
    const data=read();
    if(!panel.open||!data)return;
    const {form,profile}=data;
    el('name').textContent=profile.effective===form.index?form.name:form.name+'の出撃形態（第'+(profile.effective+1)+'形態）';
    selectEffects(profile.form.abilities);
    const key=calculationKey(data);
    if(key===attackKey)return;
    attackKey=key;
    clearTimeout(updateTimer);
    if(bodyForm!==profile.effective||!body||loading){
      choose(mode,false,{resetCamera:true});
    }else{
      updateTimer=setTimeout(()=>choose(mode,playing,{seekTo:frame,nextOffset:offset}),110);
    }
  }

  panel.addEventListener('toggle',()=>{
    if(panel.open){overlays.open();attackKey=undefined;update();schedulePaint();}
    else{
      clearTimeout(updateTimer);
      if(loading){loadVersion++;controller?.abort();loading=false;}
      setPlaying(false);
    }
  });
  for(const button of modeButtons)button.addEventListener('click',()=>{
    const clip=button.dataset.actionMode;
    choose(clip,true,{reroll:clip==='02',resetCamera:clip==='02'||clip==='03'});
  });
  for(const button of panel.querySelectorAll('[data-action-step]'))button.addEventListener('click',()=>{
    setPlaying(false);
    seek(frame+Number(button.dataset.actionStep));
  });
  slider.addEventListener('input',()=>{setPlaying(false);seek(slider.valueAsNumber);});
  play.addEventListener('click',()=>{
    if(!playing&&frame===duration-1){
      if(mode==='02'){choose('02',true,{reroll:true});return;}
      seek(0);
    }
    setPlaying(!playing);
  });
  el('fit').addEventListener('click',fit);
  initializeSceneGestures(canvas,()=>body&&{...camera,minimum:.08,maximum:5,viewport_width:canvas.clientWidth},view=>{
    camera={...camera,...view};
    schedulePaint();
  });
  new ResizeObserver(schedulePaint).observe(canvas);
  sync();
  if(location.hash==='#'+panel.id)panel.open=true;
  return {update};
}
