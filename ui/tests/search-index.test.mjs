import assert from 'node:assert/strict';
import test from 'node:test';
import settingsCatalog from '../settings-catalog.js';
import {detailFilterCount} from '../src/shared/browser/search-filters.js';
import {createUnitSearchState} from '../src/features/units/search-controls.js';
import {resolveUnitSearchRows,searchUnitPage} from '../native-unit-search.js';
import {readPageParams,writePageParams,writeStageDetailParams} from '../native-state.js';
import {resolveStageRoute,selectStageMaps,selectStageRows,stageDetailUrl,stageSearchUrl} from '../src/features/stages/model.js';

test('詳細検索の件数はアイコン選択・計算設定と分け、有効な絞り込みだけを数える',()=>{
  const unit=createUnitSearchState();
  assert.equal(detailFilterCount(unit),0);
  const options={...unit,level:60,applyTalents:true,targets:['red'],exclude:'　 ',guaranteed:true,negateAbilities:true};
  assert.equal(detailFilterCount(options),0);
  assert.equal(detailFilterCount({...options,abilities:['stop','slow']}),2);
  assert.equal(detailFilterCount({...unit,exactTargets:true,minForms:3,talentMode:'normal',exclude:'ネコ'}),4);
  const enemy={abilities:[],negate:true,health:150,seconds:false,attackType:'範囲',ranges:{hp:['0','90000'],speed:['','']}};
  assert.equal(detailFilterCount(enemy),2);
  assert.equal(detailFilterCount({...enemy,abilities:['stop']}),3);
});

test('キャラ検索は表示ページを計算し、数値条件とCSVは全候補を処理する',async()=>{
  const requests=[],growth=Array(201).fill(100);
  const units=[2,3,1].map(id=>({id,aliases:[],rarity:1,maxLevel:30,plusLevel:0,growth:0,talents:[],
    forms:[{code:'f',index:0,name:String(id),hp:40-id,attacks:[id],foreswings:[4],targets:[],abilities:[]}]}));
  const database={units,growth:[growth]},settings=createUnitSearchState();
  const fetchBefore=globalThis.fetch;
  globalThis.fetch=async(_path,request)=>{
    const {stats}=JSON.parse(request.body);requests.push(stats.length);
    return Response.json({abi:5,ruleset:settingsCatalog.versionCode,stats:stats.map(value=>value.base)});
  };
  try{
    const first=await searchUnitPage(database,settings,1,1);
    assert.equal(first.rows.length,3);
    assert.equal(first.visible[0].stats.hp,39);
    await searchUnitPage(database,settings,1,1);
    assert.deepEqual(requests,[2]);
    assert.deepEqual((await resolveUnitSearchRows(database,settings,first.rows)).map(row=>row.stats.attack),[1,2,3]);
    assert.deepEqual(requests,[2,4]);
    const sorted=await searchUnitPage(database,{...settings,sort:'hp',ranges:{hp:['38','']}},1,2);
    assert.deepEqual(sorted.visible.map(row=>row.unit.id),[2,1]);
    assert.deepEqual(requests,[2,4]);
  }finally{globalThis.fetch=fetchBefore;}
});

test('一覧に出るマップIDとステージIDから個別の画面を解決する',()=>{
  const map={key:'N000',nativeId:0,name:'伝説のはじまり',series:'N',stars:[100,150],limits:[],stages:[0,1]};
  const stages=[0,1].map(index=>({id:'N000-'+index,index,map:map.key,name:'ステージ'+index,flags:[],enemies:[]}));
  const database={maps:[map],stages,series:[],rewards:{}},enemies={enemies:[]};
  const filters={query:'Ｎ０００（０）',enemy:'',reward:'',background:'',music:'',attributes:[],gimmicks:[],ranges:{},sort:'id'};
  assert.deepEqual(selectStageMaps(database,enemies,filters)[0].stages,stages);
  assert.deepEqual(selectStageMaps(database,enemies,filters)[0].stageLinks,[]);
  const hit=selectStageMaps(database,enemies,{...filters,query:'Ｎ０００ ステージ１'})[0];
  assert.deepEqual(hit.stageLinks,[stages[1]]);
  assert.equal(stageDetailUrl(hit.stageLinks[0],2),'/pages/stage-detail/?map=N000&crown=2&stage=1');
  assert.deepEqual(selectStageRows(database,enemies,{...filters,query:'0-1'}).map(row=>row.stage.id),['N000-1']);
  assert.equal(resolveStageRoute(database,new URLSearchParams('map=N000&crown=2')).selected,'');
  assert.equal(resolveStageRoute(database,new URLSearchParams('id=N000-1')).selected,'N000-1');
});

test('検索のマップ全体・指定冠が前回の個別ステージより優先される',()=>{
  const map={key:'N017'},stage={map:map.key,index:5,id:'N017-5'};
  const database={maps:[map],stages:[stage]},cache=new Map();
  const previous=Object.getOwnPropertyDescriptors(globalThis);
  try{
    globalThis.sessionStorage={setItem:(key,value)=>cache.set(key,value),getItem:key=>cache.get(key)};
    globalThis.history={replaceState(_state,_title,url){globalThis.location=new URL(url,location);}};
    const read=(target,crown)=>{
      globalThis.location=new URL(stageSearchUrl(map,target,crown),'https://kbc.invalid');
      return readPageParams('stage-detail');
    };
    writePageParams('stage-detail',new URLSearchParams('stage=5&crown=4&time=frames&clears=3'),'?map=N017');
    const all=read(null,1);
    assert.equal(resolveStageRoute(database,all).selected,'');
    assert.equal(all.get('crown'),'1');
    assert.equal(all.get('time'),'frames');
    assert.equal(all.get('clears'),'3');
    assert.equal(read(null,0).get('crown'),'4');
    assert.equal(read(null,2).get('crown'),'2');
    assert.equal(resolveStageRoute(database,read(stage,1)).selected,stage.id);
    assert.equal(read(stage,1).get('crown'),'1');
    assert.equal(stageDetailUrl(stage),'/pages/stage-detail/?map=N017&stage=5');
    assert.equal(stageDetailUrl(stage,1),'/pages/stage-detail/?map=N017&crown=1&stage=5');
    read(null,1);
    writeStageDetailParams(new URLSearchParams('stage=5&crown=4&time=frames'));
    const restored=readPageParams('stage-detail');
    assert.equal(resolveStageRoute(database,restored).selected,stage.id);
    assert.equal(restored.get('crown'),'4');
    assert.equal(restored.get('time'),'frames');
    globalThis.location=new URL(stageDetailUrl(stage,1)+'&pattern=old#stage-sheet-N017-5',location);
    assert.equal(readPageParams('stage-detail').get('crown'),'1');
    writeStageDetailParams(new URLSearchParams('stage=5&crown=2'),'new');
    assert.equal(readPageParams('stage-detail').get('pattern'),'new');
    assert.equal(location.hash,'#stage-sheet-N017-5');
    writeStageDetailParams(new URLSearchParams('stage=&crown=1'));
    const reset=readPageParams('stage-detail');
    assert.equal(reset.get('stage'),'all');
    assert.equal(reset.has('pattern'),false);
    assert.equal(location.hash,'');
    assert.equal(stageSearchUrl(map,null,1,true),'/pages/stage-sortie/?map=N017');
    assert.equal(stageSearchUrl(map,stage,2,true),'/pages/stage-sortie/?map=N017&crown=2&stage=5');
  }finally{
    for(const key of ['location','sessionStorage','history']){
      if(previous[key])Object.defineProperty(globalThis,key,previous[key]);else delete globalThis[key];
    }
  }
});

test('面番号と複数種別を組み合わせ、属性の除外は出現候補全体で判定する',()=>{
  const map=(key,series,nativeId)=>({key,series,nativeId,name:key,stars:[100],limits:[],stages:[0,1]});
  const maps=[map('S078','S',1078),map('PR000','PR',39000),map('N000','N',0)];
  const ordinary=(map,index,enemies,flags=[])=>({id:map+'-'+index,map,index,name:'面'+(index+1),enemies,flags});
  const common=ordinary('S078',1,[1]),unlisted=ordinary('PR000',1,[0],['unlisted']);
  const variable={...ordinary('N000',1,[0,1]),patterns:[{enemies:[0],flags:[]},{enemies:[1],flags:[]}]};
  const database={maps,stages:[ordinary('S078',0,[0]),common,unlisted,variable],series:[],rewards:{}};
  const enemies={enemies:[{id:0,name:'敵A',attributes:['red'],species:[]},{id:1,name:'敵B',attributes:['metal'],species:[]}]};
  const filters={query:'',enemy:'',reward:'',background:'',music:'',attributes:[],gimmicks:[],ranges:{},sort:'id',stageNumber:'2'};
  const ids=state=>selectStageRows(database,enemies,{...filters,...state}).map(({stage})=>stage.id);
  assert.deepEqual(ids({series:['S','PR']}),[common.id,unlisted.id]);
  assert.deepEqual(ids({listing:'unlisted'}),[unlisted.id]);
  assert.deepEqual(ids({attributes:['red'],excludeAttributes:true}),[common.id]);
  assert.deepEqual(ids({attributes:['red'],enemy:'1'}),[]);
});

test('ステージ検索の並び替えは表示単位に応じた値を使う',()=>{
  const map=(key,nativeId,name,count)=>({key,nativeId,name,series:'S',stars:[100],limits:[],stages:Array(count).fill(null)});
  const maps=[map('S010',1010,'マップ10',2),map('S002',1002,'マップ2',2),map('S020',1020,'マップ20',1)];
  const stage=(map,index,name,energy,difficulty)=>({id:map+'-'+index,map,index,name,energy,difficulty,flags:[],enemies:[]});
  const stages=[stage('S010',1,'面30',200,9),stage('S002',0,'面2',20,3),
    stage('S010',0,'面10',5,2),stage('S002',1,'面4',90,5),stage('S020',0,'面1',null,null)];
  const database={maps,stages,series:[],rewards:{}},enemies={enemies:[]};
  const filters={query:'',enemy:'',reward:'',background:'',music:'',attributes:[],gimmicks:[],ranges:{}};
  const state=(sort,direction='asc')=>({...filters,sort,direction});
  const grouped=(sort,direction)=>selectStageMaps(database,enemies,state(sort,direction));
  assert.deepEqual(selectStageRows(database,enemies,state('id','desc')).map(row=>row.stage.id),['S020-0','S010-1','S010-0','S002-1','S002-0']);
  assert.deepEqual(grouped('mapName').map(row=>row.map.key),['S002','S010','S020']);
  assert.deepEqual(grouped('stageName').map(row=>row.stageLinks[0].name),['面1','面2','面10']);
  assert.deepEqual(grouped('stageName','desc').map(row=>row.stageLinks[0].name),['面30','面4','面1']);
  assert.deepEqual(grouped('energy','desc').map(row=>row.map.key),['S010','S002','S020']);
  assert.deepEqual(grouped('difficulty').map(row=>row.map.key),['S010','S002','S020']);
});

test('数値への本能反映だけでは検索対象の属性・特性・発動率を変えない', async () => {
  // 第3形態。通常本能で移動速度と発動率が上がり、属性と生き残るが追加される。
  const talent = (index, effect, value) => ({
    index, effect, targets: [], values: [[value]], maxLevel: 1, limit: 0,
  });
  const unit = {
    id: 99, maxLevel: 60, plusLevel: 0, aliases: [],
    forms: [{
      code: 's', index: 2, name: 'テスト', speed: 12, targets: ['red'],
      abilities: [{key: 'stop', probability: 60}],
    }],
    talents: [
      talent(0, {kind: 'stat', key: 'speed'}, 10),
      talent(1, {kind: 'target', key: 'angel'}, 0),
      talent(2, {kind: 'ability', key: 'survive', fields: ['probability']}, 100),
      talent(3, {kind: 'ability', key: 'stop', fields: ['probability']}, 40),
    ],
  };
  const state = createUnitSearchState();
  const db = {units: [unit]};
  for (const applyTalents of [false, true]) for (const includeTalents of [false, true]) {
    const find = async extras => (await searchUnitPage(
      db, {...state, applyTalents, includeTalents, ...extras}, 1, 10, false,
    )).rows;
    assert.equal((await find({}))[0].form.speed, applyTalents ? 22 : 12);
    for (const filters of [
      {targets: ['angel']}, {abilities: ['survive']},
      {abilities: ['stop'], guaranteed: true},
    ]) assert.equal((await find(filters)).length, Number(includeTalents));
    assert.equal((await find({targets: ['red'], exactTargets: true})).length, Number(!includeTalents));
    assert.equal((await find({abilities: ['survive'], negateAbilities: true})).length, Number(!includeTalents));
  }
});
