import assert from 'node:assert/strict';
import test from 'node:test';
import {createPhoneRuntime} from '../phone-runtime.js';

const f=(n)=>({version:1,frame:n,displayTick:n,seed:1572,digest:'0'.repeat(16)});
function packed(value){
 const bytes=new TextEncoder().encode(JSON.stringify(value)),buffer=new ArrayBuffer(Math.ceil((32+bytes.length)/8)*8);
 const header=new DataView(buffer);
 header.setUint32(0,0x3150424b,true);header.setUint32(4,bytes.length,true);
 new Uint8Array(buffer,32,bytes.length).set(bytes);return buffer;
}
function setup(t,{mode='record',result=true,failApply=false}={}){
 const frames=[],network=[];
 let serial=0,exit=false;
 const ws=globalThis.Worker,fetch=globalThis.fetch;
 globalThis.Worker=class{
  constructor(url,options){assert.equal(url,'/phone-runtime-worker.js');assert.deepEqual(options,{type:'module'});}
  terminate(){exit=true;}
  postMessage(message){
   const args=structuredClone(message),{id,operation,payload}=args;
   assert.equal(exit,false);frames.push(args);
   ++serial;
   const respond=operation===0?(result?{replayMode:mode,replayCheckpoint:f(0)}:{}):
    operation===1?packed({scene:{},runtime:{settlement:{kind:'continue',attempt:1}},replayCheckpoint:f(serial)}):
     {replayCheckpoint:f(serial),operation};
   const data=operation===6&&failApply?{id,error:'checkpoint rejected'}:{id,value:respond};
   queueMicrotask(()=>this.onmessage({data}));
  }
 };
 let respond;
 globalThis.fetch=(url,options)=>{
  network.push({url,value:JSON.parse(options.body)});
  return new Promise(resolve=>{respond=resolve;});
 };
 t.after(()=>{globalThis.Worker=ws;globalThis.fetch=fetch;});
 return {frames,network,get stopped(){return exit;},response(reply){
  assert.ok(respond);
  respond(new Response(JSON.stringify(reply),{headers:{'Content-Type':'application/json'}}));
 }};
}

test('スマホ記録は決済の応答待ちに割り込んだ入力をWorker順で残す',async t=>{
 const h=setup(t),events=[],stop=new AbortController();
 const phone=createPhoneRuntime('live',stop.signal,{replayMode:'record',onReplayCall(op,payload,result){
  events.push({op,payload,after:result.then(v=>v.replayCheckpoint)});
 }});
 await phone.start(new ArrayBuffer(1));
 phone.observe({focusActor:14,inspection:[]});
 const frame=phone.load({session:'live',input:{ticks:0,phase:3,x:1,y:2}});
 // フレームによる決済結果は保留したまま、キーだけ処理させる。
 for(let n=0;n<10&&!h.network.length;++n)await Promise.resolve();
 assert.equal(h.network.length,1);
 const input=phone.input({session:'live',control:2,cheats:0});
 assert.equal((await input).replayCheckpoint.frame,3);
 const settlement={paid:false,balance:0,error:'not enough',receipt:null};
 h.response(settlement);
 const {value}=await frame;
 assert.deepEqual(events.map(x=>x.op),['frame','input','settle']);
 assert.deepEqual(events.map(x=>x.payload),[
  {request:{session:'live',input:{ticks:0,phase:3,x:1,y:2}},observation:{focusActor:14,inspection:[]}},
  {session:'live',control:2,cheats:0},
  {request:{kind:'continue',attempt:1},reply:settlement},
 ]);
 assert.deepEqual(await Promise.all(events.map(e=>e.after)),[value.replayCheckpoint,f(3),f(4)]);
 assert.deepEqual(h.frames.map(x=>x.operation),[0,1,2,6]);
 assert.match(h.network[0].url,/phone\/settle\?session=live$/);
 stop.abort();assert.ok(h.stopped);
});

test('スマホ再生は保存済みの応答を同じWorkerに適用して通信しない',async t=>{
 const h=setup(t,{mode:'play'}),stop=new AbortController();
 const phone=createPhoneRuntime('new',stop.signal,{replayMode:'play'});
 await phone.start(new ArrayBuffer(1));
 assert.rejects(phone.load({}),/ライブ入力/);
 assert.throws(()=>phone.input({}),/ライブ入力/);
 phone.observe({focusActor:99});
 const frame=await phone.replayFrame({request:{session:'old',scene:{session:'old',viewportWidth:1200},input:{ticks:34}},observation:{focusActor:14}});
 assert.equal(frame.value.replayCheckpoint.frame,2);
 assert.equal(frame.sample,false);
 phone.publish({...frame,sample:true},{});
 const input=await phone.replayInput({session:'old',control:1003,cheats:5});
 const settle=await phone.replaySettlement({request:{kind:'continue',attempt:1},reply:{paid:false,balance:0}});
 assert.equal(input.replayCheckpoint.frame,3);
 assert.equal(settle.replayCheckpoint.frame,4);
 assert.deepEqual(h.frames.map(x=>x.operation),[0,1,2,6]);
 assert.deepEqual(h.frames[1].payload,{request:{session:'new',scene:{session:'new',viewportWidth:1200},input:{ticks:34}},observation:{focusActor:14}});
 assert.equal(h.frames[2].payload.session,'new');
 assert.deepEqual(h.network,[]);
 stop.abort();
});

test('旧Workerや違うモードでは記録を開始せず、通常再生経路を汚さない',async t=>{
 const h=setup(t,{mode:null,result:false}),stop=new AbortController();
 assert.throws(()=>createPhoneRuntime('new',stop.signal,{replayMode:'record'}),/モード/);
 const phone=createPhoneRuntime('new',stop.signal,{replayMode:'record',onReplayCall(){}});
 await assert.rejects(phone.start(new ArrayBuffer(1)),/一致しません/);
 assert.throws(()=>phone.replayFrame({}),/開始されていません/);
 stop.abort();assert.ok(h.stopped);
});

test('Workerが決済を拒否しても、同じ決済を再要求しない',async t=>{
 const h=setup(t,{failApply:true}),stop=new AbortController();
 const phone=createPhoneRuntime('record',stop.signal,{replayMode:'record',onReplayCall(){}});
 await phone.start(new ArrayBuffer(1));
 const frame=phone.load({session:'record'});
 const rejected=assert.rejects(frame,/checkpoint rejected/);
 for(let n=0;n<10&&!h.network.length;++n)await Promise.resolve();
 h.response({paid:false,balance:0});
 await rejected;
 assert.equal(h.network.length,1);
 assert.deepEqual(h.frames.map(call=>call.operation),[0,1,6]);
 stop.abort();
});
