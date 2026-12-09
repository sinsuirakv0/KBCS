import {createSessionId} from './src/shared/browser/session-id.js';

const chunkSize=512*1024,maxPending=64*1024*1024,stopReserve=32*1024*1024;
const binaryHeaders={'Content-Type':'application/octet-stream'};

async function videoRequest(id,action,{body,headers,params={},signal,keepalive=false}={}){
 const query=new URLSearchParams({id,action,...params});
 const timeout=!signal&&!keepalive&&action!=='save'?AbortSignal.timeout(action==='finish'?120_000:30_000):undefined;
 const response=await fetch('/api/battle-recording?'+query,{
  method:'POST',body,headers,keepalive,signal:signal??timeout,
 });
 const value=await response.json().catch(()=>null);
 if(!response.ok||!value)throw Error(value?.error||'保存先から応答がありません（'+response.status+'）');
 return value;
}

export async function saveVideoRecording(id,signal){
 const {path}=await videoRequest(id,'save',{signal});
 if(!path)throw Error('保存先を確認できません');
 return path;
}

export function discardVideoRecording(id){
 return videoRequest(id,'cancel',{keepalive:true});
}

export function createVideoRecording(name,onLimit){
 const id=createSessionId();
 let limit,accepted=0,written=0,stopping=false,cancelled=false,failure;
 function stop(message){
  if(stopping||cancelled)return;
  stopping=true;onLimit(message);
 }
 function fail(error){
  failure=error;
  stop(error.message);
 }
 const opened=videoRequest(id,'begin',{
  body:JSON.stringify({name}),headers:{'Content-Type':'application/json'},
 }).then(reply=>{
  if(!Number.isSafeInteger(reply.limit)||reply.limit<8)throw Error('録画の容量上限を確認できません');
  limit=reply.limit;
 });
 let queue=opened.catch(fail);
 const discard=()=>discardVideoRecording(id).catch(()=>{});

 return {
  append(blob){
   if(!blob.size||cancelled||failure)return;
   accepted+=blob.size;
   queue=queue.then(async()=>{
    if(cancelled||failure)return;
    if(blob.size>limit-written)throw Error('動画が容量上限を超えたため確定できません');
    for(let offset=0;offset<blob.size&&!cancelled;){
     const end=Math.min(offset+chunkSize,blob.size);
     const body=await blob.slice(offset,end).arrayBuffer();
     if(cancelled)return;
     const reply=await videoRequest(id,'append',{body,headers:binaryHeaders,params:{offset:written}});
     if(reply.written!==written+body.byteLength)throw Error('保存された容量が一致しません');
     written=reply.written;offset=end;
    }
   }).catch(fail);
   // 停止時の最終データも含め、エンコーダーが返す順序のまま保存する。
   if(limit&&accepted>=limit-stopReserve)stop('動画の容量上限（'+limit/1_000_000_000+' GB）に近づいたため停止しました');
   else if(accepted-written>=maxPending)stop('書き込みが録画に追いつかないため停止しました');
  },
  async finish(){
   try{
    await queue;
    if(cancelled)return null;
    if(failure)throw failure;
    if(!written){await discard();return null;}
    const reply=await videoRequest(id,'finish',{params:{bytes:written}});
    if(reply.bytes!==written)throw Error('確定した動画の容量が一致しません');
    return cancelled?null:{id,name,bytes:written};
   }catch(error){await discard();if(!cancelled)throw error;return null;}
  },
  cancel(){
   cancelled=true;
   void discard();
   void opened.then(discard).catch(()=>{});
  },
 };
}
