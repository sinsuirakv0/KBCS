import assert from 'node:assert/strict';
import test from 'node:test';
import {createStudioStore} from '../src/shared/ui/studio-files.js';
import {createCharacter} from '../src/features/character-studio/model.js';
import {newStage,newSpawn} from '../src/features/stage-studio/model.js';
import {listPackDrafts,previewPack,exportPack,inspectPack,importPack,packImage,readPackPng,inspectPackFile} from '../studio-pack-data.js';

function device(){
  const values=new Map([['settings','untouched'],['kbcs:studio:v1:character:broken','{']]);
  const storage={
    get length(){return values.size;},key:i=>[...values.keys()][i],
    getItem:key=>values.get(key)??null,setItem:(key,value)=>values.set(key,value),removeItem:key=>values.delete(key),
  };
  return {storage,values,characters:createStudioStore('character',storage),stages:createStudioStore('stage',storage)};
}
function sample(){
  const target=device(),{characters,stages,storage}=target;
  const ally={...createCharacter('ally'),name:'非選択の作品'};
  const enemy={...createCharacter('enemy'),name:'自作の敵',assets:{maanim:'作成中の素材'}};
  const spawn={...newSpawn(),source:'character',id:'same',name:'選択した時の敵'};
  const stage={...newStage(),spawns:[spawn,{...spawn,first:10},{...newSpawn(),source:'catalog',id:'17'},newSpawn()]};
  characters.save(ally,'other');characters.save(enemy,'same');stages.save(stage,'same');
  return {...target,drafts:listPackDrafts(storage),selected:new Set(['character:same','stage:same'])};
}

test('作品パック：同じIDのステージと敵を区別し、自作の敵は明示的に選ぶまで含めない',()=>{
  const {drafts,storage,selected}=sample();
  selected.delete('character:same');
  const preview=previewPack(drafts,selected);
  assert.deepEqual(preview.missing,[{id:'same',name:'自作の敵',count:2,available:true}]);
  assert.equal(preview.entries.length,1);
  assert.equal(preview.entries[0].path,'stages/001.json');
  assert.equal(preview.references[0].name,'選択した時の敵');
  assert.throws(()=>exportPack(drafts,selected,undefined,storage),/自作敵/);
  selected.add('character:same');
  const ready=previewPack(drafts,selected),bytes=exportPack(drafts,selected,undefined,storage);
  assert.equal(ready.error,'');
  assert.deepEqual([ready.referenceCount,ready.catalogCount,ready.manualCount,ready.assetsCount],[2,1,1,1]);
  assert.equal(ready.size,bytes.length);
  assert.deepEqual(ready.entries.map(item=>item.referenceCount),[2,2]);
  assert.equal(new TextDecoder().decode(bytes).includes('非選択の作品'),false);
  assert.deepEqual(inspectPack(bytes),ready);
});

test('作品パック：削除や別画面での上書き後に古い内容を出力しない',()=>{
  const {drafts,storage,selected,characters}=sample();
  const entry=characters.list().find(row=>row.id==='same');
  characters.save({...createCharacter('ally'),name:'同名の味方'},entry.id,entry.updatedAt);
  assert.throws(()=>exportPack(drafts,selected,undefined,storage),/変更され/);
  const unavailable=previewPack(listPackDrafts(storage),selected);
  assert.equal(unavailable.missing[0].available,false);
  characters.remove('same');
  assert.throws(()=>exportPack(drafts,selected,undefined,storage),/見つかりません/);
  assert.ok(previewPack(listPackDrafts(storage),selected).error);
  assert.deepEqual(previewPack(drafts,new Set()).entries,[]);
});

test('作品パック：確認前は保存せず、新しいIDで敵への参照だけを付け直す',()=>{
  const {drafts,storage,selected,characters,stages,values}=sample();
  const before=new Map(values),preview=inspectPack(exportPack(drafts,selected,undefined,storage));
  assert.deepEqual(values,before);
  assert.throws(()=>importPack({...preview},storage),/確認/);
  preview.entries[0].name='変更は無視される';
  assert.equal(importPack(preview,storage),2);
  assert.throws(()=>importPack(preview,storage),/確認/);
  for(const [key,value] of before)assert.equal(values.get(key),value);
  const enemy=characters.list().find(item=>item.side==='enemy'&&item.id!=='same');
  const stage=stages.open(stages.list().find(item=>item.id!=='same').id);
  assert.equal(enemy.name,'自作の敵');
  assert.equal(characters.open(enemy.id).assets.maanim,'作成中の素材');
  assert.deepEqual(stage.spawns.map(row=>row.id),[enemy.id,enemy.id,'17','']);
  assert.equal(stage.spawns[0].name,'選択した時の敵');
});

test('作品パック：容量不足なら追加した分だけ戻し、元の保存や破損データに触れない',()=>{
  const {drafts,storage,selected,characters,values}=sample();
  const before=new Map(values),preview=inspectPack(exportPack(drafts,selected,undefined,storage));
  const put=storage.setItem;
  storage.setItem=(key,value)=>{
    if(key.startsWith('kbcs:studio:v1:stage:'))throw Error('quota');
    put(key,value);
  };
  assert.throws(()=>characters.save(createCharacter('enemy'),'broken',null),/同じ保存ID/);
  assert.throws(()=>importPack(preview,storage),/空き容量/);
  assert.deepEqual(values,before);
  storage.setItem=put;
  assert.equal(importPack(preview,storage),2);
});

test('作品パック：指定した画像だけを保持し、確認時に1枚ずつ展開して保存には渡さない',async t=>{
  const {drafts,storage,selected,characters}=sample();
  const current=globalThis.createImageBitmap;
  t.after(()=>{if(current)globalThis.createImageBitmap=current;else delete globalThis.createImageBitmap;});
  let closed=0;
  globalThis.createImageBitmap=async()=>({width:1,height:1,close:()=>closed++});
  const raw=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=','base64');
  const png=await readPackPng(new File([raw],'私の画像.PNG'));
  const images=new Map([['same',png],['other',png]]);
  const preview=previewPack(drafts,selected,images);
  assert.equal(preview.pngCount,1);
  assert.equal(preview.entries[0].pngPath,'images/001.png');
  assert.equal(preview.entries[1].pngPath,undefined);
  const archive=exportPack(drafts,selected,images,storage);
  assert.equal(archive.length,preview.size);
  assert.equal(new TextDecoder().decode(archive).includes('私の画像'),false);
  const file=new File([archive],'確認.kbczip');
  const before=await inspectPackFile(file);
  assert.equal(closed,2);
  const image=packImage(before,'same');image[0]=0;
  assert.deepEqual(packImage(before,'same'),png);
  assert.throws(()=>packImage(before,'other'),/PNG/);
  assert.equal(importPack(before,storage),2);
  assert.throws(()=>packImage(before,'same'),/PNG/);
  for(const {id} of characters.list())assert.equal(Object.hasOwn(characters.open(id),'png'),false);
  globalThis.createImageBitmap=async()=>{throw Error('decode');};
  await assert.rejects(inspectPackFile(file),/PNG画像/);
  await assert.rejects(readPackPng(new File([raw],'not.png.exe')),/\.png/);
  await assert.rejects(readPackPng({name:'test.png',size:4*1024*1024+1}),/4 MiB/);
});
