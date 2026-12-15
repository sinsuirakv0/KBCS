import assert from 'node:assert/strict';
import test from 'node:test';
import {createEventLinkResolver,eventAvailability,eventFilterMessage,eventTargetKey,isOngoingGacha,isOngoingStage,knownStageEventKeys,knownGachaEventKeys,markMissingEventTargets,observeEventAvailability} from '../event-availability.js';
import {latestGachas} from '../gacha.js';
import {selectStageMaps,selectStageRows} from '../src/features/stages/model.js';

const at=Date.parse('2026-12-15T21:00:00+09:00');
const span=(startsAt='2026-12-15T12:00:00Z',endsAt='2026-12-15T13:00:00Z')=>({startsAt,endsAt});
const ref=(kind,id,extra={})=>({kind,id,...extra});
const active=(related,occurrence=span())=>({state:'active',related,occurrence});
const ready=(entries,region='jp')=>({schemaVersion:1,status:'ready',region,entries});
const map={key:'SR030',nativeId:36030,name:'マップ',series:'SR',stars:[100],limits:[],stages:['SR030-0','SR030-1']};
const other={key:'SR031',nativeId:36031,name:'別マップ',series:'SR',stars:[100],limits:[],stages:['SR031-0']};
const stage=(parent,index)=>({map:parent.key,id:parent.key+'-'+index,index,name:'テスト '+index,enemies:[],flags:[],music:[],rewards:[]});
const stages={maps:[map,other],stages:[stage(map,0),stage(map,1),stage(other,0)],rewards:{},series:[{id:'SR',label:'記念'}]};
const sets=[{kind:'N',id:23,title:'ノーマル',series:1},{kind:'R',id:23,title:'レア',series:1},{kind:'E',id:23,title:'イベント',series:1},
  {kind:'R',id:2200,title:'過去の同シリーズ',series:1}];
const enemyDB={enemies:[]};
const filter={query:'',enemy:'',reward:'',background:'',music:'',gimmicks:[],attributes:[],ranges:{}};

test('開催中は半開区間で、明示的オフセットとAPIの周期判定を使用する',()=>{
  const row=active([ref('gacha',23,{gachaType:1})],span('2026-12-15T21:00:00+09:00','2026-12-15T22:00:00+09:00'));
  const data=ready([row]);
  assert.equal(eventAvailability(data,'jp',at-1).keys.size,0);
  assert.equal(eventAvailability(data,'jp',at).keys.has('gacha:R23'),true);
  assert.equal(eventAvailability(data,'jp',at+3_599_999).keys.has('gacha:R23'),true);
  assert.equal(eventAvailability(data,'jp',at+3_600_000).keys.size,0);
  for(const state of ['scheduled','inactive','ended','unknown']){
    const view=eventAvailability(ready([{...row,state,startsAt:'2026-12-15T00:00:00Z',endsAt:'2026-12-16T00:00:00Z'}]),'jp',at);
    assert.equal(view.keys.size,0,state);
    assert.equal(view.uncertain.has('gacha'),state==='unknown');
  }
});

test('曖昧な現地時刻、不正日、期限逆転、地域違い、staleを0件の成功と混同しない',()=>{
  const related=[ref('map','SR030',{sourceId:36030})];
  for(const occurrence of [
    span('2026-12-15T12:00:00','2026-12-15T13:00:00Z'),
    span('2026-02-30T00:00:00Z','2027-01-01T00:00:00Z'),
    span('2026-12-15T24:00:00Z','2027-01-01T00:00:00Z'),
    span('2027-01-01T00:00:00Z','2026-01-01T00:00:00Z'),
    null,
  ]){
    const state=eventAvailability(ready([active(related,occurrence)]),'jp',at);
    assert.equal(state.keys.size,0);
    assert.equal(state.uncertain.has('stage'),true);
  }
  assert.equal(eventAvailability(ready([active(related)],'en'),'jp',at).status,'unavailable');
  assert.equal(eventAvailability(ready([active(related)],'en'),'en',at).status,'unavailable');
  const stale=eventAvailability({...ready([active(related)]),status:'stale'},'jp',at);
  assert.equal(stale.keys.size,0);
  assert.match(eventFilterMessage(stale,'stage'),/古い/);
  assert.equal(eventAvailability(null,'jp',at).status,'unavailable');
  assert.equal(eventAvailability(ready([]),'jp',at).status,'ready');
  assert.equal(eventAvailability({...ready([]),schemaVersion:2},'jp',at).status,'unavailable');
  const unmapped=eventAvailability(ready([
    {...active([]),kind:'stage'},
    active([ref('gacha',3000,{gachaType:1})]),
    active([ref('map','SR030',{sourceId:36031})]),
  ]),'jp',at);
  assert.equal(unmapped.uncertain.has('stage'),true);
  assert.equal(markMissingEventTargets(unmapped,'gacha',knownGachaEventKeys(sets)).uncertain.has('gacha'),true);
  assert.equal(unmapped.uncertain.has('gacha'),false);
  const mismatch=eventAvailability(ready([active([ref('map','SR030',{sourceId:36031})])]),'jp',at);
  assert.equal(markMissingEventTargets(mismatch,'stage',knownStageEventKeys(stages)).uncertain.has('stage'),true);
});

test('日程の取得はカテゴリ別。別カテゴリが古くても確認済み行だけ採用する',()=>{
  const gacha={...active([ref('gacha',23,{gachaType:1})]),kind:'gacha',sourceStatus:'ready'};
  const staleGacha={...active([ref('gacha',24,{gachaType:1})]),kind:'gacha',sourceStatus:'stale'};
  const stage={...active([ref('map','SR030',{sourceId:36030})]),kind:'stage',sourceStatus:'stale'};
  const data={...ready([gacha,staleGacha,stage]),status:'stale',categories:{
    gacha:{status:'ready'},stage:{status:'stale'},item:{status:'unavailable'},
  }};
  const live=eventAvailability(data,'jp',at,'gacha');
  assert.equal(live.status,'ready');
  assert.deepEqual([...live.keys],['gacha:R23']);
  assert.equal(eventAvailability(data,'jp',at,'stage').status,'stale');
  assert.equal(eventAvailability(data,'jp',at,'stage').keys.size,0);
  assert.equal(eventAvailability(data,'jp',at,'item').status,'unavailable');
  assert.equal(eventAvailability({...data,categories:{stage:{status:'ready'}}},'jp',at,'gacha').status,'unavailable');
});

test('同じIDでもガチャ種別を区別し、同シリーズの代表を選ぶ前に開催中を絞る',()=>{
  assert.equal(eventTargetKey(ref('gacha','23',{gachaType:0,code:'N23'})),'gacha:N23');
  assert.equal(eventTargetKey(ref('gacha','23',{gachaType:4,code:'E23'})),'gacha:E23');
  for(const bad of [
    ref('gacha','23',{gachaType:2}),ref('gacha','23',{gachaType:3}),
    ref('gacha','23',{gachaType:1,code:'E23'}),ref('gacha','23',{gachaType:'1'}),
    ref('item','23'),ref('gacha','23'),ref('gacha','23',{gachaType:1,code:'https://example.invalid'}),
  ])assert.equal(eventTargetKey(bad),null);
  const keys=eventAvailability(ready([active([ref('gacha','23',{gachaType:1})])]),'jp',at).keys;
  assert.deepEqual(latestGachas(sets.filter(set=>isOngoingGacha(keys,set))),[sets[1]]);
});

test('個別ステージとマップ全体は別ID。同じ面を判定してからマップへまとめる',()=>{
  const activeStage=(refValue)=>{
    const keys=eventAvailability(ready([active([refValue])]),'jp',at).keys;
    return (m,s)=>isOngoingStage(keys,m,s);
  };
  const single=ref('stage','SR030-1');
  assert.deepEqual(selectStageRows(stages,enemyDB,{...filter,activeStage:activeStage(single)}).map(row=>row.stage.id),['SR030-1']);
  assert.deepEqual(selectStageMaps(stages,enemyDB,{...filter,activeStage:activeStage(single)}).map(row=>row.stageLinks.map(item=>item.id)),[['SR030-1']]);
  assert.deepEqual(selectStageRows(stages,enemyDB,{...filter,activeStage:activeStage(ref('map','SR030',{sourceId:36030}))}).map(row=>row.stage.id),['SR030-0','SR030-1']);
  assert.deepEqual(selectStageRows(stages,enemyDB,{...filter,activeStage:activeStage(ref('map','SR030',{sourceId:36031}))}),[]);
});

test('関連リンクは既存カタログに存在する正確な型のdetail URLだけを返す',()=>{
  const resolve=createEventLinkResolver({stages,gachas:{sets}});
  assert.deepEqual(resolve(ref('gacha',23,{gachaType:4})),{href:'/pages/gacha/?kind=E&id=23',label:'イベント'});
  assert.deepEqual(resolve(ref('map','SR030',{sourceId:36030})),{href:'/pages/stage-detail/?map=SR030&stage=all',label:'マップ'});
  assert.deepEqual(resolve(ref('stage','SR030-1')),{href:'/pages/stage-detail/?map=SR030&stage=1',label:'テスト 1'});
  assert.equal(resolve(ref('map',36030)).href,'/pages/stage-detail/?map=SR030&stage=all');
  for(const bad of [ref('stage','SR030-9'),ref('gacha',24,{gachaType:4}),ref('map','SR030',{sourceId:36031}),
    ref('map','SR039'),ref('stage','../../'),ref('item','SR030'),ref('map','https://example.invalid')]){
    assert.equal(resolve(bad),null);
  }
  assert.equal(createEventLinkResolver({region:'en',stages,gachas:{sets}})(ref('map','SR030')),null);
  assert.equal(createEventLinkResolver({stages:{...stages,buildId:'old'},gachas:{sets,buildId:'new'}})(ref('map','SR030')),null);
});

test('一覧のGETは選択時のみ。無効化後の古いレスポンスを採用せず、障害を0件と表示しない',async t=>{
  let respond;
  const seen=[];
  const originalFetch=globalThis.fetch;
  t.after(()=>{globalThis.fetch=originalFetch;});
  globalThis.fetch=(path,options)=>new Promise(resolve=>{
    assert.equal(path,'/api/events/schedule?region=jp');
    assert.equal(options.method,undefined);
    respond=resolve;
  });
  const observe=observeEventAvailability(view=>seen.push(view.status));
  observe(false);
  assert.deepEqual(seen,[]);
  observe(true);observe(false);
  respond({ok:true,json:async()=>ready([])});
  await new Promise(resolve=>setImmediate(resolve));
  assert.deepEqual(seen,['loading','idle']);
  observe(true);
  respond({ok:false});
  await new Promise(resolve=>setImmediate(resolve));
  assert.deepEqual(seen,['loading','idle','loading','unavailable']);
  observe(false);
});
