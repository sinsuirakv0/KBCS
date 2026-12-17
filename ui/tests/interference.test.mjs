import test from 'node:test';
import assert from 'node:assert/strict';
import {abilityText} from '../src/shared/game/database-view.js';
import {enemyAbilitiesHtml} from '../src/shared/game/enemy-view.js';
import {unitSheetHtml} from '../src/features/units/sheet.js';

test('JP16.1の妨害効果アップは本来の鈍足時間と区別して詳細・編成・ヒントに表示する',()=>{
  const db={imageBase:'/',propertyAtlas:{path:'img015.png',width:1200,height:1240,icons:{'interference-up':[1,1200,40,40]}}};
  for (const before of [25,50]) {
    const boost={key:'interference-up',label:'妨害効果アップ',threshold:50,target:'slow',baseFrames:50,before,after:before*2};
    const slow={key:'slow',label:'動きを遅くする',probability:before,duration:50};
    const form={index:0,code:'f',name:'強化確認',targets:[],attackType:'範囲',ranges:[],abilities:[slow,boost]};
    const expected=`攻撃側の残りHP50%以下で鈍足：発動率 ${before}%→${2*before}%／基本時間 50Fのまま`;
    assert.equal(abilityText(boost,false),'妨害効果アップ：'+expected);
    for (const detail of [false,true]) {
      const html=unitSheetHtml(db,{id:888,rarity:4},{form,stats:{attacks:[10]}},{seconds:false},'',{detail});
      assert.ok(html.includes(expected));
      assert.ok(html.replace(/<[^>]+>/g,'').includes(expected));
      assert.match(html,/img015\.png/);
      assert.match(html,/50F/);
      assert.doesNotMatch(html,/未実装|undefined|NaN/);
    }
  }
});

test('敵の鈍足強化は確率・持続を別々に表示し、全体指定を鈍足と混同しない',()=>{
  const db={imageBase:'/',propertyAtlas:{path:'img015.png',width:1200,height:1240,icons:{'interference-up':[1,1200,40,40]}}};
  const enemy={abilities:[{key:'interference-up',label:'妨害効果アップ',threshold:50,target:'slow',before:25,after:50,baseFrames:50,afterFrames:65}]};
  for(const compact of [false,true]){
    const html=enemyAbilitiesHtml(db,enemy,{seconds:false},{},compact);
    assert.match(html,/発動率 25%→50%／基本時間 50F→65F/);
    assert.match(html,/img015\.png/);
  }
  const generic=abilityText({...enemy.abilities[0],target:'all',targetLabel:'対象の妨害',chanceBonus:25,durationBonus:15},false);
  assert.match(generic,/対象の妨害：発動率 \+25ポイント／基本時間 \+15F/);
  assert.doesNotMatch(generic,/鈍足|NaN|undefined/);
});

test('原本と同じ計算済みの持続値を味方・敵の詳細で表示し、登録済みの基本値は変えない',()=>{
  const ability={key:'interference-up',label:'妨害効果アップ',threshold:50,target:'all',effects:[
    {target:'stop',targetLabel:'停止',before:100,after:100,baseFrames:50,afterFrames:65},
    {target:'knockback',targetLabel:'ふっとばし',before:20,after:20},
  ]};
  assert.equal(abilityText(ability,false),
    '妨害効果アップ：攻撃側の残りHP50%以下で停止：発動率 100%（変化なし）／基本時間 50F→65F、ふっとばし：発動率 20%（変化なし）');
  assert.match(abilityText(ability,true),/1\.67秒→2\.17秒/);
  assert.match(abilityText({...ability,effects:[]},false),/対応する基礎妨害なし/);
});

test('敵詳細へのステージ行倍率を100万％で切り捨てない',async()=>{
  const {readEnemySettings}=await import('../src/shared/game/enemy-stats.js');
  const params=new URLSearchParams({health:'7000000',attack:'22000000'});
  const settings=readEnemySettings(params);
  assert.equal(settings.health,7000000);
  assert.equal(settings.attack,22000000);
});
