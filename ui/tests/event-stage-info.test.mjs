import assert from 'node:assert/strict';
import {test} from 'node:test';
import {stageEventDetails,stageEventIndexFacts} from '../src/features/events/stage-info.js';

const db={schemaVersion:2,buildId:'same-generation',revision:'same-revision',gameVersion:'16.1.0'};
const map={
  key:'S173',nativeId:1173,stages:['S173-0'],stars:[100],clearLimit:1,rewardResetType:1,
  hiddenAfterClear:false,acquisitionId:106,nativeMode:3,
  conditions:[{kind:'表示',message:'日本編第1章'},{kind:'挑戦',message:'未来編第1章'},{kind:'表示',minStage:1,message:'一部の面だけ'}],
};
const detail={...db,maps:[map],rewards:{1:{name:'トレジャーレーダー'},11:{name:'にゃんこチケット'}},stages:[{
  id:'S173-0',map:'S173',name:'本気メタル降臨',listed:true,difficulty:6.1,rewardMode:1,
  rawRewards:['500','8333','33','100','33','100','11','5','1','0','1','1','-1'],
  drops:[{kind:'normal',id:11,count:5,weight:100,sourceColumn:5},{kind:'normal',id:1,count:1,weight:0,sourceColumn:9}],
}]};
test('関連マップは同一build・revisionかつ同一IDだけ。クロス版や複数マップの応答を拒否する',()=>{
  assert.equal(stageEventIndexFacts({...map,key:'../S173'},db),null);
  const match=stageEventIndexFacts(map,db);
  assert.equal(match.count,1);assert.deepEqual(match.stars,[100]);
  for(const patch of [{revision:'another-revision'},{buildId:'another-build'},{gameVersion:'15.7.2'},
    {maps:[{...map,nativeId:1174}]},{maps:[map,map]}]){
    assert.equal(stageEventDetails(match,{...detail,...patch}),null);
  }
  const facts=stageEventDetails(match,detail);
  assert.deepEqual(facts.rows,[['クリア上限','1回'],['報酬リセット','報酬のみ'],['クリア後','表示'],['難易度','6.1']]);
  assert.deepEqual(facts.conditions,[['表示条件','日本編第1章'],['挑戦条件','未来編第1章']]);
  assert.deepEqual(facts.rewards,[['本気メタル降臨','にゃんこチケット ×5（条件付き）']]);
  assert.equal(stageEventDetails(match,{...detail,maps:[{...map,rewardResetType:3}]}).rows[1][1],'方式 3（詳細未確認）');
});
