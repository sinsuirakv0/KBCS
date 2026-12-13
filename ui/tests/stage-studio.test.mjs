import assert from 'node:assert/strict';
import test from 'node:test';
import {parseStudioFile,serializeStudioFile} from '../src/shared/ui/studio-files.js';
import {editRows,newStage,newSpawn,rowLimit,validateStage} from '../src/features/stage-studio/model.js';
import {stagePreview} from '../src/features/stage-studio/preview.js';

test('ステージ作成：出現条件・自作敵の控えは種類付きJSONで往復する',()=>{
  const value=newStage();
  Object.assign(value,{bossGuard:true,costMin:200,costMax:0,deployLimit:40,noContinue:true});
  Object.assign(value.spawns[0],{name:'テスト敵',source:'character',id:'char_1-a',count:0,attack:0});
  value.spawns.push({...newSpawn(1),id:'0',source:'catalog',boss:2,health:42,castle:0,first:31});
  const json=serializeStudioFile('stage',value,validateStage);
  assert.deepEqual(parseStudioFile(json,'stage',validateStage),value);
  assert.throws(()=>parseStudioFile(json,'character'),/種類/);
  assert.throws(()=>parseStudioFile(json.replace('"schemaVersion":1','"schemaVersion":2'),'stage',validateStage),/バージョン/);
  const normalized=validateStage(value);
  normalized.spawns[0].name='別の名前';
  assert.equal(value.spawns[0].name,'テスト敵');
});
test('ステージ作成：範囲外、空欄、未対応の設定や壊れた参照を保存しない',()=>{
  for(const invalid of [{name:' '},{name:'改\n行'},{width:0},{castleHealth:1.5},{maxEnemies:51},
    {spawnMin:61},{costMin:21,costMax:20},{deployLimit:-1},{noContinue:'true'},{spawns:null},{unknown:true}]){
    assert.throws(()=>validateStage({...newStage(),...invalid}));
  }
  for(const invalid of [{intervalMin:61},{first:null},{count:'0'},{boss:3},{castle:101},{attack:-1},
    {health:2147483648},{id:'0'},{source:'catalog',id:'-1'},{source:'character',id:' '},{source:'ally'},{unknown:1}]){
    assert.throws(()=>validateStage({...newStage(),spawns:[newSpawn(),{...newSpawn(1),...invalid}]}),
      error=>error.row===1&&error.message.includes('2行目'));
  }
});
test('ステージ作成：行の挿入・複製・並べ替え・全削除と上限',()=>{
  const rows=[];
  assert.equal(editRows(rows,-1,'add'),0);
  assert.equal(editRows(rows,0,'duplicate'),1);
  rows[1].name='複製';
  assert.equal(rows[0].name,'敵1');
  assert.equal(editRows(rows,1,'up'),0);
  assert.equal(rows[0].name,'複製');
  assert.equal(editRows(rows,0,'up'),0);
  assert.equal(editRows(rows,0,'down'),1);
  assert.equal(rows[1].name,'複製');
  assert.equal(editRows(rows,1,'remove'),0);
  assert.equal(editRows(rows,0,'remove'),-1);
  assert.match(stagePreview(validateStage({...newStage(),spawns:rows})),/敵の出現設定なし/);
  for(let i=0;i<rowLimit;i++)editRows(rows,i-1,'add');
  assert.doesNotThrow(()=>validateStage({...newStage(),spawns:rows}));
  assert.throws(()=>editRows(rows,rowLimit-1,'duplicate'),/行まで/);
  assert.throws(()=>validateStage({...newStage(),spawns:[...rows,newSpawn()]}),/行まで/);
});
test('ステージ作成：詳細表は不活性・無制限と秒/Fを区別し、名前をテキストで表示',()=>{
  const stage=newStage();
  stage.name='<ステージ>';
  stage.spawns[0].name='<敵>&';
  stage.spawns.push({...newSpawn(1),count:0,first:45,intervalMin:30,intervalMax:30});
  const normal=stagePreview(stage),narrow=stagePreview(stage,{seconds:true,singlePair:true});
  assert.ok(!normal.includes('<敵>')&&!normal.includes('<ステージ>'));
  for(const value of ['&lt;敵&gt;&amp;','&lt;ステージ&gt;','対象外','無制限','45F','30F〜60F'])assert.ok(normal.includes(value),value);
  assert.match(narrow,/1.5秒/);
  assert.match(narrow,/1秒〜2秒/);
  assert.match(narrow,/colspan="3"/);
  assert.ok(!normal.includes('colspan="3"'));
});
