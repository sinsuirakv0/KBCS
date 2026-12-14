import test from 'node:test';
import assert from 'node:assert/strict';
import {abilityText} from '../src/shared/game/database-view.js';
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
