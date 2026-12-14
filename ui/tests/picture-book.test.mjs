import assert from 'node:assert/strict';
import test from 'node:test';
import {pictureBookHtml,pictureBookTalentHtml,unknownColumnsHtml} from '../picture-book.js';
import {rawTraitsHtml,unsupportedTalentHtml} from '../effect-support.js';
import {unitSheetHtml} from '../src/features/units/sheet.js';
import {enemySheetHtml} from '../src/features/enemies/view.js';

const icon={x:1,y:1200,width:40,height:40};
const jp={
  region:'jp',gameVersion:'16.1.0',imageBase:'/api/asset/',
  propertyAtlas:{path:'Image/img015.png?localBuild=v&localRevision=abc',width:1024,height:1241,icons:{}},
};
const known={id:89,support:'supported',icon,label:'妨害効果アップ',enemyLabel:'妨害効果アップ'};
const added={id:90,support:'unsupported',icon,label:'新しい味方名',enemyLabel:'新しい敵名',talentId:974};
const catalog=(...rows)=>({...jp,pictureBookExtensions:rows});

test('図鑑の側別の名前・同版の座標・対応状態を混同しない',()=>{
  const db=catalog(known, added);
  const ally=pictureBookHtml(db,{includeSupported:false});
  assert.match(ally,/未反映 1件/);
  assert.match(ally,/新しい味方名/);
  assert.doesNotMatch(ally,/新しい敵名|妨害効果アップ/);
  assert.match(ally,/個別のキャラの所持を示すものではありません/);
  assert.match(ally,/詳細仕様は未確認。シミュレーターには未反映/);
  assert.match(ally,/viewBox="1 1200 40 40"/);
  assert.match(ally,/Image\/img015\.png\?localBuild=v&amp;localRevision=abc/);
  const enemy=pictureBookHtml(db,{enemy:true,iconUrl:'/verified/img015.png'});
  assert.match(enemy,/新しい敵名/);
  assert.match(enemy,/href="\/verified\/img015.png"/);
  assert.doesNotMatch(enemy,/新しい味方名|localBuild/);
  assert.match(pictureBookHtml(db,{both:true}),/味方：新しい味方名 ／ 敵：新しい敵名/);
  assert.equal(pictureBookHtml(catalog(known),{includeSupported:false}),'');
  assert.equal(pictureBookHtml({}),'');
  assert.equal(pictureBookHtml(catalog(null,{id:-1},{id:88.1},{id:1})),'');
});

test('名称・画像・実装状況の欠損は独立。無効な矩形と別側の名前を流用しない',()=>{
  const knownMissing=pictureBookHtml(catalog({...known,icon:null}));
  assert.match(knownMissing,/妨害効果アップ/);
  assert.match(knownMissing,/アイコン未収録/);
  assert.match(knownMissing,/対応済み/);
  assert.doesNotMatch(knownMissing,/未反映/);
  const noName=pictureBookHtml(catalog({...added,label:'　＠'}));
  assert.match(noName,/名称未収録/);
  assert.match(noName,/viewBox="1 1200 40 40"/);
  assert.doesNotMatch(noName,/新しい敵名/);
  const missing=pictureBookHtml(catalog({id:900}));
  assert.match(missing,/900/);
  assert.match(missing,/対応状況は未確認/);
  assert.match(missing,/名称未収録/);
  assert.match(missing,/アイコン未収録/);
  for(const area of [{x:-1},{x:1000},{y:1202},{width:0},{height:5.5},{height:null}]) {
    const row={...added,icon:{...icon,...area}};
    assert.doesNotMatch(pictureBookHtml(catalog(row)),/<image/);
    assert.match(pictureBookHtml(catalog({...row,filterIcon:icon})),/viewBox="1 1200 40 40"/);
  }
  assert.doesNotMatch(pictureBookHtml({...catalog(added),propertyAtlas:null}),/<image/);
});

test('表示差分も外部由来の名称もエスケープし、原本に能力を追加しない',()=>{
  const row={...added,label:'<script>alert(1)</script>'}, db=catalog(row);
  const before=JSON.stringify(db);
  const html=pictureBookHtml(db,{iconUrl:'javascript:alert(1)',supportNote:()=>'<b>確認済み</b>'});
  assert.match(html,/&lt;script&gt;/);
  assert.match(html,/&lt;b&gt;確認済み/);
  assert.doesNotMatch(html,/<script|javascript:|<b>確認済み/);
  assert.equal(JSON.stringify(db),before);
});

test('未対応本能は明示された一意の本能IDだけで補い、操作欄を追加しない',()=>{
  const talent={id:974,name:'本能974',support:'unsupported'};
  const view=unsupportedTalentHtml(talent,catalog(added));
  assert.match(view,/新しい味方名/);
  assert.match(view,/viewBox="1 1200 40 40"/);
  assert.match(view,/本能ID 974/);
  assert.doesNotMatch(view,/<input|<select/);
  assert.equal(pictureBookTalentHtml(catalog(added,{...added,id:95}),talent),'本能974');
  assert.equal(pictureBookTalentHtml(catalog({...added,talentId:0}),{id:0,name:'未指定'}),'未指定');
});

test('未確認列は味方・敵の数値表の独立行。図鑑の新項目を所持と推定しない',()=>{
  const db=catalog(added);
  const unknown={key:'unsupported-column-123',column:123,value:-3,label:'未確認の追加データ（列 123）',support:'unsupported'};
  const form={id:0,index:0,code:'f',name:'資料',targets:[],attributes:[],species:[],attackType:'単体',ranges:[],abilities:[unknown],hp:90,attacks:[10]};
  const stats={attacks:[10],hp:90,crystal:1,nativeStages:{hp:[90,90,90],attacks:[[10,10,10]]}};
  const settings={seconds:false,health:100,attack:100,nativeCrown:100};
  assert.equal(unknownColumnsHtml([{key:'critical',probability:25}]),'');
  for(const html of [
    unitSheetHtml(db,{id:0,rarity:0},{form,stats},settings,'',{detail:true}),
    enemySheetHtml(db,form,stats,settings),
  ]) {
    assert.match(html,/列 123：-3/);
    assert.match(html,/シミュレーターには未反映/);
    assert.doesNotMatch(html,/新しい味方名|新しい敵名|原本値|未実装の特性/);
  }
});

test('別版で計算できない場合も特性の原本を表示し、戦闘値を補完しない',()=>{
  const form={name:'<資料>',hp:89999,abilities:[
    {key:'slow',label:'動きを遅くする'},
    {key:'unsupported-column-124',column:124,value:7,support:'unsupported'},
  ]};
  const html=rawTraitsHtml(catalog(added),[form],[{name:'本能974',id:974,support:'unsupported'}]);
  assert.match(html,/&lt;資料&gt;/);
  assert.match(html,/動きを遅くする/);
  assert.match(html,/列 124：7/);
  assert.match(html,/新しい味方名/);
  assert.doesNotMatch(html,/89999|89,999|<select|<input/);
});
