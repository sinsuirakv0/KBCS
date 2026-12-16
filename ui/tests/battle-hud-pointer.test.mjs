// ブラウザー入力の所有者・中断と、段切替時のキー解決を検証する。
import assert from 'node:assert/strict';
import {test} from 'node:test';
import {bindBattleHudPointer} from '../battle-screen.js';
import {battleKeyAction,defaultBattleKeys} from '../keyboard.js';
import {initializeSceneGestures} from '../src/features/stages/scene-controls.js';

function harness(){
 const canvas=new EventTarget(),events=[],captured=[];
 canvas.setPointerCapture=id=>captured.push(id);
 canvas.getBoundingClientRect=()=>({left:0,top:0,width:960,height:640});
 const camera=initializeSceneGestures(canvas,()=>({zoom:1,center:1000,minimum:.49}),()=>{},
  {acceptPointer:event=>event.clientY===240});
 let mode='battle',skipped=0;
 const hud=bindBattleHudPointer(canvas,{
  mode:()=>mode,point:e=>({x:e.clientX,y:e.clientY}),combo:e=>e.clientY===320,
  skip:()=>++skipped,emit:(phase,{x,y})=>events.push([phase,x,y])
 });
 function send(type,id=1,x=330,y=490,button=0){
  canvas.dispatchEvent(Object.assign(new Event(type,{cancelable:true}),{button,pointerId:id,clientX:x,clientY:y}));
 }
 return {send,events,captured,phases:()=>events.map(v=>v[0]),skips:()=>skipped,
  mode:value=>{mode=value;},cancel:hud.cancel,dispose(){hud.dispose();camera.dispose();}};
}

test('押さずに離した指・開始演出中に押した指・右ボタンはHUDの入力にならない',()=>{
 const h=harness();
 h.send('pointerup');h.send('pointerdown',1,330,490,2);h.send('pointerup',1,330,490,2);
 h.mode(null);h.send('pointerdown');h.mode('battle');h.send('pointerup');
 assert.deepEqual(h.events,[]);assert.deepEqual(h.captured,[]);
});

test('別の指では操作できず、押下応答を待つ間の移動も取りこぼさない',()=>{
 const h=harness();
 h.send('pointerdown',1,200);h.send('pointermove',1,740,90);
 for(const type of ['pointerdown','pointermove','pointerup','pointercancel','lostpointercapture'])h.send(type,2);
 h.send('pointerup',1,741,91);h.send('lostpointercapture');
 assert.deepEqual(h.events,[[1,200,490],[4,740,90],[2,741,91]]);
 assert.deepEqual(h.captured,[1]);
});

test('OS取消・キャプチャ喪失・フォーカス喪失・メニュー遷移は1度だけ取り消す',()=>{
 for(const reason of ['pointercancel','lostpointercapture','blur','menu']){
  const h=harness();h.send('pointerdown',1,200);
  if(reason==='blur')h.cancel();else if(reason==='menu')h.mode('menu');else h.send(reason);
  h.send('pointerup');h.send('lostpointercapture');h.cancel();
  assert.deepEqual(h.events,[[1,200,490],[3,200,490]],reason);
  h.send('pointerdown');h.send('pointerup');assert.deepEqual(h.phases(),[1,3,1,2]);
 }
});

test('カメラの2本指操作はHUDへ送らず、キャプチャ喪失後は同じIDでも操作できる',()=>{
 const h=harness();
 h.send('pointerdown',1,300,240);h.send('pointerdown',2,700,240);
 h.send('pointermove',1,250,490);h.send('pointerup',2);h.send('lostpointercapture',1);
 assert.deepEqual(h.events,[]);
 h.send('pointerdown');h.send('pointerup');assert.deepEqual(h.phases(),[1,2]);
 h.dispose();h.send('pointerdown');h.send('pointerup');assert.deepEqual(h.phases(),[1,2]);
});

test('コンボのスキップはボタンで押し始めて離したときだけ',()=>{
 const h=harness();
 h.send('pointerup',1,100,320);h.send('pointerdown',1,100,320);h.send('pointerup');
 assert.equal(h.skips(),0);assert.deepEqual(h.events,[]);
 h.send('pointerdown');h.send('pointerup',1,100,320);assert.deepEqual(h.phases(),[1,3]);
 h.send('pointerdown',1,100,320);h.send('pointerup',1,100,320);assert.equal(h.skips(),1);
});

test('段切替中は枠と再切替を除き、PCキー・リモートキーを通常どおり解決する',()=>{
 for(const rows of [1,2])for(const page of [0,1])for(const page_frame of [1,3,5]){
  for(const [action,code] of Object.entries(defaultBattleKeys)){
   for(const bindings of [defaultBattleKeys,{[action]:code}]){
    const resolve=frame=>battleKeyAction(code,bindings,{rows,page,page_frame:frame});
    if(action.startsWith('slot')||action==='page')assert.equal(resolve(page_frame),null,code);
    else assert.deepEqual(resolve(page_frame),resolve(0),code);
   }
  }
 }
});
