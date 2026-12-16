import {battleFrameSamples,decodeBattleFrame} from './battle-frame.js';
import {readBattleJson} from './battle-support.js';

const post=(body,signal)=>({method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal});

export function createPhoneRuntime(session, signal, {replayMode=null,onReplayCall}={}) {
 if(![null,'record','play'].includes(replayMode)||replayMode==='record'&&typeof onReplayCall!=='function')throw Error('スマホの操作記録モードが不正です');
 signal.throwIfAborted();
 const worker=new Worker('/phone-runtime-worker.js',{type:'module'});
 const requests=new Map(),samples=battleFrameSamples();
 let requestId=0,inFlight=false,stopped=false,queryDirty=false,lastSent=-Infinity,query,settlementMs=0,retryRewardAt=0;
 function stop(error=new DOMException('戦闘を終了しました','AbortError')){
  if(stopped)return;stopped=true;worker.terminate();
  for(const {reject} of requests.values())reject(error);
  requests.clear();
 }
 signal.addEventListener('abort',()=>stop(),{once:true});
 worker.onmessage=({data:{id,value,error}})=>{
  const request=requests.get(id);if(!request)return;
  requests.delete(id);
  if(error)request.reject(Error(error));else request.resolve(value);
 };
 worker.onerror=event=>stop(Error(event.message||'スマホの戦闘を起動できません'));
 const call=(operation,payload,transfer=[])=>new Promise((resolve,reject)=>{
  if(stopped){reject(new DOMException('戦闘を終了しました','AbortError'));return;}
  const id=++requestId;requests.set(id,{resolve,reject});worker.postMessage({id,operation,payload},transfer);
 });
 // Promiseの完了順ではなくWorkerへの投入順で記録する。決済待ちのキー割込みにも対応。
 const record=(op,payload,result)=>{
  if(replayMode==='record')onReplayCall(op,payload,result);
  return result;
 };
 const forSession=payload=>({...payload,session,...payload.scene&&{scene:{...payload.scene,session}}});
 const onlyPlay=()=>{
  if(replayMode!=='play')throw Error('スマホの操作再生は開始されていません');
 };
 const live=()=>{
  if(replayMode==='play')throw Error('操作再生中にライブ入力はできません');
 };
 const path=name=>'/api/phone/'+name+'?'+new URLSearchParams({session});
 function frame(payload,recording){
  const started=performance.now();
  let received,decoded;
  const result=call(1,payload).then(buffer=>{
   received=performance.now();
   const value=decodeBattleFrame(buffer);
   decoded=performance.now();
   return value;
  });
  if(recording)record('frame',payload,result);
  return result.then(value=>{
   const apiMs=decoded-started;
   samples.record(apiMs);
   return {value,observation:payload.observation,timing:{
    localWasm:true,apiMs,serverMs:value.serverMs,encodeMs:value.encodeMs,decodeMs:decoded-received,
    computeMs:value.scene?.computeMs,workerWaitMs:Math.max(0,received-started-value.serverMs),settlementMs,
   }};
  });
 }
 async function settle(request){
  const started=performance.now();
  let reply;
  for(let attempt=0;attempt<3;++attempt){
   try{
    const deadline=AbortSignal.any([signal,AbortSignal.timeout(3000)]);
    reply=await readBattleJson(path('settle'),post(request,deadline));
    if(replayMode!=='record')await call(3,reply);
    break;
   }catch(error){if(signal.aborted||attempt===2)throw error;}
  }
  if(replayMode==='record'){
   // 決済結果の適用は1回。Workerが拒否した操作を通信の再試行に巻き込まない。
   const payload={request,reply};
   await record('settle',payload,call(6,payload));
  }
  settlementMs=performance.now()-started;
  if(request.kind==='reward'&&!reply.receipt)retryRewardAt=performance.now()+2000;
 }
 return {
  async start(buffer){
   const result=await call(0,buffer,[buffer]);
   if((result.replayMode??null)!==replayMode||replayMode&&!result.replayCheckpoint)throw Error('スマホの戦闘エンジンと操作記録の形式が一致しません');
   return result;
  },
  input(payload){live();return record('input',payload,call(2,payload));},
  popupLayouts(payload){return call(4,payload);},
  observe(value){
   if(replayMode==='play')return;
   query={inspection:value?.inspection??query?.inspection,focusActor:value?.focusActor??null};queryDirty=true;
  },
  replayFrame(payload){
   onlyPlay();
   return frame({...payload,request:forSession(payload.request)},false).then(loaded=>({...loaded,sample:false}));
  },
  replayInput(payload){onlyPlay();return call(2,forSession(payload));},
  replaySettlement(payload){onlyPlay();return call(6,payload);},
  async load(request){
   live();
   const sample=!inFlight&&(queryDirty||performance.now()-lastSent>=200);
   const loaded=await frame({request,observation:sample?query:undefined},true);
   const settlement=loaded.value.runtime.settlement;
   if(settlement&&(settlement.kind!=='reward'||performance.now()>=retryRewardAt))await settle(settlement);
   loaded.timing.settlementMs=settlementMs;
   return {...loaded,sample};
  },
  publish({value,sample,observation},stats) {
   if(replayMode==='play'||!sample||inFlight||stopped)return;
   lastSent=performance.now();
   if(query===observation&&query){query={focusActor:query.focusActor};queryDirty=false;}
   const {state,runtime,scene,coreMs}=value;
   const pose=runtime.focusedDrawRange?scene.commands.slice(...runtime.focusedDrawRange).map(({points,cut,colors,...command})=>({
    ...command,points:Array.from(points),cut:Array.from(cut),colors:Array.from(colors),
   })):null;
   const {units,enemies,rules,result,points,extras,deployment,inspection,focusedActor,receipt,receiptError,continueNotice,continuePrompt,ex}=runtime;
   const {scoreType,nativeKind,timeLimit,totalLimit,rarityLimits}=rules;
   const data={state:{frame:state.frame,paused:state.paused,rows:state.rows,intro:state.intro,money:state.money},
    runtime:{units,enemies,rules:{scoreType,nativeKind,timeLimit,totalLimit,rarityLimits},result,
     points:{wait:points.wait},extras,deployment:{active:deployment.active,total:deployment.total},
     inspection,focusedActor,receipt,receiptError,continueNotice,continuePrompt,ex,hud:{health:runtime.hud.health}},
    pose,coreMs,sceneMs:scene.computeMs,phoneStats:stats};
   // 監視の応答を待つ描画は作らず、遅い接続には次の最新状態を送る。
   inFlight=true;
   const deadline=AbortSignal.any([signal,AbortSignal.timeout(1500)]);
   void readBattleJson(path('sample'),post(data,deadline)).catch(()=>{
    if(observation?.inspection&&!query?.inspection){query={...query,inspection:observation.inspection};queryDirty=true;}
   }).finally(()=>{inFlight=false;});
  },
  stats:samples.stats,
  stop,
 };
}
