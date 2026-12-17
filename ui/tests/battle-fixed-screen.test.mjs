import assert from 'node:assert/strict';
import test from 'node:test';
import {fixedBattleScreen,readBattleSettings,saveBattleSettings} from '../battle-settings.js';
import {battleContentBox,battlePlanePoint,battleViewportWidth,fixedBattleContent} from '../battle-view.js';
import {bindBattleHudPointer} from '../battle-screen.js';

test('設定保存には独立の安全な整数寸法だけを使用し、古い保存は自動を維持',()=>{
 const values=new Map();const previous=globalThis.localStorage;
 globalThis.localStorage={setItem:(k,v)=>values.set(k,v),getItem:k=>values.get(k)??null};
 try{
  assert.deepEqual(readBattleSettings(),{fastMotion:true,fixedScreen:null});
  saveBattleSettings({fastMotion:false});assert.deepEqual(readBattleSettings(),{fastMotion:false,fixedScreen:null});
  saveBattleSettings({fastMotion:false,fixedScreen:{width:1200,height:420}});
  assert.deepEqual(readBattleSettings(),{fastMotion:false,fixedScreen:{width:1200,height:420}});
  for(const [width,height] of [[959,420],[960,319],[1800,2161],[1800,720.1],['1200',640],[NaN,640],[3841,640]])
   assert.equal(fixedBattleScreen({width,height}),null);
 }finally{globalThis.localStorage=previous;}
});

test('固定高さで表示境界が変わり、異なる拡大率でも同じ点に戻り、黒帯は入力なし',()=>{
 const a={width:1200,height:840},b={...a,height:480};
 for(const [size,expected] of [[a,[0,100,1200,640]],[b,[150,0,900,480]]]){
  const plane=fixedBattleContent(size.width,size.height);
  assert.deepEqual(Object.values(plane),expected);
  for(const host of [{left:20,top:20,width:480,height:336},{left:30,top:10,width:1200,height:840}]){
   const box=battleContentBox(size,host,plane);
   assert.deepEqual(battlePlanePoint(box.left+box.width/4,box.top+box.height/2,box,size.width,true),{x:300,y:320});
   assert.equal(battlePlanePoint(box.left+box.width,box.top+box.height/2,box,size.width,true),null);
   assert.equal(battlePlanePoint(box.left+box.width/2,box.top-.001,box,size.width,true),null);
  }
 }
 assert.notEqual(battleViewportWidth('auto',1600,640),battleViewportWidth('auto',960,640));
});

test('余白のクリックは操作なし、押したまま余白へ出る場合は盤面での押下をキャンセル',()=>{
 const listeners=new Map(),captured=[],out=[];
 const node={addEventListener:(n,f)=>listeners.set(n,f),removeEventListener:n=>listeners.delete(n),setPointerCapture:i=>captured.push(i)};
 const input=bindBattleHudPointer(node,{mode:()=> 'battle',point:event=>event.inside?{x:100,y:200}:null,combo:()=>false,skip:()=>assert.fail(),emit:(...args)=>out.push(args)});
 const fire=(type,inside)=>listeners.get(type)({type,pointerId:1,button:0,inside,preventDefault(){}});
 fire('pointerdown',false);fire('pointerup',false);
 assert.deepEqual(out,[]);assert.deepEqual(captured,[]);
 fire('pointerdown',true);fire('pointerup',false);
 assert.deepEqual(out,[[1,{x:100,y:200}],[3,{x:100,y:200}]]);
 input.dispose();
});
