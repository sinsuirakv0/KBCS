import test from 'node:test';
import assert from 'node:assert/strict';
import {createStudioStore,serializeStudioFile,parseStudioFile} from '../src/shared/ui/studio-files.js';
import {createCharacter,validateCharacter} from '../src/features/character-studio/model.js';
import {validateAssetTexts} from '../src/features/asset-studio/project.js';
import {encodeStudioPack,decodeStudioPack} from '../studio-pack-format.js';
import {listPackDrafts,previewPack,exportPack,inspectPack,importPack} from '../studio-pack-data.js';

const validate=value=>validateCharacter(value,validateAssetTexts);
const source={
  kind:'unit',id:4,form:1,motion:'02',region:'jp',version:'16.0.4',buildId:'jp-test',
  revision:'a'.repeat(40),types:['mamodel','imgcut','maanim','png'],
};
const sample=(types=source.types)=>validate({...createCharacter('ally'),catalogSource:{...source,types},
  assets:{mamodel:'LOCAL_MODEL_edited',imgcut:'LOCAL_CUT',maanim:'LOCAL_MOTION'}});

test('既存キャラを編集した下書きを端末に保ち、JSONとパックへは参照だけを渡す',()=>{
  const values=new Map(),storage={
    get length(){return values.size;},key:i=>[...values.keys()][i],
    getItem:key=>values.get(key)??null,setItem:(key,value)=>values.set(key,value),removeItem:key=>values.delete(key),
  };
  const draft=sample(),store=createStudioStore('character',storage);
  store.save(draft,'original');
  assert.deepEqual(store.open('original'),draft);
  const text=serializeStudioFile('character',draft,validate);
  assert.equal(text.includes('LOCAL_'),false);
  const shared={...draft,assets:null};
  assert.deepEqual(parseStudioFile(text,'character',validate),shared);
  const entries=listPackDrafts(storage),selected=new Set(['character:original']);
  const before=previewPack(entries,selected),bytes=exportPack(entries,selected,undefined,storage);
  assert.equal(before.assetsCount,0);
  assert.deepEqual(before.entries[0].catalogSource,source);
  assert.equal(new TextDecoder().decode(bytes).includes('LOCAL_'),false);
  const preview=inspectPack(bytes);
  assert.deepEqual(before,preview);
  assert.equal(importPack(preview,storage),1);
  assert.deepEqual(store.open('original'),draft);
  assert.deepEqual(store.open(store.list().find(item=>item.id!=='original').id),shared);
});

test('既存素材に自作の形式を組み合わせた場合は自作分だけ外部へ出す',()=>{
  const draft=sample(['mamodel','imgcut','png']);
  draft.assets.maanim='自作モーション';
  const bytes=encodeStudioPack([{kind:'character',id:'mixed',data:draft}]);
  const {entries,manifest}=decodeStudioPack(bytes);
  assert.deepEqual(manifest.entries[0].assets,['maanim']);
  assert.deepEqual(entries[0].data.assets,{mamodel:'',imgcut:'',maanim:'自作モーション'});
  assert.equal(new TextDecoder().decode(bytes).includes('LOCAL_'),false);
  assert.equal(draft.assets.mamodel,'LOCAL_MODEL_edited');
  assert.deepEqual(parseStudioFile(serializeStudioFile('character',draft),'character',validate),entries[0].data);
});

test('書出元を偽装した素材本文・任意のパス・未対応の版情報を受け入れない',()=>{
  const data=sample();
  const file=JSON.stringify({kind:'character',schemaVersion:1,data});
  assert.throws(()=>parseStudioFile(file,'character',validate),/参照だけ/);
  for(const extra of [{url:'example'},{motion:'../test'},{version:'1/2'},{revision:'unknown'},{types:['png','png']}]){
    const altered={...data,catalogSource:{...source,...extra}};
    assert.throws(()=>validate(altered),/参照/);
    assert.throws(()=>encodeStudioPack([{kind:'character',id:'invalid',data:altered}]),/参照/);
  }
});
