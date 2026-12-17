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
    const expected=`命中時のHP50%以下で鈍足の発動率 ${before}%→${2*before}%／鈍足時間は基本50Fのまま`;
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
    assert.match(html,/発動率 25%→50%／鈍足時間は基本50F→65F/);
    assert.match(html,/img015\.png/);
  }
  const generic=abilityText({...enemy.abilities[0],target:'all',targetLabel:'対象の妨害',chanceBonus:25,durationBonus:15},false);
  assert.match(generic,/対象の妨害：発動率 \+25ポイント／基本時間 \+15F/);
  assert.doesNotMatch(generic,/鈍足|NaN|undefined/);
});
