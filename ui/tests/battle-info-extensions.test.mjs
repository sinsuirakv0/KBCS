import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import {drawBattleInfo,prepareBattleInfo,unitInfoInput} from '../battle-info.js';
const manifest=JSON.parse(readFileSync(new URL('../images/native-combo/manifest.json',import.meta.url)));
const member={unitId:0,form:0,level:1,plus:0,talents:[],orbs:[]};
const icon=[1,1200,40,40];
const inputForm={index:0,attackType:'範囲',targets:['red'],abilities:[
  {key:'slow'},{key:'interference-up'},{key:'delay-immune'},{key:'surge-immune'},
  {key:'slow-immune'},{key:'long-range'},
]};
const unit={id:0,forms:[inputForm],talents:[]};
const snapshot={buildId:'jp-test',version:'16.1.0',formation:{slots:[member]}};
const database={units:[unit],gameVersion:'16.1.0',buildId:'jp-test',revision:'abc',imageBase:'/api/asset/',
  pictureBookExtensions:[{id:89,abilityId:16,support:'supported',icon:{x:1,y:1200,width:40,height:40}}],
  propertyAtlas:{path:'Image/img015.png?localBuild=jp-test&localRevision=abc',width:1024,height:1241,icons:{'interference-up':icon}}};
const image={naturalWidth:1024,naturalHeight:1241};
const signal=new AbortController().signal;
function mockInfo(t){
  t.mock.method(globalThis,'fetch',async(url,options)=>{
    if(url==='/images/native-combo/manifest.json')return Response.json(manifest);
    if(url==='/api/formation-equipment')return Response.json({items:[]});
    assert.equal(url,'/api/battle-info');
    const [input]=JSON.parse(options.body);
    assert.equal(input.abilities.length,88);
    assert.equal(input.talents.length,88);
    const sprites=[[249,113,160,255],[198,189,158,255],[252,-143,215,255],
      ...[215,243,391,211,212].map((cut,i)=>[cut,-65+i*42,213,255])];
    return Response.json([{count:sprites.length,sprites,orb_count:0,orbs:[]}]);
  });
}
test('戦闘情報：悪魔85・無属性86の順は本能による追加属性も含めて一致',()=>{
  for(const [target,pair] of [['aku',[1,0]],['white',[0,1]]]){
    const original={...unit,forms:[{...inputForm,targets:[target]}]};
    assert.deepEqual(unitInfoInput(original,member,manifest).attributes.slice(-2),pair);
    const learned={...unit,forms:[{...inputForm,index:2}],talents:[
      {index:0,id:50,targets:[],effect:{kind:'target',key:target},maxLevel:1,values:[[0,0,0,0]]},
    ]};
    const input=unitInfoInput(learned,{...member,form:2,talents:[1]},manifest);
    assert.deepEqual(input.attributes.slice(-2),pair);
    assert.deepEqual(input.new_attributes.slice(-2),pair);
  }
});
test('戦闘情報：同じ版の図鑑89だけを能力列に挿入し、属性と効果の位置は固定する',async t=>{
  mockInfo(t);
  const info=await prepareBattleInfo(database,snapshot,signal,image);
  const calls=[],drawn=[];
  drawBattleInfo({drawImage:(...args)=>drawn.push(args)},{info},member,0,480,(...args)=>calls.push(args));
  assert.deepEqual(drawn,[[image,...icon,394,213,40,40]]);
  assert.deepEqual(calls[1],['img015',198,669,158]);
  assert.deepEqual(calls[2],['img015',252,316,215]);
  assert.deepEqual(calls.slice(3).map(row=>row[2]),[436,478,520,562,604]);
});
test('戦闘情報：別版・画像欠損・未対応・所持不明では同梱画像の番号を流用しない',async t=>{
  mockInfo(t);
  for(const [db,asset] of [
    [{...database,buildId:'other'}],[{...database,gameVersion:'16.0.4'}],[{...database,revision:'old'}],
    [{...database,pictureBookExtensions:[{id:89,abilityId:16,support:'unsupported'}]}],
    [{...database,units:[{...unit,forms:[{...inputForm,abilities:[]}]}]}],
    [{...database,propertyAtlas:{...database.propertyAtlas,icons:{}}}],
    [{...database,propertyAtlas:{...database.propertyAtlas,icons:{'interference-up':[1,1202,40,40]}}}],
    [database,{...image,naturalHeight:1200}],
  ]){
    const info=await prepareBattleInfo(db,snapshot,signal,asset??image);
    assert.equal(info.layouts[0].interference,undefined);
    assert.equal(info.layouts[0].sprites[2][1],-143);
  }
});

test('戦闘情報：ステータス系本能は本能印だけでなく適用中の特性本体も表示する',()=>{
  const learned={...member,form:2,level:60};
  for(const [row,id] of [[38,25],[39,26],[40,27],[41,28],[43,31],[44,32],[70,61],[85,70],[86,71]]){
    const talent={index:0,id,targets:[],effect:{kind:'stat',key:'cost'},maxLevel:2,values:[[1],[2]],limit:1};
    const ally={...unit,forms:[{...inputForm,index:2,cost:100}],talents:[talent]};
    for(const [level,value,expected] of [[60,0,0],[59,2,0],[60,1,1],[60,2,2]]){
      const input=unitInfoInput(ally,{...learned,level,talents:[value]},manifest);
      assert.equal(input.abilities[row],Number(expected>0));
      assert.equal(input.talents[row],expected);
    }
    talent.support='unsupported';
    assert.equal(unitInfoInput(ally,{...learned,talents:[2]},manifest).abilities[row],0);
  }
});
