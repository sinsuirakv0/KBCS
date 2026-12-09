import assert from 'node:assert/strict';
import {test} from 'node:test';
import {gzipSync} from 'node:zlib';
import {accumulateBattleTicks,battlePresentationClock,phoneCanvasSize,phoneHudInsets} from '../battle-view.js';
import {adjustCaptureRectangle,captureRectangle,recordingVideoSize,recordingVideoBitrate} from '../battle-recording.js';
import {createVideoRecording,saveVideoRecording} from '../battle-recording-video.js';
import {observedActorChanges} from '../battle-details.js';
import {decodeBattleFrame,unpackBattleFrame} from '../battle-frame.js';

test('スマホは物理解像度で描画し、余白の内側だけをHUDの安全幅にする',()=>{
 assert.deepEqual(phoneCanvasSize(1422,{width:960,height:432},2.5),[2400,1080]);
 assert.deepEqual(phoneHudInsets(1280,{width:950,height:400},95,20),[32,0]);
 assert.deepEqual(phoneHudInsets(1280,{width:800,height:460},12.5,0),[20,0]);
});

test('可変長フレームは圧縮の有無にかかわらず使用頂点を倍精度で復元する',async()=>{
 const metadata=new TextEncoder().encode('{"scene":{}}'),offset=Math.ceil((32+metadata.length)/8)*8;
 const body=new ArrayBuffer(offset+128),data=new DataView(body),bytes=new Uint8Array(body);
 bytes.set(new TextEncoder().encode('KBP1'));data.setUint32(4,metadata.length,true);data.setUint32(8,1,true);bytes.set(metadata,32);
 data.setInt32(offset+8,4,true);data.setFloat64(offset+24,-0,true);data.setFloat64(offset+32,1/3,true);
 data.setInt32(offset+88,-7,true);
 const [command]=decodeBattleFrame(body).scene.commands;
 assert.equal(command.points.length,8);assert.ok(Object.is(command.points[0],-0));assert.equal(command.points[1],1/3);assert.equal(command.cut[0],-7);
 assert.throws(()=>decodeBattleFrame(body.slice(0,-1)));
 const gzip=gzipSync(bytes.subarray(32)),packed=new Uint8Array(32+gzip.length);
 packed.set(bytes.subarray(0,32));packed.set(new TextEncoder().encode('KBG1'));packed.set(gzip,32);
 const unpacked=await unpackBattleFrame(packed.buffer);
 assert.deepEqual(unpacked.scene.commands,[command]);
 assert.equal(unpacked.uncompressedBytes,body.byteLength);
});

test('連続入力や上限変更で描画間隔を飛び越えない',()=>{
 const clock=battlePresentationClock();
 assert.equal(clock.delay(100),0);clock.presented(100);
 assert.ok(clock.delay(133.3)>0);
 for(let i=0;i<10;++i)assert.ok(Math.abs(clock.delay(110)-(1000/30-10))<1e-9);
 assert.equal(clock.delay(134),0);clock.presented(134);
 clock.set(20);assert.ok(clock.delay(183.9)>0);assert.equal(clock.delay(184),0);
 assert.equal(clock.set(120),30);
});

test('短いタイマー遅延が積み重ならず、大きな遅延では次の描画を詰めない',()=>{
 const clock=battlePresentationClock();let now=0;clock.presented(now);
 for(let i=0;i<300;++i){
  now=Math.ceil(now+clock.delay(now))+.9;
  clock.presented(now);
 }
 assert.ok(Math.abs(now-10_000)<2);
 now+=800;clock.presented(now);
 assert.ok(Math.abs(clock.delay(now)-1000/30)<1e-9);
});

test('停止時間を取り戻さず、低い描画上限と指定速度は保つ',()=>{
 assert.equal(Math.floor(accumulateBattleTicks(.4,1100,1,30)),1);
 assert.equal(Math.floor(accumulateBattleTicks(.4,1100,1,20)),2);
 assert.equal(Math.floor(accumulateBattleTicks(.4,1100,4,30)),4);
 let fraction=0,ticks=0;
 for(let i=0;i<20;i++){fraction=accumulateBattleTicks(fraction,50,1,20);ticks+=Math.floor(fraction);fraction%=1;}
 assert.equal(ticks,30);
});

test('録画の選択範囲は逆方向のドラッグと画面外の座標を扱う',()=>{
 assert.deepEqual(captureRectangle([1921,1000],[125.2,-18],[1920,1080]),[125,0,1795,1000]);
 assert.deepEqual(captureRectangle([-10,5],[-9,27],[1280,720]),[0,5,0,22]);
 const selection=[20,30,100,80],size=[200,150];
 assert.deepEqual(adjustCaptureRectangle(selection,[100,-40],size,'move'),[100,0,100,80]);
 assert.deepEqual(adjustCaptureRectangle(selection,[200,90],size,'nw'),[104,94,16,16]);
 assert.deepEqual(adjustCaptureRectangle(selection,[200,90],size,'se'),[20,30,180,120]);
});

test('動画は録画中に順番に書き込み、確定後の保存を再試行できる',async()=>{
 const original=globalThis.fetch,chunk=512*1024,blob=new Blob([new Uint8Array(chunk+8)]),name='KBCS-stage.webm';
 const statuses=[],actions=[];
 try{
  globalThis.fetch=async(path,{body})=>{
   const query=new URL(path,'http://localhost').searchParams,action=query.get('action');actions.push(action);
   if(action==='begin')return Response.json({written:0,limit:5_000_000_000});
   if(action==='finish')return Response.json({bytes:Number(query.get('bytes'))});
   if(action==='save')return actions.filter(value=>value==='save').length===1
    ?Response.json({error:'保存に失敗'},{status:400}):Response.json({path:'downloads/'+name});
   const written=Number(query.get('offset'))+body.byteLength;
   statuses.push(written);
   return Response.json({written});
  };
  const recording=createVideoRecording(name,()=>assert.fail('録画が途中で停止した'));
  recording.append(blob);
  await new Promise(setImmediate);
  assert.deepEqual(statuses,[chunk,chunk+8]);
  assert.deepEqual(actions,['begin','append','append']);
  const clip=await recording.finish();
  assert.equal(clip.bytes,blob.size);
  await assert.rejects(saveVideoRecording(clip.id),/保存に失敗/);
  assert.equal(await saveVideoRecording(clip.id),'downloads/'+name);
  assert.deepEqual(actions,['begin','append','append','finish','save','save']);
 }finally{globalThis.fetch=original;}
});

test('4 GiBを超える動画はオフセットを維持し、5 GB以内で最終データまで確定する',async()=>{
 const original=globalThis.fetch,limit=5_000_000_000,part=16*1024**2;
 const mockBlob=size=>({size,slice:(start,end)=>({arrayBuffer:async()=>({byteLength:end-start})})});
 let written=0;
 const stopped=[];
 try{
  globalThis.fetch=async(path,{body})=>{
   const query=new URL(path,'http://localhost').searchParams,action=query.get('action');
   if(action==='begin')return Response.json({limit});
   if(action==='finish'){assert.equal(+query.get('bytes'),limit);return Response.json({bytes:written});}
   assert.equal(action,'append');
   assert.equal(+query.get('offset'),written);
   written+=body.byteLength;
   return Response.json({written});
  };
  const recording=createVideoRecording('KBCS-long.mp4',reason=>stopped.push(reason));
  while(!stopped.length&&written<limit){
   recording.append(mockBlob(part));
   await new Promise(setImmediate);
   assert.ok(written<=limit);
  }
  assert.ok(written>2**32);
  recording.append(mockBlob(limit-written));
  assert.equal((await recording.finish()).bytes,limit);
  assert.equal(stopped.length,1);
 }finally{globalThis.fetch=original;}
});

test('録画中の書き込みに失敗した場合は動画を確定せず取り消す',async()=>{
 const original=globalThis.fetch,actions=[],stopped=[];
 try{
  globalThis.fetch=async path=>{
   const action=new URL(path,'http://localhost').searchParams.get('action');
   actions.push(action);
   if(action==='begin')return Response.json({limit:5_000_000_000});
   return action==='append'?Response.json({error:'書き込みに失敗'},{status:400}):Response.json({});
  };
  const recording=createVideoRecording('KBCS-stage.webm',reason=>stopped.push(reason));
  recording.append(new Blob([new Uint8Array(8)]));
  await assert.rejects(recording.finish(),/書き込みに失敗/);
  assert.deepEqual(stopped,['書き込みに失敗']);
  assert.deepEqual(actions,['begin','append','cancel']);
 }finally{globalThis.fetch=original;}
});

test('高画質録画は戦闘描画の幅を保ち、4K以内で画素数に応じてビットレートを上げる',()=>{
 assert.deepEqual(recordingVideoSize(1422,640),[1422,640]);
 assert.deepEqual(recordingVideoSize(1920,1080),[1920,1080]);
 assert.deepEqual(recordingVideoSize(7680,4320),[3840,2160]);
 assert.ok(recordingVideoBitrate(1422,640)>2_500_000);
 assert.ok(recordingVideoBitrate(1920,1080)>recordingVideoBitrate(1422,640));
 assert.equal(recordingVideoBitrate(3840,2160),40_000_000);
 assert.ok(recordingVideoBitrate(1422,640,true)>2*recordingVideoBitrate(1422,640));
 assert.equal(recordingVideoBitrate(3840,2160,true),100_000_000);
});

test('観測ログはカウントダウンを毎F追加せず、適用・終了とHP差分を残す',()=>{
 const before={action:1,hp:100,retiredFrame:-1,slow:20};
 assert.deepEqual(observedActorChanges(before,{...before,slow:19}),[]);
 assert.deepEqual(observedActorChanges(before,{...before,slow:0,action:3,hp:50}),['待機 → KB','HP 100 → 50','鈍足：終了']);
});
