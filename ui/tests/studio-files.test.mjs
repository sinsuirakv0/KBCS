import assert from 'node:assert/strict';
import test from 'node:test';
import {createStudioStore,parseStudioFile,serializeStudioFile,studioFileLimit} from '../src/shared/ui/studio-files.js';

function storage(){
  const area=new Map([['regular:settings','123']]);
  return {
    get length(){return area.size;},
    key:i=>[...area.keys()][i],
    getItem:id=>area.get(id)??null,
    setItem:(id,value)=>area.set(id,value),
    removeItem:id=>area.delete(id),
  };
}

test('キャラとステージの保存領域を分離し、破損データを他に波及させない',()=>{
  const device=storage(),characters=createStudioStore('character',device),stages=createStudioStore('stage',device);
  characters.save({name:'試験キャラ',side:'enemy'},'example');
  stages.save({name:'試験ステージ'},'example');
  device.setItem('kbcs:studio:v1:character:bad','{');
  assert.equal(characters.list().length,1);
  assert.equal(characters.list()[0].side,'enemy');
  assert.equal(stages.open('example').name,'試験ステージ');
  assert.throws(()=>characters.remove('../regular:settings'));
  stages.remove('example');
  assert.equal(characters.open('example').name,'試験キャラ');
  assert.equal(device.getItem('regular:settings'),'123');
});
test('別タブの変更・保存容量不足で元データを上書きしない',()=>{
  const device=storage(),store=createStudioStore('stage',device);
  const original=store.save({name:'保存前'},'local');
  const updated=store.save({name:'保存後'},'local',original.updatedAt);
  assert.throws(()=>store.save({name:'別画面'},'local',original.updatedAt),/別の画面/);
  assert.throws(()=>store.remove('local',original.updatedAt),/別の画面/);
  device.setItem=()=>{throw Error('quota');};
  assert.throws(()=>store.save({name:'容量不足'},'local',updated.updatedAt),/保存できません/);
  assert.equal(store.open('local').name,'保存後');
});
test('UTF-8 JSON往復とページ固有の検証',()=>{
  const value={name:'試験 <b>例</b>',hp:450},text=serializeStudioFile('character',value);
  assert.deepEqual(parseStudioFile('\uFEFF'+text,'character'),value);
  assert.throws(()=>parseStudioFile(text,'stage'),/種類/);
  assert.throws(()=>parseStudioFile(JSON.stringify({...JSON.parse(text),unsupported:1}),'character'),/未対応/);
  assert.throws(()=>parseStudioFile(JSON.stringify({...JSON.parse(text),updatedAt:1}),'character'),/保存履歴/);
  assert.throws(()=>parseStudioFile(text,'character',()=>{throw Error('HP範囲外');}),/HP範囲外/);
  assert.throws(()=>parseStudioFile(text.replace('"schemaVersion":1','"schemaVersion":2'),'character'),/バージョン/);
  assert.throws(()=>serializeStudioFile('character',{name:'a'.repeat(121)}),/名前/);
});
test('サイズ・階層・非数・予約キーと不正な種類を拒否',()=>{
  assert.throws(()=>serializeStudioFile('stage',{name:'試験',text:'あ'.repeat(Math.ceil(studioFileLimit/3))}),/2 MiB/);
  assert.throws(()=>parseStudioFile(' '.repeat(studioFileLimit+1),'stage'),/2 MiB/);
  assert.throws(()=>serializeStudioFile('stage',{name:'試験',data:Array.from({length:40}).reduce(v=>[v],1)}),/階層/);
  assert.throws(()=>serializeStudioFile('stage',{name:'試験',hp:Infinity}),/数値/);
  assert.throws(()=>parseStudioFile('{"schemaVersion":1,"kind":"stage","data":{"name":"X","__proto__":{}}}','stage'),/許可/);
  assert.throws(()=>createStudioStore('official',storage()),/種類/);
});
