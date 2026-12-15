import assert from 'node:assert/strict';
import test from 'node:test';
import catalog from '../settings-catalog.js';
import {automaticActionTargets} from '../damage-calculator.js';
import {battlePrecisionReasons} from '../effect-support.js';
import {prepareEnemyStatistics,calculateEnemyStats,stageEnemySettings,stageEnemyDetailUrl,
  readEnemySettings,writeEnemySettings,enemyCrystals} from '../native-enemy-statistics.js';
import {defaultEnemySettings} from '../src/shared/game/enemy-stats.js';
import {readPageParams} from '../native-state.js';

test('謎のお面は該当章のみ。ステージ、敵詳細と攻撃範囲の入力を共通化する',()=>{
  const profile={...defaultEnemySettings,god1:50,god2:37,god3:25};
  const spawn={health:100,attack:100};
  assert.deepEqual(enemyCrystals(profile),[600,1500,500,370,250]);
  for(const [mode,expected] of [[3,[1000,1000,1000]],[7,[500,1000,1000]],[8,[1000,370,1000]],[9,[1000,1000,250]]]){
    const map={nativeMode:mode,stars:[100,150]};
    const stage=stageEnemySettings(spawn,map,2,profile);
    assert.equal(stage.nativeCrown,mode===3?150:100);
    assert.deepEqual(enemyCrystals(stage).slice(2),expected);
    const url=stageEnemyDetailUrl({id:419,star:3},spawn,map,2);
    const linked=readEnemySettings(new URL(url,'https://example.invalid').searchParams,profile);
    assert.deepEqual(enemyCrystals(linked),enemyCrystals(stage));
    const saved=writeEnemySettings(new URLSearchParams(),linked);
    assert.deepEqual(enemyCrystals(readEnemySettings(saved,profile)),enemyCrystals(stage));
  }
  assert.equal(profile.god2,37);
});

test('ステージから敵詳細を開き直すときだけ新しい章条件を受け渡す',t=>{
  const old={location:globalThis.location,sessionStorage:globalThis.sessionStorage,history:globalThis.history};
  t.after(()=>Object.assign(globalThis,old));
  globalThis.history={replaceState(){}};
  globalThis.sessionStorage={getItem:()=>'?nativeMode=7',setItem(){}};
  globalThis.location=new URL('kbcs://localhost/pages/tunit-detail/?id=419&health=100&attack=100&nativeCrown=100&nativeMode=8');
  assert.equal(readPageParams('enemy-detail').get('nativeMode'),'8');
  globalThis.location.searchParams.delete('nativeMode');
  assert.equal(readPageParams('enemy-detail').has('nativeMode'),false);
});

test('盾を体力やクリスタルとは別行でネイティブへ渡し、行→冠の結果を返す',async t=>{
  const old=globalThis.fetch;
  t.after(()=>{globalThis.fetch=old;});
  const enemy={id:560,hp:100,star:0,attributes:[],attacks:[100],abilityHits:[true],
    abilities:[{key:'aku-shield',hp:1666666}],attackCycle:30,foreswings:[10]};
  const settings={...defaultEnemySettings,health:120,attack:125,nativeCrown:150};
  let calls=0;
  globalThis.fetch=async(url,options)=>{
    calls++;
    assert.equal(url,'/api/calculate');
    const {enemyStats}=JSON.parse(options.body);
    assert.equal(enemyStats.length,3);
    assert.deepEqual(enemyStats[2],{shieldBase:1666666,rowPercent:120,crownPercent:150,chapterRate:-1});
    return {ok:true,json:async()=>({ruleset:catalog.versionCode,abi:5,enemyStats:[
      {stages:[120,180,180]},{stages:[125,187,187]},{stages:[1999999,2999998,2999998]},
    ]})};
  };
  await prepareEnemyStatistics([{enemy,settings},{enemy,settings}]);
  const result=calculateEnemyStats(enemy,settings);
  assert.deepEqual([result.hp,result.attack,result.shield],[180,187,2999998]);
  assert.equal(calls,1);
});

test('固定編成の自動設定と特殊マップの補正は未対応範囲を区別する',()=>{
  const reasons=battlePrecisionReasons([{domain:'fixedFormation',id:37000},{domain:'roguelike',id:36030}],{});
  assert.match(reasons[0],/固定編成.*選んだ編成.*砲・施設/);
  assert.match(reasons[1],/特殊マップ.*取得済み.*自動獲得/);
  assert.deepEqual(battlePrecisionReasons([],{}),[]);
});

test('日本編の通常盾だけ章補正を渡し、ゾンビ面・手動倍率と混ぜない',async t=>{
  const old=globalThis.fetch;
  t.after(()=>{globalThis.fetch=old;});
  const enemy={id:552,hp:100,star:0,attributes:[],attacks:[100],abilityHits:[true],
    abilities:[{key:'aku-shield',hp:4500}],attackCycle:30,foreswings:[10]};
  const spawn={health:150,attack:150};
  const stage=(series)=>({series,number:1,nativeMode:1,stars:[100]});
  const normal=stageEnemySettings(spawn,stage('EOC'),1,defaultEnemySettings);
  const zombie=stageEnemySettings(spawn,stage('EOCZ'),1,defaultEnemySettings);
  const url=stageEnemyDetailUrl(enemy,spawn,stage('EOC'),1);
  const linked=readEnemySettings(new URL(url,'https://example.invalid').searchParams);
  let seen=[];
  globalThis.fetch=async(url,options)=>{
    const {enemyStats}=JSON.parse(options.body);
    seen.push(...enemyStats.filter(row=>'shieldBase' in row).map(row=>row.chapterRate));
    return {ok:true,json:async()=>({ruleset:catalog.versionCode,abi:5,
      enemyStats:enemyStats.map(()=>({stages:[1,1,1]}))})};
  };
  await prepareEnemyStatistics([normal,zombie,linked,{...linked,health:125}].map(settings=>({enemy,settings})));
  assert.deepEqual(seen,[5,-1,-1]);
});

test('同じ敵IDでも数値の違うデータを前の計算結果で表示しない',async t=>{
  const old=globalThis.fetch;
  t.after(()=>{globalThis.fetch=old;});
  const enemy={id:804,hp:100,star:0,attributes:[],attacks:[100],abilityHits:[true],
    abilities:[],attackCycle:30,foreswings:[10]};
  const updated={...enemy,hp:101};
  globalThis.fetch=async(url,options)=>{
    const {enemyStats}=JSON.parse(options.body);
    return {ok:true,json:async()=>({ruleset:catalog.versionCode,abi:5,
      enemyStats:enemyStats.map(({base})=>({stages:[base,base,base]}))})};
  };
  await prepareEnemyStatistics([{enemy}]);
  await prepareEnemyStatistics([{enemy:updated}]);
  assert.equal(calculateEnemyStats(updated).hp,101);
  assert.equal(calculateEnemyStats(enemy).hp,100);
});


test('距離別ダメージの初期対象は対象限定だけ。白と未指定を区別する',()=>{
  const unit={targets:['black','angel','alien'],abilities:[{key:'target-only'}]};
  assert.deepEqual(automaticActionTargets(unit),['black']);
  assert.deepEqual(automaticActionTargets({...unit,targets:['white']}),['white']);
  assert.deepEqual(automaticActionTargets({...unit,targets:[]}),[]);
  assert.deepEqual(automaticActionTargets({...unit,abilities:[]}),[]);
});
