import {parseStudioFile,serializeStudioFile} from './src/shared/ui/studio-files.js';
import {transferData} from './src/shared/ui/studio-transfer.js';
import {validateCharacter} from './src/features/character-studio/model.js';
import {validateAssetTexts,assetTypes} from './src/features/asset-studio/project.js';
import {validateStage} from './src/features/stage-studio/model.js';
import {studioPackCount,studioPackLimit,studioPngLimit,crc32,storedSize,readStoredZip,writeStoredZip} from './studio-pack-zip.js';

export {studioPackCount,studioPackLimit,studioPngLimit};
export const studioPackPixelLimit=64*1024*1024;
const encoder=new TextEncoder(),decoder=new TextDecoder('utf-8',{fatal:true,ignoreBOM:true});
const format='kbcs-studio-pack';
const character=data=>validateCharacter(data,validateAssetTexts);

const signature=[137,80,78,71,13,10,26,10];
const depths={0:[1,2,4,8,16],2:[8,16],3:[1,2,4,8],4:[8,16],6:[8,16]};
const colors={gAMA:4,cHRM:32,sRGB:1};
function pngCheck(valid){
  if(!valid)throw Error('静止PNGの形式またはチェックサムが不正です。');
}

// 画像を展開する前の構造検査。画素のデコードは画面側が一枚ずつ行う。
export function validateStudioPng(bytes){
  if(!(bytes instanceof Uint8Array)||bytes.length>studioPngLimit)
    throw Error('自作PNGは1枚4 MiB以下にしてください。');
  pngCheck(signature.every((byte,i)=>bytes[i]===byte));
  const view=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength),seen=new Set();
  let width,height,color,depth,palette=0,compressed=0,zlib=0,offset=8,chunks=0;
  while(offset<bytes.length){
    pngCheck(++chunks<=4096&&offset+12<=bytes.length);
    const length=view.getUint32(offset),start=offset+8,end=start+length;
    pngCheck(end+4<=bytes.length);
    const type=String.fromCharCode(...bytes.subarray(offset+4,start));
    pngCheck(crc32(bytes.subarray(offset+4,end))===view.getUint32(end));
    const data=bytes.subarray(start,end);
    offset=end+4;
    pngCheck(seen.size||type==='IHDR');
    pngCheck(!seen.has(type)||type==='IDAT');
    pngCheck(!seen.has('IDAT')||type==='IDAT'||type==='IEND');
    if(type==='IHDR'){
      pngCheck(length===13);
      width=view.getUint32(start);height=view.getUint32(start+4);
      if(!width||!height||width>4096||height>4096)throw Error('PNGの幅と高さは各1〜4096pxにしてください。');
      depth=data[8];color=data[9];
      pngCheck(depths[color]?.includes(depth)&&!data[10]&&!data[11]&&data[12]<=1);
    }else if(type==='PLTE'){
      pngCheck(!seen.has('tRNS')&&!seen.has('bKGD')&&[2,3,6].includes(color));
      pngCheck(length>=3&&length<=768&&length%3===0);
      palette=length/3;
      pngCheck(color!==3||palette<=2**depth);
    }else if(type==='tRNS'||type==='bKGD'){
      const transparent=type==='tRNS';
      if(color===3)pngCheck(transparent?length>0&&length<=palette:length===1&&data[0]<palette);
      else{
        pngCheck(!transparent||color===0||color===2);
        pngCheck(length===(color===0||color===4?2:6));
        for(let i=0;i<length;i+=2)pngCheck(view.getUint16(start+i)<2**depth);
      }
    }else if(Object.hasOwn(colors,type)){
      pngCheck(!palette&&length===colors[type]);
      if(type==='sRGB')pngCheck(data[0]<=3);
      if(type==='gAMA')pngCheck(view.getUint32(start)>0);
    }else if(type==='pHYs'){
      pngCheck(length===9&&data[8]<=1);
    }else if(type==='sBIT'){
      pngCheck(!palette&&length===({0:1,2:3,3:3,4:2,6:4})[color]);
      pngCheck(data.every(value=>value>0&&value<=(color===3?8:depth)));
    }else if(type==='IDAT'){
      pngCheck(color!==3||palette>0);
      for(let i=0;i<length&&compressed+i<2;i++)zlib=zlib*256+data[i];
      compressed+=length;
    }else if(type==='IEND'){
      // zlib: DEFLATE、窓32 KiB以下、外部辞書なし、ヘッダー検査値。
      pngCheck(!length&&offset===bytes.length&&compressed>=8&&zlib<0x8000&&
        (zlib&0x0f20)===0x0800&&zlib%31===0);
      return {width,height};
    }else throw Error('アニメPNGや未対応の付加情報を含む画像です。付加情報のない静止PNGを選んでください。');
    seen.add(type);
  }
  pngCheck(false);
}

// 保存名・IDはファイル名にせず、種類ごとに固定の連番を付ける。選択中の不足一覧にも使う。
export function studioPackPaths(entries){
  if(!Array.isArray(entries)||entries.length>studioPackCount)throw Error('作品は128件まで選べます。');
  const seen=new Set(),counter={character:0,stage:0};
  const items=Array.from(entries,item=>{
    const {kind,id,data,png}=item??{};
    if((kind!=='character'&&kind!=='stage')||typeof id!=='string'||!/^[a-zA-Z0-9_-]{1,80}$/.test(id))
      throw Error('作品の種類または保存IDが不正です。');
    const key=kind+':'+id;
    if(seen.has(key))throw Error('同じ作品が重複しています。');
    seen.add(key);
    if(png!==undefined&&(kind!=='character'||!(png instanceof Uint8Array)))
      throw Error('PNGは自作キャラごとに画像ファイルを選択してください。');
    return png===undefined?{kind,id,data}:{kind,id,data,png};
  });
  items.sort((a,b)=>a.kind===b.kind?(a.id===b.id?0:a.id<b.id?-1:1):(a.kind==='character'?-1:1));
  return items.map(item=>{
    const number=String(++counter[item.kind]).padStart(3,'0');
    const path=item.kind+'s/'+number+'.json';
    return item.png?{...item,path,pngPath:'images/'+number+'.png'}:{...item,path};
  });
}

function manifestFor(entries){
  const enemies=new Set(entries.filter(e=>e.kind==='character'&&e.data.side==='enemy').map(e=>e.id));
  const records=entries.map(({kind,id,path,data,pngPath})=>{
    const record={kind,id,path,name:data.name};
    if(kind==='character'){
      const assets=assetTypes.filter(type=>data.assets?.[type]);
      return {...record,side:data.side,assets,...(pngPath?{png:pngPath}:{})};
    }
    const enemyIds=new Set(),catalogIds=new Set();
    let manualRows=0;
    for(const row of data.spawns){
      if(row.source==='character'){
        if(!enemies.has(row.id))throw Error('「'+data.name+'」の自作敵「'+row.name+'」も選択してください。');
        enemyIds.add(row.id);
      }else if(row.source==='catalog')catalogIds.add(row.id);
      else manualRows++;
    }
    return {...record,enemyIds:[...enemyIds],catalogIds:[...catalogIds],manualRows};
  });
  // ステージには敵IDと選択時の名前だけが残る。現在のDBを参照元として補わない。
  return {format,schemaVersion:1,pngIncluded:entries.some(entry=>entry.pngPath!=null),catalog:{region:null,version:null},entries:records};
}
function textOf(file){
  try{return decoder.decode(file.bytes);}
  catch{throw Error('作品パックのJSONはUTF-8で指定してください。');}
}
function mismatch(){throw Error('作品パックの目録と内容が一致しません。');}

// 個別JSONの検査と形式は既存の作成画面と共通。保存日時や編集中の端末状態は含めない。
function build(items,source){
  const entries=studioPackPaths(items),files=[];
  if(!entries.length)throw Error('作品を1件以上選択してください。');
  let total=0;
  entries.forEach((entry,index)=>{
    const {kind,path}=entry,validate=kind==='character'?character:validateStage;
    const file=source?.[index+1];
    if(file&&file.path!==path)mismatch();
    const text=file&&textOf(file);
    entry.data=file?parseStudioFile(text,kind,validate):transferData(kind,validate(entry.data));
    const canonical=serializeStudioFile(kind,entry.data);
    if(file&&text!==canonical)mismatch();
    const bytes=file?file.bytes:encoder.encode(canonical);
    total+=bytes.length;
    if(total>studioPackLimit)throw Error('作品パックは16 MiB以下にしてください。');
    files.push({path,bytes});
  });
  let pixels=0;
  for(const {png,pngPath} of entries){
    if(!png)continue;
    total+=png.length;
    if(total>studioPackLimit)throw Error('作品パックは16 MiB以下にしてください。');
    const {width,height}=validateStudioPng(png);
    pixels+=width*height;
    if(pixels>studioPackPixelLimit)throw Error('PNGはパック全体で67,108,864画素以下にしてください。');
    files.push({path:pngPath,bytes:png});
  }
  const manifest=manifestFor(entries);
  files.unshift({path:'manifest.json',bytes:encoder.encode(JSON.stringify(manifest))});
  const size=storedSize(files);
  return {files,preview:{entries,manifest,size}};
}
export function prepareStudioPack(entries){return build(entries).preview;}
export function encodeStudioPack(entries){return writeStoredZip(build(entries).files);}
export function decodeStudioPack(bytes){
  const files=readStoredZip(bytes),text=textOf(files[0]);
  let manifest;
  try{manifest=JSON.parse(text);}
  catch{throw Error('作品パックの目録を読み取れません。');}
  if(manifest?.format!==format||manifest.schemaVersion!==1)throw Error('作品パックの種類またはバージョンが違います。');
  const records=manifest.entries;
  if(!Array.isArray(records)||!records.length||records.length>studioPackCount||records.length>=files.length)mismatch();
  // 画像は全作品のJSONの後に、対応するキャラの番号順で格納する。
  let next=records.length+1;
  const items=records.map(record=>{
    const {kind,id,png}=record??{};
    if(png===undefined)return {kind,id};
    const file=files[next++];
    if(kind!=='character'||!file||file.path!==png)mismatch();
    return {kind,id,png:file.bytes};
  });
  if(next!==files.length)mismatch();
  const {preview}=build(items,files);
  if(JSON.stringify(preview.manifest)!==text)mismatch();
  return preview;
}
