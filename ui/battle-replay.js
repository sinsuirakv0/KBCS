import {assertReplayCheckpoint,parseBattleReplay,replayMaxBytes,verifyReplayIdentity} from './battle-replay-format.js';
import {readBattleJson} from './battle-support.js';

export const battleReplayCapabilities = async signal =>
 verifyReplayIdentity(await readBattleJson('/api/battle-replay-capabilities',{cache:'no-store',signal}));

export function battleReplayStartUrl(replay, phone){
 const params=new URLSearchParams();
 if(phone)params.set('local','1');
 if(replay){params.set('replay',replay.mode);params.set('engine',replay.identity.engine);params.set('revision',replay.identity.dataRevision);}
 return '/api/battle-session'+(params.size?'?'+params:'');
}

export function mountReplaySetup(root,{verify,start,canOpen}){
 const toggle=root.querySelector('[data-record-replay]'),
  upload=root.querySelector('[data-open-replay]'),file=root.querySelector('input[type=file]'),
  preview=root.querySelector('[data-replay-preview]'),summary=root.querySelector('[data-replay-meta]'),
  launch=root.querySelector('[data-replay-launch]'),remove=root.querySelector('[data-replay-remove]'),
  status=root.querySelector('[data-replay-status]');
 let choice,busy=false,generation=0,active;
 function paint(message='',failed=false){
  preview.hidden=!choice;status.textContent=message;status.classList.toggle('sortie-status-error',failed);
  launch.disabled=busy||!choice;upload.disabled=busy;
  if(choice){
   const {boot,identity,calls,complete}=choice.file,last=calls.at(-1).after;
   summary.textContent=choice.display+' ／ '+boot.snapshot.crown+'冠 ／ '+identity.dataVersion+
    ' ／ '+calls.length.toLocaleString('ja-JP')+'操作・'+last.frame.toLocaleString('ja-JP')+'F'+(complete?'':'（途中まで）');
  }
 }
 function discard(){++generation;active?.abort();choice=null;file.value='';busy=false;paint();}
 upload.onclick=()=>{if(canOpen())file.click();};
 file.onchange=async ()=>{
  const candidate=file.files?.[0];file.value='';
  if(!candidate||!canOpen())return;
  active?.abort();active=new AbortController();
  const selected=++generation;busy=true;choice=null;paint('リプレイを検証中…');
  try{
   if(candidate.size>replayMaxBytes)throw Error('リプレイは48 MiBまでです。');
   const data=await candidate.arrayBuffer();
   const replay=parseBattleReplay(new Uint8Array(data));
   const result=await verify(replay,active.signal);
   if(selected!==generation)return;
   choice={file:replay,...result};paint('記録時の編成・設定で再生します。現在の編成や所持品は変わりません。');
  } catch(error){
   if(selected===generation&&error.name!=='AbortError')paint(error.message,true);
  } finally {
   if(selected===generation){busy=false;launch.disabled=!choice;upload.disabled=false;}
  }
 };
 remove.onclick=discard;
 launch.onclick=()=>{if(choice&&!busy&&canOpen())void start(choice);};
 return {get recording(){return toggle.checked;},discard};
}

export function saveBattleReplay(text,snapshot){
 const blob=new Blob([text],{type:'application/json;charset=utf-8'});
 const url=URL.createObjectURL(blob),link=document.createElement('a');
 link.href=url;link.download='KBCS-'+snapshot.map.key+'-'+(snapshot.stage.index+1)+'-replay.json';
 document.body.append(link);link.click();link.remove();
 setTimeout(()=>URL.revokeObjectURL(url),30000);
}

// 時計は待機表示のためだけに使う。戦闘を進めるのはファイル内の呼出だけ。
export function createReplayDriver({file,record,render,failed,finished,signal,onPaused=()=>{}}){
 let index=0,paused=false,stepCount=0,resume,rate=1,done=false;
 const wake=()=>{resume?.();resume=undefined;};
 signal.addEventListener('abort',wake,{once:true});
 async function wait(ms=0){
  if(signal.aborted)return;
  await new Promise(resolve=>{
   const id=setTimeout(end,ms);
   resume=end;
   function end(){clearTimeout(id);if(resume===end)resume=undefined;resolve();}
  });
 }
 return {
  pause(value){paused=value;if(!value)stepCount=0;onPaused(paused);wake();return paused;},
  get paused(){return paused;},
  get done(){return done;},
  step(){paused=true;++stepCount;onPaused(true);wake();},
  speed(value){rate=value;wake();},
  async run(initial){
   try{
    assertReplayCheckpoint(initial,file.initial);
    for(const entry of file.calls){
     while(paused&&!stepCount&&!signal.aborted){await new Promise(resolve=>{resume=resolve;});}
     signal.throwIfAborted();
     const step=stepCount>0;if(step)--stepCount;
     const response=entry.op==='view'?null:await record(entry);
     signal.throwIfAborted();
     if(response)assertReplayCheckpoint(response.replayCheckpoint,entry.after,'操作 '+(entry.seq+1)+'（'+entry.op+'）');
     await render(entry,response);
     ++index;finished(index,file.calls.length,entry.after);
     const delay=entry.op==='frame'?
      Math.min(1000, (entry.value.request??entry.value).input.ticks*1000/(30*rate)):0;
     if(!step&&!signal.aborted&&(delay||index%20===0))await wait(delay);
    }
    done=true;finished(index,file.calls.length,file.calls.at(-1).after,true);
   }catch(error){done=true;if(!signal.aborted)failed(error);}
   finally{signal.removeEventListener('abort',wake);wake();}
  },
 };
}

export function mountReplayPanel(root){
 const status=root.querySelector('[data-replay-panel-status]'), tools=root.querySelector('[data-replay-player-controls]'),
  save=root.querySelector('[data-save-replay]'), pause=root.querySelector('[data-replay-pause]'),
  step=root.querySelector('[data-replay-step]'), speed=root.querySelector('[data-replay-speed]'),
  close=root.querySelector('[data-replay-exit]');
 let action;
 function notice(value,error=false){status.textContent=value;status.classList.toggle('sortie-status-error',error);}
 const unbind=()=>{for(const element of [save,pause,step,close])element.onclick=null;speed.onchange=null;root.hidden=true;action=null;};
 unbind();
 return {
  notice,
  recording(recorder,snapshot){
   root.hidden=false;tools.hidden=true;save.hidden=false;
   notice('完全リプレイを記録中（戦績・所持品に反映しません）');
   save.onclick=async()=>{save.disabled=true;
    try{saveBattleReplay(await recorder.file(),snapshot);notice('ここまでの完全リプレイを保存しました。');}
    catch(error){notice(error.message,true);}
    finally{save.disabled=false;}
   };
  },
  playing(driver, onExit){
   root.hidden=false;tools.hidden=false;save.hidden=true;pause.textContent='再生を一時停止';pause.disabled=step.disabled=false;
   notice('リプレイを検証して再生中（戦績・所持品に反映しません）');
   action=driver;pause.onclick=()=>{if(action.done)return;pause.textContent=action.pause(!action.paused)?'再生を再開':'再生を一時停止';};
   step.onclick=()=>{if(action.done)return;action.step();pause.textContent='再生を再開';};
   speed.value='1';speed.onchange=()=>action.speed(Number(speed.value));
   close.onclick=onExit;
  },
  progress(current,total,cp,done=false){
   notice((done?'再生終了':'リプレイ再生中')+'：'+current.toLocaleString('ja-JP')+' / '+total.toLocaleString('ja-JP')+'操作 ／ '+cp.frame.toLocaleString('ja-JP')+'F');
   if(done){pause.disabled=step.disabled=true;}
  },
  stopped(message){pause.disabled=step.disabled=true;notice(message,true);},
  dispose:unbind,
 };
}
