import assert from 'node:assert/strict';
import test from 'node:test';
import {deflateSync} from 'node:zlib';
import {parseStudioFile,serializeStudioFile} from '../src/shared/ui/studio-files.js';
import {validateAssetTexts} from '../src/features/asset-studio/project.js';
import {createCharacter,validateCharacter} from '../src/features/character-studio/model.js';
import {newStage,newSpawn,validateStage} from '../src/features/stage-studio/model.js';
import {studioPngLimit,validateStudioPng,studioPackPaths,studioPackCount,studioPackLimit,prepareStudioPack,encodeStudioPack,decodeStudioPack} from '../studio-pack-format.js';
import {crc32,readStoredZip,writeStoredZip} from '../studio-pack-zip.js';

const encode=text=>new TextEncoder().encode(text),decode=bytes=>new TextDecoder().decode(bytes);
function drafts(){
  const enemy={...createCharacter('enemy'),name:'自作敵',
    assets:{mamodel:'作業中',imgcut:'試験画像.png',maanim:''}};
  const ally={...createCharacter('ally'),name:'<味方> / : "試験"'};
  const row={...newSpawn(),name:'選択時の敵名',source:'character',id:'z'};
  const stage={...newStage(),spawns:[row,{...row,first:30},{...newSpawn(),source:'catalog',id:'0'},newSpawn()]};
  return [
    {kind:'stage',id:'z',data:stage,updatedAt:1234},
    {kind:'character',id:'z',data:enemy},
    {kind:'character',id:'a',data:ally},
  ];
}

test('作品パック：同じ作品なら順番と保存日時が違っても同じZIP、個別のJSONでも開ける',()=>{
  const items=drafts(),before=structuredClone(items);
  const first=encodeStudioPack(items),preview=prepareStudioPack(items);
  assert.deepEqual(items,before);
  assert.deepEqual(first,encodeStudioPack([...items].reverse().map(item=>({...item,updatedAt:789}))));
  assert.deepEqual([...first.subarray(0,4)],[80,75,3,4]);
  assert.equal(preview.size,first.length);
  const container=new Uint8Array(first.length+5);container.set(first,2);
  assert.deepEqual(decodeStudioPack(container.subarray(2,first.length+2)),preview);
  assert.deepEqual(decodeStudioPack(first.buffer),preview);
  const files=readStoredZip(first);
  assert.deepEqual(files.map(file=>file.path),['manifest.json','characters/001.json','characters/002.json','stages/001.json']);
  const manifest=JSON.parse(decode(files[0].bytes));
  assert.deepEqual(manifest,preview.manifest);
  assert.equal(manifest.pngIncluded,false);
  assert.deepEqual(manifest.catalog,{region:null,version:null});
  assert.deepEqual(manifest.entries[1].assets,['mamodel','imgcut']);
  assert.deepEqual(manifest.entries[2].enemyIds,['z']);
  assert.deepEqual(manifest.entries[2].catalogIds,['0']);
  assert.equal(manifest.entries[2].manualRows,1);
  for(const [i,{kind,id,data,path}] of preview.entries.entries()){
    const validate=kind==='stage'?validateStage:v=>validateCharacter(v,validateAssetTexts);
    assert.equal(id,manifest.entries[i].id);
    assert.equal(path,files[i+1].path);
    const text=decode(files[i+1].bytes);
    assert.equal(text,serializeStudioFile(kind,data,validate));
    assert.deepEqual(parseStudioFile(text,kind,validate),data);
  }
  assert.equal(preview.entries[2].data.spawns[0].name,'選択時の敵名');
  assert.equal(preview.entries[2].data.spawns[1].first,30);
});

test('作品パック：パスの事前表示と依存検査は別。自作敵の不足・味方との取り違えは拒否',()=>{
  const [stage,enemy,ally]=drafts();
  assert.deepEqual(studioPackPaths([]),[]);
  assert.equal(studioPackPaths([stage])[0].path,'stages/001.json');
  assert.throws(()=>prepareStudioPack([stage]),/自作敵/);
  assert.throws(()=>encodeStudioPack([stage,{...ally,id:enemy.id}]),/自作敵/);
  assert.throws(()=>prepareStudioPack([ally,ally]),/重複/);
  for(const id of ['','a/1','x'.repeat(81),12])assert.throws(()=>studioPackPaths([{...ally,id}]),/保存ID/);
  assert.throws(()=>prepareStudioPack([{...ally,kind:'other'}]),/種類/);
  assert.throws(()=>encodeStudioPack([{...ally,data:{...ally.data,hp:0}}]),/体力/);
  assert.throws(()=>encodeStudioPack([{...enemy,data:{...enemy.data,assets:{png:'画像'}}}]),/素材/);
  const solo=decodeStudioPack(encodeStudioPack([ally]));
  assert.equal(solo.entries.length,1);
  assert.equal(solo.entries[0].data.assets,null);
});

test('作品パック：作品件数、個別JSONとZIP全体を上限内に制限する',()=>{
  assert.throws(()=>prepareStudioPack([]),/1件以上/);
  const many=Array.from({length:studioPackCount},(_,i)=>({kind:'character',id:String(i),data:createCharacter('enemy')}));
  assert.equal(decodeStudioPack(encodeStudioPack(many)).entries.length,studioPackCount);
  assert.throws(()=>studioPackPaths([...many,many[0]]),/128件/);
  assert.throws(()=>decodeStudioPack(new Uint8Array(studioPackLimit+1)),/16 MiB/);
  const large={...many[0].data,assets:{mamodel:'x'.repeat(1024*1024)}};
  assert.throws(()=>encodeStudioPack(many.slice(0,16).map(entry=>({...entry,data:large}))),/16 MiB/);
  assert.throws(()=>encodeStudioPack([{...many[0],data:{...large,assets:{mamodel:'\n'.repeat(1024*1024)}}}]),/2 MiB/);
});

test('作品パック：切断・内容の破損・重複パス・圧縮・目録と中央索引の不一致は読込不可',()=>{
  const archive=encodeStudioPack(drafts()),view=new DataView(archive.buffer);
  const directory=view.getUint32(archive.length-6,true);
  for(const size of [0,18,22,archive.length-1])assert.throws(()=>decodeStudioPack(archive.slice(0,size)));
  for(const pos of [0,6,8,14,18,22,30,44,directory+38,directory+42,directory+46,archive.length-1]){
    const bytes=archive.slice();bytes[pos]^=1;
    assert.throws(()=>decodeStudioPack(bytes),/ZIP/);
  }
  const names=readStoredZip(archive);
  const offset=names[2].bytes.byteOffset-names[2].path.length;
  for(const name of [names[1].path,'../outside-data.txt']){
    assert.equal(name.length,names[2].path.length);
    const bytes=archive.slice();bytes.set(encode(name),offset);
    assert.throws(()=>decodeStudioPack(bytes),/ZIP/);
  }
});

test('作品パック：ZIPとして正常でも版・参照・JSONの検査を省略しない',()=>{
  const archive=encodeStudioPack(drafts());
  function changed(index,edit){
    const files=readStoredZip(archive);
    files[index].bytes=edit(decode(files[index].bytes));
    return ()=>decodeStudioPack(writeStoredZip(files));
  }
  assert.throws(changed(0,text=>encode(text.replace('"schemaVersion":1','"schemaVersion":2'))),/バージョン/);
  assert.throws(changed(0,text=>encode(text.replace('"pngIncluded":false','"pngIncluded":true'))),/目録/);
  assert.throws(changed(0,text=>encode(text.replace('001.json','002.json'))),/目録/);
  assert.throws(changed(1,()=>new Uint8Array([255])),/UTF-8/);
  assert.throws(changed(1,text=>encode(text.replace('"hp":1000','"hp":0'))),/体力/);
  assert.throws(changed(1,text=>encode(text.replace('"hp":1000','"hp":0,"hp":1000'))),/目録/);
  assert.throws(changed(3,text=>encode(text.replace('"id":"z"','"id":"a"'))),/自作敵/);
  assert.throws(changed(3,text=>encode(text.replace('"stage"','"character"'))),/種類/);
});

// 合成の白黒1ビット画像。大きい寸法でも展開バッファは最大約2 MiB。
function chunk(name,data=Buffer.alloc(0)){
  const out=Buffer.alloc(12+data.length);
  out.writeUInt32BE(data.length);out.write(name,4,'ascii');out.set(data,8);
  out.writeUInt32BE(crc32(out.subarray(4,-4)),out.length-4);
  return out;
}
function png(width=2,height=3,{extra=[],color=0,split=false}={}){
  const header=Buffer.alloc(13);
  header.writeUInt32BE(width);header.writeUInt32BE(height,4);header[8]=1;header[9]=color;
  const compressed=deflateSync(Buffer.alloc((Math.ceil(width/8)+1)*height));
  const payload=split?[chunk('IDAT',compressed.subarray(0,1)),chunk('IDAT',compressed.subarray(1))]:[chunk('IDAT',compressed)];
  return Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),chunk('IHDR',header),...extra,...payload,chunk('IEND')]);
}

test('作品パック：明示したキャラだけにPNGを同梱し、対応する連番と画像バイト列を保持',()=>{
  const entries=drafts(),image=png(13,7,{split:true});
  assert.deepEqual(validateStudioPng(image),{width:13,height:7});
  entries[1].png=image;
  const preview=prepareStudioPack(entries),bytes=encodeStudioPack(entries);
  assert.equal(preview.size,bytes.length);
  assert.equal(preview.manifest.pngIncluded,true);
  assert.equal(preview.manifest.entries[0].png,undefined);
  assert.equal(preview.manifest.entries[1].png,'images/002.png');
  assert.equal(preview.entries[1].pngPath,'images/002.png');
  assert.deepEqual(bytes,encodeStudioPack([...entries].reverse()));
  assert.deepEqual(readStoredZip(bytes).map(f=>f.path),
    ['manifest.json','characters/001.json','characters/002.json','stages/001.json','images/002.png']);
  const decoded=decodeStudioPack(bytes);
  assert.deepEqual(decoded.entries[1].png,Uint8Array.from(image));
  assert.deepEqual(encodeStudioPack(decoded.entries),bytes);
  const files=readStoredZip(bytes);
  assert.throws(()=>decodeStudioPack(writeStoredZip(files.slice(0,-1))),/目録/);
  files[0].bytes=encode(decode(files[0].bytes).replace('images/002.png','images/001.png'));
  assert.throws(()=>decodeStudioPack(writeStoredZip(files)),/目録/);
  const broken=readStoredZip(bytes);
  broken.at(-1).bytes[41]^=1;
  assert.throws(()=>decodeStudioPack(writeStoredZip(broken)),/PNG/);
  assert.throws(()=>prepareStudioPack([{...entries[0],png:image},entries[1]]),/PNG/);
  assert.throws(()=>prepareStudioPack([{...entries[1],png:'images/001.png'}]),/PNG/);
});

test('作品パック：PNGの形式、寸法、CRC、終端、チャンク種別を展開前に検査する',()=>{
  const image=png(),badCrc=Buffer.from(image);
  badCrc[30]^=1;
  assert.deepEqual(validateStudioPng(png(1,1,{extra:[chunk('sRGB',Buffer.from([0]))]})),{width:1,height:1});
  for(const value of [new Uint8Array(),encode('画像以外'),image.subarray(0,-1),badCrc,Buffer.concat([image,image]),
    png(0,1),png(4097,1),png(1,4097),png(1,1,{color:3}),png(1,1,{color:9}),
    png(1,1,{extra:[chunk('acTL')]}),png(1,1,{extra:[chunk('tEXt')]}),
    png(1,1,{extra:[chunk('IEND')]}),png(1,1,{extra:[chunk('IDAT',Buffer.alloc(3))]})]){
    assert.throws(()=>validateStudioPng(value),/PNG/);
  }
  assert.throws(()=>validateStudioPng(new Uint8Array(studioPngLimit+1)),/4 MiB/);
});

test('作品パック：画像付き全128件で257ファイル、PNGの総画素上限は64 Mi画素',()=>{
  const image=png(1,1),data=createCharacter('ally');
  const entries=Array.from({length:studioPackCount},(_,i)=>({kind:'character',id:String(i),data,png:image}));
  const bytes=encodeStudioPack(entries);
  assert.equal(readStoredZip(bytes).length,257);
  assert.equal(decodeStudioPack(bytes).entries.at(-1).pngPath,'images/128.png');
  const large=png(4096,4096),max=entries.slice(0,4).map(entry=>({...entry,png:large}));
  assert.equal(decodeStudioPack(encodeStudioPack(max)).entries.length,4);
  assert.throws(()=>prepareStudioPack([...max,entries[4]]),/画素/);
});
