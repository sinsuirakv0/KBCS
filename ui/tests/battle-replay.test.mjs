import test from 'node:test';
import assert from 'node:assert/strict';
import {createBattleReplayRecorder,parseBattleReplay,assertReplayCheckpoint,replayBoot,replayWireValue} from '../battle-replay-format.js';
import {battleReplayStartUrl,createReplayDriver} from '../battle-replay.js';
const identity={schemaVersion:1,engine:'a'.repeat(64),buildId:'jp-input-test',dataRevision:'c'.repeat(40),dataVersion:'16.1.0',region:'jp',surface:'desktop'};
const cp=(frame=0,displayTick=0,seed=1572,digest='0011223344556677')=>({version:1,frame,displayTick,seed,digest});
const view={paused:false,fps:30,tempo:0,aspect:'20:9',large:false,width:1422,leftInset:0,rightInset:0,cheatsOpen:false,tab:'battle-tools-action'};
const scene={session:'private-session',width:5200,background:8,castle:170,castleSet:3,enemyCastle:null,center:760,zoom:1,viewportWidth:1422};
const snapshot={
 version:'16.1.0',buildId:identity.buildId,seed:1572,map:{key:'S352',name:'見本'},stage:{index:0,source:'Data/stageRS352_00.csv'},
 crown:1,formation:{format:'kbcs-formation',schemaVersion:1,slots:[{unitId:791,form:1,level:60},...Array(9).fill(null)]},
 items:{rich:true,computer:true},speed:1,fixedMoney:null,cheats:0,
};
const config=Object.fromEntries('worker_level wallet_level attack_level charge_level chapter income_treasure wallet_treasure charge_treasure speed_treasure income_combo wallet_combo charge_combo charge_start_combo items speed fixed_money'.split(' ').map(k=>[k,0]));
Object.assign(config,{costs:Array(10).fill(0),present:Array(10).fill(0),blocked:Array(10).fill(0),viewport_width:1422});
const state=Object.fromEntries('frame page page_frame page_direction paused money worker cannon holding hold_frames pointer_down pointer_x pointer_y guard items_on request_slot request_cannon ui_frame speed_mode wallet_flash description_item description_wait start_x start_y gesture page_step request_action bgm_level se_level vibration_on info_mode info_slot hud_frame'.split(' ').map(k=>[k,0]));
Object.assign(state,{intro:12,rows:2,saved_rows:2,pending_control:-1});
const boot=replayBoot({snapshot,config,state,scene},view);
const frame={session:'private-session',input:{ticks:1,control:0,x:0,y:0,phase:0},scene,cheats:0,skipCombos:false,compact:true,phoneStats:{clock:16}};
const key={session:'private-session',control:1004,cheats:0};
async function example(){
 const recorder=createBattleReplayRecorder(identity,boot,cp());
 let resolveFirst;
 const first=new Promise(resolve=>{resolveFirst=resolve;});
 recorder.watch('frame',frame,first,view);
 recorder.watch('input',key,Promise.resolve({replayCheckpoint:cp(1,1,18,'6011223344556677')}),view);
 recorder.watch('view',{kind:'move',x:42,y:16},undefined,view);
 resolveFirst({replayCheckpoint:cp(1,1,18)});
 return parseBattleReplay(await recorder.file(),identity);
}
test('操作を応答の順序ではなく投入順で保存し、セッション・時刻を持ち出さない',async()=>{
 const file=await example();
 assert.deepEqual(file.calls.map(item=>item.op),['frame','input','view']);
 assert.deepEqual(file.calls.map(item=>item.before),[[0,0],[1,1],[1,1]]);
 assert.ok(!JSON.stringify(file).includes('private-session')&&!JSON.stringify(file).includes('phoneStats'));
 const used=replayWireValue('frame',file.calls[0].value,'second',identity);
 assert.equal(used.session,'second');assert.equal(used.scene.session,'second');assert.equal(used.input.ticks,1);
 assert.match(battleReplayStartUrl({identity,mode:'record'},true),/^\/api\/battle-session\?local=1&replay=record&engine=/);
});
test('版、操作種別、順序、始点、座標、未知項目、負数を再生前に拒否する',async()=>{
 const original=await example();
 const invalid=[
  f=>f.schemaVersion=2,f=>f.kind='kbcs-battle-plan',f=>f.calls[0].value.input.ticks=31,
  f=>f.calls[1].before=[0,0],f=>f.calls[1].seq=2,f=>f.calls[1].value.control=3777,
  f=>f.boot.state.guard=1,f=>f.boot.state.intro=40,f=>f.boot.snapshot.seed=0,
  f=>f.calls[0].value.scene.zoom=-1,f=>f.calls[0].value.__foo=1,f=>f.calls[0].after.seed='17',
  f=>f.calls[1].after.displayTick=0,f=>f.calls[2].after.seed=255,f=>f.boot.snapshot.stage.source='../../outside.csv',
  f=>f.calls[0].value.inspection=[{side:0,group:'anything'}],f=>f.calls[1].value.x=10,
  f=>Object.defineProperty(f.boot.snapshot.formation,'__proto__',{enumerable:true,value:{evil:true}}),
 ];
 for(const breakIt of invalid){const copy=structuredClone(original);breakIt(copy);assert.throws(()=>parseBattleReplay(JSON.stringify(copy),identity));}
 for(const key of ['engine','buildId','surface','region'])assert.throws(()=>parseBattleReplay(JSON.stringify(original),{...identity,[key]:'z'}));
});
test('最初の不一致を止め、合格した応答だけを表示する',async()=>{
 const file=await example(),played=[],errors=[],controller=new AbortController();
 const player=createReplayDriver({file,signal:controller.signal,
  async record(call){return {replayCheckpoint:call.seq===1?cp(1,1,60):call.after};},
  async render(call){played.push(call.seq);},failed:e=>errors.push(e),finished:()=>{},
 });
 await player.run(file.initial);assert.equal(player.done,true);assert.deepEqual(played,[0]);assert.equal(errors.length,1);
 assert.match(errors[0].message,/操作 2.*seed/);
 assert.throws(()=>assertReplayCheckpoint(cp(0,0,1572,'9091223344556677'),file.initial),/digest/);
});
test('待機・1操作再生・取消を混同しない',async()=>{
 const file=await example(),played=[],errors=[],controller=new AbortController();
 let stepped;const stepDone=new Promise(resolve=>{stepped=resolve;});
 const player=createReplayDriver({file,signal:controller.signal,record:op=>({replayCheckpoint:op.after}),
  render:op=>{played.push(op.seq);stepped();},failed:e=>errors.push(e),finished:()=>{},
 });
 player.pause(true);
 const run=player.run(file.initial);
 assert.deepEqual(played,[]);
 player.step();await stepDone;controller.abort();await run;
 assert.deepEqual(played,[0]);assert.deepEqual(errors,[]);
});
test('途中の通信失敗後も最後に確認した操作まで保存できる',async()=>{
 const recorder=createBattleReplayRecorder(identity,boot,cp());
 recorder.watch('frame',frame,{replayCheckpoint:cp(1,1)},view);
 recorder.watch('input',key,Promise.reject(new Error('切断')),view);
 assert.equal(parseBattleReplay(await recorder.file()).calls.length,1);
});


test('5,120操作を無言で省略せず同じ順序で再生する',async()=>{
 const recorder=createBattleReplayRecorder(identity,boot,cp());
 for(let i=0;i<5120;i++)recorder.watch('input',key,{replayCheckpoint:cp(0,0,1572,(1+i).toString(16).padStart(16,'0'))},view);
 const file=parseBattleReplay(await recorder.file(),identity);
 assert.equal(file.calls.length,5120);
 let index=0,error;
 const controller=new AbortController();
 const player=createReplayDriver({file,signal:controller.signal,
  record:(entry)=>({replayCheckpoint:entry.after}),render(entry){assert.equal(entry.seq,index++);},
  failed:e=>{error=e;},finished:()=>{},
 });
 await player.run(file.initial);
 assert.ifError(error);assert.equal(index,5120);assert.equal(file.calls.at(-1).after.digest,'0000000000001400');
});
test('同時に並んだ65,001件は、上限通知と有効な65,000件の部分保存を行う',async()=>{
 let failure;const recorder=createBattleReplayRecorder(identity,boot,cp(),e=>{if(e)failure=e;});
 for(let i=0;i<=65000;i++)recorder.watch('view',undefined,undefined,view);
 recorder.markFinished();
 const replay=parseBattleReplay(await recorder.file(),identity);
 assert.match(failure.message,/65,000操作の上限/);
 assert.equal(replay.complete,false);
 assert.equal(replay.calls.length,65000);
 assert.equal(replay.calls.at(-1).seq,64999);
});

test('固定編成の出撃種別を記録し、自由編成JSONとの混同を防ぐ',async()=>{
 const bootFixed=replayBoot({snapshot:{...snapshot,formationMode:'fixed'},config,state,scene},view);
 const recorder=createBattleReplayRecorder(identity,bootFixed,cp());
 recorder.watch('input',key,{replayCheckpoint:cp()},view);
 const file=parseBattleReplay(await recorder.file(),identity);
 assert.equal(file.boot.snapshot.formationMode,'fixed');
 assert.ok(!Object.hasOwn(boot.snapshot,'formationMode'));
 file.boot.snapshot.formationMode='free';
 assert.throws(()=>parseBattleReplay(JSON.stringify(file),identity),/編成モード/);
});

test('固定内部画面は高さを保存し、途中変更と端末側の余白情報を拒否する',async()=>{
 const base=await example(),fixed={...view,height:860};
 base.boot.view=fixed;for(const item of base.calls)item.view={...fixed};
 assert.equal(parseBattleReplay(JSON.stringify(base)).boot.view.height,860);
 for(const invalid of [
  f=>f.boot.view.height=0,
  f=>f.boot.scene.safeLeft=1,
  f=>f.calls[0].value.scene.safeLeft=30,
  f=>f.calls[1].view.height=840,
  f=>delete f.calls[2].view.height,
  f=>f.calls[1].view.width=1400,
  f=>f.calls[1].view.rightInset=2,
 ]){
  const changed=structuredClone(base);invalid(changed);
  assert.throws(()=>parseBattleReplay(JSON.stringify(changed)),/固定|高さ|範囲/);
 }
});

test('戦闘詳細とEX選択の開閉を戦闘処理なしで往復し、未知の表示値は拒否',async()=>{
 const record=createBattleReplayRecorder(identity,boot,cp());
 const expanded={...view,detail:{tab:'actor',open:true,selected:72},exFocus:1};
 const closed={...view,detail:{tab:'stage',open:false,selected:72},exFocus:2};
 record.watch('view',undefined,undefined,expanded);
 record.watch('view',undefined,undefined,closed);
 const file=parseBattleReplay(await record.file(),identity);
 const seen=[],updates=[],errors=[];
 const driver=createReplayDriver({file,signal:new AbortController().signal,record:call=>updates.push(call),
  render:call=>seen.push(call.view),failed:error=>errors.push(error),finished:()=>{}});
 await driver.run(file.initial);
 assert.deepEqual(seen,[expanded,closed]);assert.deepEqual(updates,[]);assert.deepEqual(errors,[]);
 for(const inval of [
  f=>f.calls[0].view.detail.tab='autoplay',
  f=>f.calls[0].view.detail.open=1,
  f=>f.calls[1].view.detail.selected=-1,
  f=>f.calls[1].view.exFocus=3,
 ]){const altered=structuredClone(file);inval(altered);assert.throws(()=>parseBattleReplay(JSON.stringify(altered),identity));}
});

test('背景なしの出撃許可は完全リプレイにだけ引き継ぎ、画像名は厳密に照合する',async()=>{
 const backgroundless=replayBoot({snapshot:{...snapshot,omitBackgroundAsset:'Image/bg185.png'},config,state,scene:{...scene,background:185}},view);
 const record=createBattleReplayRecorder(identity,backgroundless,cp());
 record.watch('input',key,{replayCheckpoint:cp()},view);
 const file=parseBattleReplay(await record.file(),identity);
 assert.equal(file.boot.snapshot.omitBackgroundAsset,'Image/bg185.png');
 assert.equal(file.boot.scene.background,185);
 assert.ok(!Object.hasOwn(boot.snapshot,'omitBackgroundAsset'));
 for(const bad of [true,null,'Image/rc185.png','Image/../../bg185.png','https://example.com/bg185.png','Image/bg185.png?changed=1']){
  const copy=structuredClone(file);copy.boot.snapshot.omitBackgroundAsset=bad;
  assert.throws(()=>parseBattleReplay(JSON.stringify(copy),identity),/欠損背景/);
 }
});
