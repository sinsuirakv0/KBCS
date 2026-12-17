import test from 'node:test';
import assert from 'node:assert/strict';
import {activeExPrompt,acceptedEx,exStageSettings} from '../battle-ex.js';
const runtime=(choice=1,phase=3)=>({
 result:{mode:1},receipt:{mode:1},ending:{phase:7},ex:{source:2,mapIndex:47,stage:0},
 exPrompt:{layout:{phase,choice,resolvedSeed:3274039776},handoffSeed:2909183223,message:'EX'},
});
const state={request_action:302,items_on:0b111111,speed_mode:2};
test('勝利・当選時だけ二択を表示し、閉じたら再表示しない',()=>{
 for(const phase of [0,1,2]){
  const r=runtime(0,phase);
  assert.equal(activeExPrompt(r),r.exPrompt);
  assert.equal(acceptedEx(r,state),null);
  assert.equal(activeExPrompt({...r,ex:{source:0}}),null);
  assert.equal(activeExPrompt({...r,result:{mode:2}}),null);
  assert.equal(activeExPrompt({...r,ending:{phase:8}}),null);
 }
 assert.equal(activeExPrompt(runtime()),null);
 assert.equal(activeExPrompt(runtime(2)),null);
});
test('承認して暗転完了したときだけ、抽選直後ではなく遷移時の乱数で次戦へ',()=>{
 const r=runtime(),target=acceptedEx(r,state);
 assert.deepEqual(target,{map:'EX047',stage:0,seed:2909183223,speedup:true,speed:3});
 assert.equal(acceptedEx(r,{...state,request_action:0}),null);
 assert.equal(acceptedEx(runtime(2),state),null);
 for(const invalid of [{receipt:null},{result:{mode:2}},{ending:{phase:6}},{ex:{source:0}},
     {ex:{source:2,mapIndex:1000,stage:0}},{ex:{source:1,mapIndex:0,stage:100}}])
  assert.equal(acceptedEx({...r,...invalid},state),null);
 for(const seed of [0,-1,0x100000000,NaN,undefined])
  assert.equal(acceptedEx({...r,exPrompt:{...r.exPrompt,handoffSeed:seed}},state),null);
 const direct=acceptedEx({...r,ex:{source:1,mapIndex:72,stage:0}},{...state,items_on:0});
 assert.equal(direct.map,'EX072');
 assert.equal(direct.speedup,false);
});
test('アイテムはスピードアップだけ。別DBや未収録のマップ・面では出撃しない',()=>{
 const target=acceptedEx(runtime(),state),previous={buildId:'a',version:'16.1.0'};
 const detail={buildId:'a',gameVersion:'16.1.0',maps:[{key:'EX047',series:'EX'}],
  stages:[{map:'EX047',index:0,musicTracks:[{id:7}]}],musicCatalog:{tracks:{7:{loop:false}}}};
 const entry=exStageSettings(target,detail,previous);
 assert.deepEqual(entry.items,{speedup:true});
 assert.equal(entry.crown,1);
 assert.equal(entry.speed,3);
 assert.equal(entry.stage.musicTracks[0].loop,false);
 assert.equal(exStageSettings({...target,speedup:false},detail,previous).speed,1);
 for(const mismatch of [{gameVersion:'16.0.4'},{buildId:'b'},{maps:[]},{stages:[]},
     {maps:[{key:'EX047',series:'S'}]},{stages:[{map:'EX047',index:1}]}])
  assert.throws(()=>exStageSettings(target,{...detail,...mismatch},previous));
});
