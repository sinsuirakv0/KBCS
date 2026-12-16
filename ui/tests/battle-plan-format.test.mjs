import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applyBattlePlan,battlePlanLimit,battlePlanMaxEntries,battlePlanMaxFrame,makeBattlePlan,parseBattlePlan,
} from '../battle-plan-format.js';

function snapshot(){
  const slots=Array(10).fill(null);
  slots[0]={unitId:0,form:0,level:30,plus:10,talents:{2:5,3:8},orbs:[101,102]};
  slots[9]={unitId:880,form:3,level:60,plus:0};
  return {schemaVersion:1,version:'v-test',buildId:'build-1',map:{key:'EX007',name:'試験マップ'},
    stage:{map:'EX007',name:'水門',index:0,variants:[{source:'variant-1'},{source:'variant-2'}],patternSource:'variant-1'},crown:2,
    formationId:2,formationRevision:4,formation:{format:'kbcs-formation',schemaVersion:1,region:'jp',name:'編成',
      slotName:'試験用',slots,cannon:{id:0,level:5},profile:{schemaVersion:1,facilities:{worker:{level:11,plus:3}},treasures:{A:50,B:60}}},
    items:{speedup:true,computer:true},fixedMoney:0,speed:2,seed:1,frame:0};
}
function history(){
  return {initialSeed:0xffffffff,truncated:false,planned:2,processed:2,rejected:1,cheats:0,
    events:[{frame:0,slot:9,source:'manual',kind:'summon',count:3},
      {frame:0,slot:0,source:'computer',kind:'deploy',count:1},
      {frame:0,slot:0,source:'plan',kind:'deploy',count:1},
      {frame:35,slot:9,source:'manual',kind:'deploy',count:1}]};
}
const plan=()=>makeBattlePlan(snapshot(),history());
const parse=value=>parseBattlePlan(JSON.stringify(value));

test('戦闘JSON：同一Fと1入力の複数生産を維持し、自動生産は履歴だけに残す',()=>{
  const current=snapshot(),actual=history();
  const original=structuredClone(current),raw=structuredClone(actual);
  const value=makeBattlePlan(current,actual);
  assert.equal(value.initialSeed,4294967295);
  assert.deepEqual(value.commands,[{frame:0,slot:9},{frame:0,slot:0},{frame:35,slot:9}]);
  assert.deepEqual(value.events,actual.events);
  assert.equal(value.history.rejected,1);
  assert.equal(value.formation.name,'試験用');
  assert.deepEqual(value.formation.slots[0],{unitId:0,form:0});
  assert.deepEqual(parseBattlePlan('\uFEFF'+JSON.stringify(value)),value);
  const next=applyBattlePlan(current,value);
  assert.deepEqual(next,{...current,seed:4294967295,battleOrders:value.commands});
  value.commands[0].slot=0;
  value.events[0].count=100;
  value.formation.slots[0].unitId=44;
  assert.equal(next.battleOrders[0].slot,9);
  assert.deepEqual(current,original);
  assert.deepEqual(actual,raw);
});

test('戦闘JSON：外部入力はcommandsだけを採用し、任意の履歴に上書きさせない',()=>{
  const current=snapshot(),value=plan();
  const commands=[{frame:1,slot:0},{frame:1,slot:9},{frame:battlePlanMaxFrame,slot:0}];
  value.commands=commands;
  assert.deepEqual(applyBattlePlan(current,parse(value)).battleOrders,commands);
  delete value.history;
  delete value.events;
  const read=parse(value);
  assert.deepEqual(read.events,[]);
  assert.equal(read.history.truncated,false);
  assert.deepEqual(applyBattlePlan(current,read).battleOrders,commands);
  const empty=makeBattlePlan(current,{initialSeed:1,events:[],truncated:false,planned:0,processed:0,rejected:0,cheats:0});
  assert.deepEqual(empty.commands,[]);
  const basic={...current,stage:{map:'EX007',name:'通常',index:3},items:{},speed:1,fixedMoney:null};
  const plain=makeBattlePlan(basic,{...history(),events:[]});
  assert.equal(plain.stage.patternSource,null);
  assert.equal(plain.fixedMoney,null);
  assert.deepEqual(applyBattlePlan(basic,plain).battleOrders,[]);
});
test('戦闘JSON：DB、マップ、パターン、編成の保存版・全枠、アイテム、速度と資金を都度照合する',()=>{
  const changes=[
    [s=>s.version='v-next',/DB/],[s=>s.buildId='next',/ビルド/],
    [s=>s.map.key=s.stage.map='EX000',/マップ/],[s=>s.stage.index=1,/ステージ/],
    [s=>s.stage.patternSource='variant-2',/パターン/],[s=>s.crown=1,/冠/],
    [s=>s.formationId=3,/編成ID/],[s=>s.formationRevision=5,/保存版/],
    [s=>s.formation.slots[0].unitId=1,/枠1/],[s=>s.formation.slots[9].form=1,/枠10/],
    [s=>s.formation.slots[3]={unitId:13,form:1},/枠4/],[s=>s.items.sniper=true,/アイテム/],
    [s=>s.speed=3,/速度/],[s=>s.fixedMoney=null,/固定所持金/],[s=>s.fixedMoney=25,/固定所持金/],
  ];
  for(const [change,error] of changes){
    const current=snapshot(),value=plan();
    change(current);
    assert.throws(()=>applyBattlePlan(current,value),error);
    assert.equal(current.seed,1);
    assert.ok(!Object.hasOwn(current,'battleOrders'));
  }
  const unset=snapshot();
  delete unset.stage.patternSource;
  assert.throws(()=>makeBattlePlan(unset,history()),/出現パターン/);
});

test('戦闘JSON：範囲外、空き枠、未対応項目、履歴の型・順序違反を読込時と適用時に拒否',()=>{
  const invalid=[
    p=>p.schemaVersion=3,p=>p.kind='other',p=>p.initialSeed=0,p=>p.initialSeed=-1,p=>p.initialSeed=4294967296,
    p=>p.initialSeed='1',p=>p.commands=null,p=>delete p.commands,p=>p.commands[0].frame=1,
    p=>p.commands[0].frame=-1,p=>p.commands[2].frame=1000001,p=>p.commands[0].slot=1,p=>p.commands[0].slot=10,
    p=>p.commands[0].slot=-1,p=>p.commands[0].slot=0.5,p=>p.commands[0].times=3,p=>p.formation.slots.pop(),
    p=>p.formation.slots[0].form=4,p=>p.formation.slots[0].unitId=-1,p=>p.formation.revision=0,p=>delete p.formation.fingerprint,p=>p.formation.fingerprint='bad',
    p=>p.fixedMoney=10000001,p=>p.speed=1,p=>p.items.radar=0,p=>p.stage.crown=0,p=>p.stage.index=-1,
    p=>p.events[0].source='auto',p=>p.events[0].kind='other',p=>p.events[0].count=0,
    p=>p.events[0].frame=2,p=>p.history.truncated='yes',p=>p.history.cheats=-1,p=>p.extra=true,
    p=>p.history.cheats=32,p=>p.history.planned=4097,p=>p.history.processed=3,p=>p.history.rejected=3,
  ];
  for(const change of invalid){
    const value=plan();change(value);
    assert.throws(()=>parse(value),Error,String(change));
    assert.throws(()=>applyBattlePlan(snapshot(),value),Error,String(change));
  }
  assert.throws(()=>parseBattlePlan('['),/構文/);
});

test('戦闘JSON v2：同一Fの砲・生産・切替を往復し、自動発射は再入力しない',()=>{
  const current=snapshot();current.items.sniper=true;
  const events=[
    {frame:0,kind:'sniper',source:'manual',count:1},
    {frame:0,kind:'deploy',slot:0,source:'plan',count:1},
    {frame:0,kind:'cannon',source:'plan',count:1},
    {frame:2,kind:'sniper',source:'plan',count:1},
    {frame:1000000,kind:'cannon',source:'computer',count:1},
  ];
  const value=makeBattlePlan(current,{...history(),events});
  assert.equal(value.schemaVersion,2);
  assert.deepEqual(parse(value).events,events);
  const commands=[{frame:0,action:'sniper'},{frame:0,slot:0},{frame:0,action:'cannon'},{frame:2,action:'sniper'}];
  assert.deepEqual(value.commands,commands);
  assert.deepEqual(applyBattlePlan(current,parse(value)),{...current,seed:4294967295,battleOrders:commands,battleOrdersVersion:2});
  assert.throws(()=>parse({...value,schemaVersion:1}),/v2/);
  assert.throws(()=>parse({...value,items:{...value.items,sniper:false}}),/スニャイパー/);
  for(const change of [
    v=>v.commands[0].action='other',v=>v.commands[0].action=7,v=>v.commands[0].action=null,
    v=>v.commands[0].slot=0,v=>v.commands[0].enabled=true,v=>v.commands[0].frame=1,
    v=>v.commands[2].frame=1000001,v=>v.commands[3].frame=-1,v=>v.commands[3].frame=1.2,
    v=>v.events[0].count=2,v=>v.events[0].slot=0,v=>v.events[0].source='computer',
  ]){
    const other=structuredClone(value);change(other);
    assert.throws(()=>parse(other),Error,String(change));
    assert.throws(()=>applyBattlePlan(current,other),Error,String(change));
  }
  assert.equal(plan().schemaVersion,1);
});

test('戦闘JSON v2：編成の内容照合を明示した時だけ別の保存先を許す',()=>{
  const value={...plan(),schemaVersion:2},current=snapshot();
  current.formationId=12;current.formationRevision=23;
  assert.throws(()=>applyBattlePlan(current,value),/編成ID/);
  value.formation.match='content';
  assert.equal(applyBattlePlan(current,parse(value)).formationId,12);
  assert.equal(applyBattlePlan(current,parse(value)).formationRevision,23);
  assert.throws(()=>parse({...value,schemaVersion:1}));
  assert.throws(()=>parse({...value,formation:{...value.formation,match:'skip'}}));
  for(const mutate of [
    s=>s.buildId='other',s=>s.stage.index++,s=>s.stage.patternSource='other',s=>s.crown++,
    s=>s.formation.slots.reverse(),s=>s.formation.slots[0].level++,s=>s.formation.slots[0].talents[2]++,
    s=>s.formation.cannon.id++,s=>s.formation.profile.treasures.B++,s=>s.items.rich=true,s=>s.speed=3,
  ]){
    const other=structuredClone(current);mutate(other);
    assert.throws(()=>applyBattlePlan(other,value),/一致/);
  }
});
test('戦闘JSON：各4096件とUTF-8 1 MiBの境界。超過分を切り捨てない',()=>{
  const event={frame:1000000,slot:9,source:'manual',kind:'deploy',count:1};
  const value=makeBattlePlan(snapshot(),{...history(),events:Array(battlePlanMaxEntries).fill(event),truncated:true});
  assert.equal(value.commands.length,4096);
  const raw=JSON.stringify(value);
  const atLimit=raw+' '.repeat(battlePlanLimit-new TextEncoder().encode(raw).length);
  assert.equal(parseBattlePlan(atLimit).events.length,4096);
  assert.throws(()=>parseBattlePlan(atLimit+' '),/1 MiB/);
  assert.throws(()=>parse({...value,commands:[...value.commands,value.commands[0]]}),/4096/);
  assert.throws(()=>parse({...value,events:[...value.events,event]}),/4096/);
  assert.throws(()=>makeBattlePlan(snapshot(),{...history(),events:[...value.events,event]}),/4096/);
});

test('戦闘JSON：編成全体の識別値はオブジェクトの順序に依存せず、同じIDの別編成を照合できる',()=>{
  const value=plan(),current=snapshot();
  const reorder=object=>Object.fromEntries(Object.entries(object).reverse());
  current.formation=reorder(current.formation);
  current.formation.profile.treasures=reorder(current.formation.profile.treasures);
  assert.match(value.formation.fingerprint,/^fnv1a64:[0-9a-f]{16}$/);
  assert.equal(makeBattlePlan(current,history()).formation.fingerprint,value.formation.fingerprint);
  assert.doesNotThrow(()=>applyBattlePlan(current,value));
  for(const change of [
    f=>f.slots[0].level++,f=>f.slots[0].plus++,f=>f.slots[0].talents[2]++,f=>f.slots[0].orbs.reverse(),
    f=>f.cannon.level++,f=>f.profile.facilities.worker.plus++,f=>f.profile.treasures.A++,
  ]){
    const other=snapshot();
    change(other.formation);
    assert.throws(()=>applyBattlePlan(other,value),/編成内容/);
  }
  for(const change of [s=>s.schemaVersion=2,s=>s.formation.format='other',s=>s.formation.schemaVersion=2,
    s=>s.stage.map='wrong',s=>s.stage.map=s.map.key=123,s=>s.formationId='2']){
    const other=snapshot();
    change(other);
    assert.throws(()=>makeBattlePlan(other,history()));
  }
});

test('チャレンジバトルの旧JSONで禁止アイテムを復活させず、未装備の通常命令は維持する',()=>{
  const old=plan();
  old.stage.mapKey='M000';
  const current=snapshot();
  current.map.key=current.stage.map='M000';
  current.items={};
  current.speed=1;
  assert.throws(()=>parse(old),/チャレンジバトル/);
  assert.throws(()=>applyBattlePlan(current,old),/チャレンジバトル/);
  old.items=Object.fromEntries(Object.keys(old.items).map(key=>[key,false]));
  old.speed=1;
  const accepted=applyBattlePlan(current,parse(old));
  assert.deepEqual(accepted.battleOrders,old.commands);
  old.schemaVersion=2;
  old.commands=[{frame:7,action:'sniper'}];
  assert.throws(()=>parse(old),/スニャイパー/);
});
