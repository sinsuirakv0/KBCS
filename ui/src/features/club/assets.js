import {parseImgCut} from '../motion/motion-engine.js';
import {medals} from './model.js';

const stems={club:'img061_00_nyankoClub',figures:'img001_ja',wood:'img008_ja',buttons:'img006_ja'};
const expected={club:90,figures:67,wood:13,buttons:10};
const profilePath=/^Unit\/uni(?:\d{3,8}_(?:[fcsu]00|m0[01])|_nyankoClub_0)\.png$/;
const message='統合データのプロフィール索引を確認できません。';
const normalize=text=>String(text).normalize('NFKC').toLocaleLowerCase('ja').trim();
function check(value,text=message){if(!value)throw Error(text);}

// 共有アイコンの再計算はしない。名前を動的HTMLや取得先に使わない。
export function profileIndex(data){
  check(typeof data?.buildId==='string' && /^[a-zA-Z0-9_.-]{1,150}$/.test(data.buildId)
    && /^[a-f0-9]{40}$/i.test(data.revision) && typeof data.version==='string');
  check(Array.isArray(data.icons) && data.icons.length<=20000);
  const groups=new Map(), seen=new Set();
  for(const {id,form,name,aliases,icon} of data.icons){
    const key=id+':'+form;
    check(Number.isSafeInteger(id)&&id>=0&&id<=99999999&&Number.isInteger(form)&&form>=0&&form<=3&&
      !seen.has(key)&&typeof name==='string'&&typeof aliases==='string'&&typeof icon==='string'&&profilePath.test(icon));
    seen.add(key);
    if(!groups.has(id))groups.set(id,[String(id).padStart(3,'0'),aliases]);
    groups.get(id).push(name);
  }
  const rows=data.icons.map(({id,form,name,icon})=>({
    id,key:id+':'+form,form,name,icon,search:normalize(groups.get(id).join(' ')),
  }));
  rows.unshift({key:'default',name:'標準アイコン',form:null,icon:'Unit/uni_nyankoClub_0.png',search:'標準 デフォルト 未設定'});
  return {version:data.version,buildId:data.buildId,revision:data.revision,rows};
}

export function filterProfiles(rows,text,form){
  const words=normalize(text).split(/\s+/).filter(Boolean);
  return rows.filter(row=>(form==='all'||row.form===Number(form))&&words.every(word=>row.search.includes(word)));
}

export function assetUrl(catalog,path){
  check(/^(?:Image(?:Data)?\/[a-zA-Z0-9_]+\.(?:png|imgcut))$/.test(path)||profilePath.test(path));
  return '/api/asset/'+path+'?'+new URLSearchParams({localBuild:catalog.buildId,localRevision:catalog.revision});
}

async function request(url,signal,description){
  const res=await fetch(url,{signal,cache:'no-store',redirect:'error'});
  check(res.ok,description+'を読み込めません。統合データと版を確認してください。');
  return res;
}

export async function decodeImage(blob){
  const url=URL.createObjectURL(blob), image=new Image();
  try{
    image.src=url;
    await image.decode();
    check(image.naturalWidth>0 && image.naturalHeight>0 && image.naturalWidth<=8192 && image.naturalHeight<=8192
      && image.naturalWidth*image.naturalHeight<=20000000,'縦横8,192px以内・2,000万画素以下の画像を選んでください。');
    return image;
  }finally{URL.revokeObjectURL(url);}
}

export async function readPhoto(file){
  check(file.size>0&&file.size<=16*1024*1024,'16MiB以下の画像を指定してください。');
  const header=new Uint8Array(await file.slice(0,12).arrayBuffer());
  const matches=(offset,...bytes)=>bytes.every((v,i)=>header[offset+i]===v);
  check(matches(0,137,80,78,71,13,10,26,10)||matches(0,255,216,255)||
    matches(0,82,73,70,70)&&matches(8,87,69,66,80),'PNG・JPEG・WebPの静止画像を選んでください。');
  const image=await decodeImage(file);
  // アニメ画像も1枚目の状態で固定し、プレビューと書き出しの差を防ぐ。
  const surface=document.createElement('canvas');
  surface.width=image.naturalWidth;surface.height=image.naturalHeight;
  surface.getContext('2d').drawImage(image,0,0);
  return surface;
}

async function imageFile(catalog,path,signal){
  const response=await request(assetUrl(catalog,path),signal,path);
  return decodeImage(await response.blob());
}

async function cuts(catalog,name,signal){
  const path='ImageData/'+name+'.imgcut';
  const raw=await (await request(assetUrl(catalog,path),signal,path)).text();
  check(raw.length<400000&&Number(raw.trim().split(/\r?\n/)[3])<=4096,'切り抜き定義が大きすぎます。');
  return parseImgCut(raw).cuts;
}

export function verifyCut(image,cut){
  check(cut && Number.isSafeInteger(cut.x) && Number.isSafeInteger(cut.y) && cut.x>=0 && cut.y>=0
    && cut.width>0 && cut.height>0 && cut.x+cut.width<=image.naturalWidth && cut.y+cut.height<=image.naturalHeight,
    '画像と切り抜き定義が一致しません。データの版を確認してください。');
  return cut;
}

export async function loadPortrait(art,entry,signal){
  const image=await imageFile(art.catalog,entry.icon,signal);
  return {image,cut:verifyCut(image,art.crop),entry};
}

export async function loadClubArt(signal){
  const catalog=profileIndex(await (await request('/api/profile-icons',signal,'アイコン索引')).json());
  const art={catalog,medals:new Map()};
  await Promise.all([
    ...Object.entries(stems).map(async ([key,name])=>{
      const [image,parts]=await Promise.all([imageFile(catalog,'Image/'+name+'.png',signal),cuts(catalog,name,signal)]);
      check(parts.length>=expected[key],name+' の切り抜き定義が不足しています。');
      art[key]={image,cuts:parts};
    }),
    ...medals.map(async ([id])=>art.medals.set(id,await imageFile(catalog,'Image/gatyaitemD_'+id+'_f.png',signal))),
    cuts(catalog,'uni',signal).then(parts=>{art.crop=parts[0];}),
  ]);
  art.defaultPortrait=await loadPortrait(art,catalog.rows[0],signal);
  return art;
}
