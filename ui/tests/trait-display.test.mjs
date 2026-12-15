import assert from 'node:assert/strict';
import test from 'node:test';
import {catalog} from '../simulation-profile.js';
import {calculateUnitDetailForm,createUnitDetailCalculation} from '../unit-detail-calculation.js';
import {rawTraitsHtml} from '../effect-support.js';
import {unitSheetHtml} from '../src/features/units/sheet.js';
import {comparisonHtml} from '../src/features/units/view.js';
import {getResistanceOptions} from '../src/features/units/filters.js';
import {selectUnitForms} from '../src/features/units/model.js';
import {enemySheetHtml,enemyAbilitiesHtml,enemyComparisonHtml} from '../src/features/enemies/view.js';

const database={
  calculationVersion:catalog.version,gameVersion:'16.1.0',buildId:'sample',targets:[],abilities:[],imageBase:'/api/asset/',
  propertyAtlas:{path:'Image/img015.png?localBuild=sample&localRevision=abc',width:1024,height:1241,
    icons:{'delay-immune':[40,80,40,40],'interference-up':[1,1200,40,40],slow:[30,40,40,40],future:[10,20,40,40]}},
};
const stats={attacks:[10],attack:10,abilityHits:[1],hitCount:1,foreswings:[5],hp:50,speed:20,range:40,
  level:1,crystal:1,nativeStages:{hp:[50,50,50],attacks:[[10,10,10]]}};
const settings={seconds:false,health:100,attack:100,nativeCrown:100,accountingLevel:30,accountingTreasure:300};
const form={id:0,index:0,code:'f',name:'例',targets:[],attributes:[],species:[],attackType:'単体',hp:50,attackInterval:20,attacks:[10],ranges:[],foreswings:[5],abilities:[]};
const unit={id:0,rarity:0,forms:[form],talents:[]};
const text=html=>html.replace(/<[^>]*>/g,'');
const delay={key:'delay-immune',label:'再生産遅延無効',resistance:100};
const shock={key:'shock-immune',label:'衝撃波無効',resistance:100};
const slow={key:'slow-immune',label:'動きを遅くする無効',resistance:100};
const boost={key:'interference-up',label:'妨害効果アップ',threshold:50,before:25,after:50,baseFrames:50};

test('原本の固定無効は個体の動的な耐性行がなくても詳細・編成・形態比較・レベル変更で残る',async t=>{
  const each={...form,abilities:[delay,shock,slow,boost,{key:'stop',label:'動きを止める',probability:70}]};
  const ally={...unit,forms:[each]};
  const before=structuredClone(ally);
  const current={stats,applied:[],equipment:{},targets:[],abilities:{'interference-up':boost,barrier:{probability:30}}};
  const series=createUnitDetailCalculation(database,ally);
  t.mock.method(globalThis,'fetch',async(url,{body})=>{
    assert.equal(url,'/api/unit-detail-calculation');
    return Response.json(JSON.parse(body).allLevels?{profiles:[current],levels:[[50,[10],0],[60,[12],0]]}:{current});
  });
  const levels=await series.prepare({level:1});
  const next=await series.prepare({level:2});
  const simple=await calculateUnitDetailForm(database,ally,each,{level:1});
  assert.equal(next.calculate(each).stats.hp,60);
  for(const profile of [simple,levels.calculate(each),next.calculate(each)]){
    assert.deepEqual(profile.form.abilities.map(a=>a.key),['delay-immune','shock-immune','interference-up','barrier']);
    assert.equal(profile.form.abilities.at(-1).probability,30);
    for(const html of [unitSheetHtml(database,ally,profile,settings,'',{detail:true}),
      unitSheetHtml(database,ally,profile,settings),comparisonHtml(database,[{unit:ally,...profile,detailUrl:'/'}],settings,{formChanges:true})]){
      assert.match(html,/再生産遅延無効/);
      assert.match(text(html),/衝撃波無効/);
      assert.match(html,/25%→50%/);
      assert.match(html,/localBuild=sample&amp;localRevision=abc/);
      assert.doesNotMatch(html,/動きを止める|動きを遅くする無効/);
    }
  }
  assert.deepEqual(ally,before);
  const none=await calculateUnitDetailForm(database,unit,form,{level:1});
  assert.ok(!none.form.abilities.some(a=>a.key==='delay-immune'||a.key==='shock-immune'));
});

test('耐性フィルターは原本・有効な本能の部分耐性だけを掲載し、固定無効を耐性扱いしない',()=>{
  const talent={effect:{kind:'ability',key:'slow-immune',fields:['resistance']},values:[[70,0,0,0]]};
  const db={units:[{...unit,forms:[{...form,index:2,abilities:[delay,shock]}],talents:[talent]}],abilities:[delay,shock,slow]};
  const state={query:'',exclude:'',form:'all',rarities:[],targets:[],abilities:['slow-resist'],includeTalentResistance:true};
  const search=()=>selectUnitForms(db,state,(_,f)=>f);
  assert.deepEqual(getResistanceOptions(db).map(a=>a.key),['slow-resist']);
  assert.equal(search().length,1);
  talent.support='unsupported';
  assert.deepEqual(getResistanceOptions(db),[]);
  assert.equal(search().length,0);
  db.units[0].forms[0].abilities.push({...slow,resistance:60});
  assert.equal(search().length,1);
  assert.deepEqual(getResistanceOptions(db).map(a=>a.key),['slow-resist']);
});

test('敵の画像付き特性も詳細と比較では名前を表示。専用画像のない自爆と連続攻撃は検索でも消えない',()=>{
  const enemy={...form,abilities:[{key:'slow',label:'動きを遅くする',probability:25,duration:50},
    {key:'self-destruct',label:'自爆'},{key:'multi-hit',label:'連続攻撃'}],attacks:[10,5],foreswings:[5,10]};
  const full={...stats,attack:15,attacks:enemy.attacks,nativeStages:{...stats.nativeStages,attacks:[[10,10,10],[5,5,5]]}};
  const compact=enemyAbilitiesHtml(database,enemy,settings,full,true);
  assert.match(text(compact),/自爆.*連続攻撃/);
  assert.doesNotMatch(text(compact),/動きを遅くする|25%/);
  for(const html of [enemySheetHtml(database,enemy,full,settings),enemyComparisonHtml(database,[{enemy,stats:full,settings}],false)]){
    assert.match(text(html),/動きを遅くする（25% \/ 50F）/);
    assert.match(text(html),/自爆/);
    assert.match(text(html),/連続攻撃/);
    assert.doesNotMatch(html,/undefined|NaN/);
  }
});

test('名前の判明した未対応特性は原本・味方・敵で明記し、既知の数値や効果に置き換えない',async t=>{
  const pending={key:'future',label:'<新特性>',support:'unsupported',probability:50};
  const record={...form,abilities:[pending]};
  t.mock.method(globalThis,'fetch',async()=>Response.json({current:{stats,applied:[],targets:[],abilities:{future:{probability:100}}}}));
  const profile=await calculateUnitDetailForm(database,unit,record,{level:1});
  assert.deepEqual(profile.form.abilities,[pending]);
  for(const html of [rawTraitsHtml(database,[record]),unitSheetHtml(database,unit,profile,settings,'',{detail:true}),
    unitSheetHtml(database,unit,profile,settings),enemySheetHtml(database,record,stats,settings),
    enemyComparisonHtml(database,[{enemy:record,settings,stats}],false)]){
    assert.match(text(html),/&lt;新特性&gt;（詳細仕様未確認・未反映）/);
    assert.doesNotMatch(html,/<新特性>|原本値 undefined|発動50%/);
  }
});
