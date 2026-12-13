import {assetTypes,createAssetProject,readLocalFiles,validateAssetTexts} from '../asset-studio/project.js';
import {motionLabels,validateCatalogSource} from './catalog-reference.js';

const snapshot=metadata=>({region:metadata?.region,version:metadata?.version,buildId:metadata?.build_id,revision:metadata?.revision});
const unavailable='統合データを開けません。データ管理で導入状況を確認するか、手元の素材を開いてください。';
const mismatch='参照元と統合データの版が違います。同じ版を使うか、別の素材を選び直してください。';
function check(test,message='素材の索引を確認できません。一覧を更新してください。'){
  if(!test)throw Error(message);
}

async function json(path,signal,message){
  const response=await fetch(path,{signal,cache:'no-store',redirect:'error'});
  check(response.ok,message);
  return response.json();
}

export async function catalogChoices(kind,signal){
  check(['unit','enemy'].includes(kind));
  const data=await json('/api/motion-choices?kind='+kind,signal,unavailable);
  const version=snapshot(data?.metadata),seen=new Set();
  validateCatalogSource({kind,id:0,form:0,motion:'static',...version,types:['mamodel']});
  check(Array.isArray(data.entries)&&data.entries.length<=20000);
  const entries=data.entries.map(({id,name,forms})=>{
    check(Number.isSafeInteger(id)&&id>=0&&id<=0xffffffff&&!seen.has(id)&&typeof name==='string');
    seen.add(id);
    if(kind==='enemy')return {id,name,forms:[{index:0,name}]};
    check(Array.isArray(forms)&&forms.length&&forms.length<=4);
    const indices=new Set();
    return {id,name,forms:forms.map(({index,name})=>{
      check(Number.isInteger(index)&&index>=0&&index<=3&&!indices.has(index)&&typeof name==='string');
      indices.add(index);
      return {index,name};
    })};
  });
  return {kind,...version,entries};
}

export function filterChoices(entries,query){
  const normalize=text=>text.normalize('NFKC').trim().toLowerCase();
  const key=normalize(query);
  return entries.filter(({id,name,forms})=>String(id).padStart(3,'0').includes(key)||normalize(name).includes(key)||
    forms.some(form=>normalize(form.name).includes(key)));
}

// files=0は索引だけ。通常の /api/asset/ やファイル内の画像名・URLは参照しない。
export async function catalogMotions(selection,signal){
  const {kind,id,form,region,version,buildId,revision}=selection;
  const target={kind,id,form,region,version,buildId,revision};
  validateCatalogSource({...target,motion:'static',types:['mamodel']});
  const query=new URLSearchParams({kind,id,form,files:0});
  const value=await json('/api/motion?'+query,signal,
    '本体の素材が不足しています。別の形態を選ぶか、手元の素材を開いてください。');
  const {character,body}=value;
  check(value.schemaVersion===1&&character?.kind===kind&&character.id===id&&character.form===form);
  for(const [key,actual] of Object.entries(snapshot(value.metadata)))check(actual===target[key],mismatch);
  check(body?.key==='body'&&Array.isArray(body.animations)&&body.animations.length<=256);
  const motions=body.animations.map(item=>item.key).filter(key=>typeof key==='string'&&key!=='static'&&Object.hasOwn(motionLabels,key));
  check(new Set(motions).size===motions.length);
  motions.push('static');
  return {target,motions};
}

export function selectMotion({target,motions},motion){
  check(motions.includes(motion),'選択した動きが収録されていません。');
  const types=motion==='static'?['mamodel','imgcut','png']:[...assetTypes,'png'];
  return validateCatalogSource({...target,motion,types});
}

// 初回は全体を入れ替える。再表示では編集済みテキスト・手動指定の画像を残す。
export async function prepareMaterials(input,{signal,decodeImage,progress=()=>{},restore}){
  const source=validateCatalogSource(input);
  const {types,...request}=source;
  const current=validateAssetTexts(restore?.texts);
  const needed=types.filter(type=>!restore||(type==='png'?!restore.hasImage:!current[type]));
  check(needed.length,'補う素材はありません。');
  const files=[];
  for(const [index,file] of needed.entries()){
    signal.throwIfAborted();
    progress((index+1)+' / '+needed.length+'　.'+file+' を確認中');
    const response=await fetch('/api/studio-motion',{
      method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...request,file}),
      signal,cache:'no-store',redirect:'error',
    });
    if(file==='png'&&response.status===404)continue;
    check(response.ok,'.'+file+' を開けません。同じ版の統合データを確認するか、手元の素材を開いてください。');
    const blob=await response.blob();
    files.push(new File([blob],'material.'+file,{type:file==='png'?'image/png':'text/plain'}));
  }
  signal.throwIfAborted();
  check(files.length,'PNGが端末にありません。手元の画像を開いてください。');
  const {png,...texts}=await readLocalFiles(files);
  const merged=validateAssetTexts({...current,...texts});
  const image=png?await decodeImage(png):restore?undefined:null;
  signal.throwIfAborted();
  const {project}=createAssetProject(merged,image);
  check(project,'表示には .mamodel と .imgcut が必要です。');
  return {texts:merged,image,source,restore:!!restore,missingImage:needed.includes('png')&&!png,
    loaded:files.map(file=>file.name.split('.').pop()),parts:project.model.parts.length,cuts:project.imgcut.cuts.length};
}

export function changedSource(previous,meta){
  if(meta?.source)return validateCatalogSource(meta.source);
  if(!previous||!meta?.replaced)return previous;
  const types=previous.types.filter(type=>!meta.replaced.includes(type));
  return types.length?validateCatalogSource({...previous,types}):undefined;
}
