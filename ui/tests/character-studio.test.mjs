import test from 'node:test';
import assert from 'node:assert/strict';
import {createCharacter,validateCharacter,analyzeCharacter} from '../src/features/character-studio/model.js';
import {validateAssetTexts,starterTexts} from '../src/features/asset-studio/project.js';
import {serializeStudioFile,parseStudioFile} from '../src/shared/ui/studio-files.js';

const validate=value=>validateCharacter(value,validateAssetTexts);
const fixture=side=>({
  ...createCharacter(side),name:'自作 <テスト> 01',description:'試作\n改行',range:210,
  attacks:[
    {frame:5,damage:120,from:-20,to:100},
    {frame:12,damage:210,from:100,to:350},
    {frame:20,damage:320,from:80,to:180},
  ],
});
test('キャラ作成：味方・敵を区別して素材と一緒にJSON往復できる',()=>{
  for(const side of ['ally','enemy']){
    const draft={...fixture(side),assets:starterTexts()};
    const text=serializeStudioFile('character',draft,validate);
    assert.deepEqual(parseStudioFile(text,'character',validate),draft);
    assert.equal('cost' in draft,side==='ally');
    assert.equal('respawn' in draft,side==='ally');
    assert.equal('drop' in draft,side==='enemy');
    assert.throws(()=>parseStudioFile(text,'stage',validate));
  }
});
test('キャラ作成：段ごとの判定は両端を含み、敵と味方の向きを反転しても同じ前方距離に当たる',()=>{
  for(const side of ['ally','enemy']){
    const result=analyzeCharacter(validate(fixture(side)));
    assert.equal(result.forward,side==='ally'?-1:1);
    assert.deepEqual(result.geometry.ranges[1],side==='ally'?[-1400,-400]:[400,1400]);
    assert.equal(result.at(-20.25),0);
    assert.equal(result.at(-20),120);
    assert.equal(result.at(99.75),440);
    assert.equal(result.at(100),650);
    assert.equal(result.at(100.25),530);
    assert.equal(result.at(350),210);
    assert.equal(result.at(350.25),0);
    assert.equal(result.distribution.peak,650);
    assert.equal(result.rows[12].hit,2);
    assert.equal(result.rows[11],undefined);
  }
});
test('キャラ作成：モーション長と最終段発生＋間隔の大きい方を周期に採用する',()=>{
  const draft=fixture('ally');
  const slow=analyzeCharacter(validate(draft));
  assert.equal(slow.cycle,59);
  assert.equal(slow.dps,650*30/59);
  assert.equal(analyzeCharacter(validate(fixture('enemy'))).dps,330);
  assert.equal(slow.backswing,25);
  assert.equal(slow.wait,15);
  const fast=analyzeCharacter(validate({...draft,intervalRaw:0}));
  assert.equal(fast.cycle,45);
  assert.equal(fast.wait,1);
  assert.equal(fast.dps,650*30/45);
  const first=analyzeCharacter(validate({...draft,animationLength:1,intervalRaw:0,
    attacks:[{frame:0,damage:0,from:0,to:0}]}));
  assert.equal(first.cycle,1);
  assert.equal(first.rows[0].hit,1);
  assert.equal(first.at(0),0);
});
test('キャラ作成：未対応の項目や他陣営の設定、範囲外の数値を混ぜない',()=>{
  const draft=fixture('enemy');
  for(const values of [
    {side:'unit'},{side:null},{name:'  '},{name:'a\nb'},{description:1},{area:'true'},
    {hp:0},{hp:NaN},{knockbacks:1.1},{range:Infinity},{speed:-1},{drop:'10'},
    {cost:10},{talent:1},{assets:{image:'x'}},{assets:{maanim:'x'.repeat(1048577)}},
    {attacks:[]},{attacks:[...draft.attacks,draft.attacks[0]]},
  ])assert.throws(()=>validate({...draft,...values}));
  assert.deepEqual(validate({...draft,assets:{mamodel:'[途中]'}}).assets,
    {mamodel:'[途中]',imgcut:'',maanim:''});
});
test('キャラ作成：順序・長さ・判定範囲の不整合は入力欄まで特定する',()=>{
  const draft=fixture('ally'),[first,second]=draft.attacks;
  for(const [input,field] of [
    [{frame:first.frame},'frame'],[{frame:0},'frame'],[{frame:45},'frame'],
    [{to:second.from-1},'to'],[{damage:1.5},'damage'],[{from:null},'from'],
  ])assert.throws(()=>validate({...draft,attacks:[first,{...second,...input}]}),
    {field:'attacks.1.'+field});
});
