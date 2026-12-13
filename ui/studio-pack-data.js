import {createSessionId} from './src/shared/browser/session-id.js';
import {createStudioStore} from './src/shared/ui/studio-files.js';
import {transferData} from './src/shared/ui/studio-transfer.js';
import {validateCatalogSource} from './src/features/character-studio/catalog-reference.js';
import {validateStage} from './src/features/stage-studio/model.js';
import {
  studioPackPaths,prepareStudioPack,encodeStudioPack,decodeStudioPack,
  studioPackCount,studioPackLimit,studioPngLimit,validateStudioPng,
} from './studio-pack-format.js';

export {studioPackCount,studioPackLimit,studioPngLimit};

const checkedImports=new WeakMap();
const key=entry=>entry.kind+':'+entry.id;
const updated='保存データが変更されました。一覧を更新してから選び直してください。';

export function listPackDrafts(storage){
  return ['character','stage'].flatMap(kind=>
    createStudioStore(kind,storage).list({includeData:true}).map(entry=>({...entry,kind})));
}

function chosen(drafts,selected,images){
  const entries=drafts.filter(entry=>selected.has(key(entry)));
  if(entries.length!==selected.size)throw Error(updated);
  return entries.map(entry=>entry.kind==='character'&&images?.has(entry.id)?
    {...entry,png:images.get(entry.id)}:entry);
}

function describe(entries,drafts=entries){
  const enemies=rows=>new Map(rows.filter(row=>row.kind==='character'&&row.data.side==='enemy')
    .map(({id,data})=>[id,data.name]));
  const available=enemies(drafts),included=enemies(entries);
  const references=[],required=new Map(),missing=[];
  const rows=entries.map(({kind,id,data,path,pngPath})=>{
    const hasAssets=kind==='character'&&Object.values(transferData(kind,data).assets??{}).some(Boolean);
    const row={kind,id,side:data.side,name:data.name,path,pngPath,referenceCount:0,hasAssets};
    if(kind==='character'&&data.catalogSource)row.catalogSource=validateCatalogSource(data.catalogSource);
    if(kind==='stage'){
      // 名前は選択時の控え。DBには問い合わせず、保存済みの参照先をIDで照合する。
      const groups=new Map();
      for(const {source,id:ref,name} of validateStage(data).spawns){
        const groupKey=JSON.stringify([source,ref,name]);
        if(!groups.has(groupKey))groups.set(groupKey,{stageName:data.name,source,id:ref,name,count:0});
        groups.get(groupKey).count++;
        if(source!=='character')continue;
        row.referenceCount++;
        if(!required.has(ref))required.set(ref,{id:ref,name:available.get(ref)??name,count:0,available:available.has(ref)});
        required.get(ref).count++;
      }
      references.push(...groups.values());
    }
    return row;
  });
  for(const item of required.values())if(!included.has(item.id))missing.push(item);
  for(const row of rows)if(row.side==='enemy')row.referenceCount=required.get(row.id)?.count??0;
  const count=source=>references.reduce((sum,ref)=>sum+(ref.source===source?ref.count:0),0);
  return {entries:rows,missing,references,referenceCount:count('character'),catalogCount:count('catalog'),
    manualCount:count('manual'),assetsCount:rows.filter(row=>row.hasAssets).length,
    pngCount:rows.filter(row=>row.pngPath).length,size:0,error:''};
}

export function previewPack(drafts,selected,images){
  let preview;
  try{
    const entries=studioPackPaths(chosen(drafts,selected,images));
    preview=describe(entries,drafts);
    if(entries.length&&!preview.missing.length)preview.size=prepareStudioPack(entries).size;
    return preview;
  }catch(error){
    return {...(preview??describe([])),error:error.message};
  }
}

export function exportPack(drafts,selected,images,storage){
  const entries=chosen(drafts,selected,images);
  for(const {id,kind,data,updatedAt} of entries){
    const current=createStudioStore(kind,storage).open(id,updatedAt);
    if(JSON.stringify(current)!==JSON.stringify(data))throw Error(updated);
  }
  return encodeStudioPack(entries);
}

export function inspectPack(bytes){
  const {entries,size}=decodeStudioPack(bytes);
  for(const entry of entries)if(entry.png)entry.png=Uint8Array.from(entry.png);
  const preview={...describe(entries),size};
  // 表示用の情報から保存内容を組み立てず、検証済みのデータだけを再利用する。
  checkedImports.set(preview,entries);
  return preview;
}

export function importPack(preview,storage){
  const entries=checkedImports.get(preview);
  if(!entries)throw Error('先に作品パックを開いて内容を確認してください。');
  const added=[],enemyIds=new Map();
  try{
    // 読み込み時はキャラが先。既存の同名・同IDを再利用せず、新しい敵のIDだけを参照する。
    for(const {kind,id,data} of entries){
      const store=createStudioStore(kind,storage);
      let value=data;
      if(kind==='stage'){
        const spawns=data.spawns.map(row=>row.source==='character'?{...row,id:enemyIds.get(row.id)}:row);
        value=validateStage({...data,spawns});
      }
      const saved=store.save(value,createSessionId(),null);
      added.push({store,...saved});
      if(kind==='character'&&data.side==='enemy')enemyIds.set(id,saved.id);
    }
  }catch(error){
    // 容量不足などで失敗したら今回追加した版だけ戻し、別画面から編集されたものには触れない。
    let partial=false;
    for(const {store,id,updatedAt} of added.reverse()){
      try{store.remove(id,updatedAt);}catch{partial=true;}
    }
    if(partial)throw Error('追加を完了できませんでした。端末に残った作品を一覧で確認してください。');
    throw error;
  }
  checkedImports.delete(preview);
  return added.length;
}

// 画像は保存済み下書きから推測せず、利用者が選んだローカルのバイト列だけを検査する。
async function localBytes(file,suffix,maxBytes){
  if(!file?.name?.toLowerCase().endsWith(suffix)||!Number.isSafeInteger(file.size)||file.size<=0||file.size>maxBytes)
    throw Error(maxBytes/2**20+' MiB以下の '+suffix+' ファイルを選択してください。');
  const bytes=new Uint8Array(await file.arrayBuffer());
  if(file.size!==bytes.length)throw Error('ファイルが変更されました。もう一度選択してください。');
  return bytes;
}

async function checkImage(bytes){
  const {width,height}=validateStudioPng(bytes);
  const image=new Blob([bytes],{type:'image/png'});
  try{
    if(typeof createImageBitmap==='function'){
      const bitmap=await createImageBitmap(image);
      try{if(bitmap.width===width&&bitmap.height===height)return;}
      finally{bitmap.close();}
    }else{
      const url=URL.createObjectURL(image);
      try{
        const img=new Image();
        img.src=url;
        await img.decode();
        if(img.naturalWidth===width&&img.naturalHeight===height)return;
      }finally{URL.revokeObjectURL(url);}
    }
  }catch{ /* デコーダー固有の例外や利用者のパスは表示しない。 */ }
  throw Error('PNG画像を読み取れません。元の画像を確認してください。');
}

export async function readPackPng(file){
  const bytes=await localBytes(file,'.png',studioPngLimit);
  await checkImage(bytes);
  return bytes;
}

export async function inspectPackFile(file){
  const preview=inspectPack(await localBytes(file,'.kbczip',studioPackLimit));
  // 展開後の画像を同時に保持しない。全ての画像を確認できてからプレビューする。
  for(const {png} of checkedImports.get(preview))if(png)await checkImage(png);
  return preview;
}

export function packImage(preview,id){
  const entry=checkedImports.get(preview)?.find(item=>item.kind==='character'&&item.id===id);
  if(!entry?.png)throw Error('この作品のPNGは含まれていません。');
  return entry.png.slice();
}
