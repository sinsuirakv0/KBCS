import {gachaUrl,loadGachaCatalog} from './gacha.js';
import {loadStageSearchIndex} from './search-index.js';
import {stageDetailUrl,stageMapUrl} from './src/features/stages/model.js';
import {stageEventIndexFacts} from './src/features/events/stage-info.js';

export const eventSchedulePage='/pages/events/';
export const ongoingStageSearch='/pages/stage-search/?active=1';
export const ongoingGachaList='/pages/gacha/?active=1';
const gachaTypes=new Map([[0,'N'],[1,'R'],[4,'E']]);
const parseId=value=>(typeof value==='number'||typeof value==='string')&&/^\d{1,9}$/.test(String(value))?Number(value):null;

function instant(value){
  const parts=typeof value==='string'&&value.match(/^(\d{4})-(\d\d)-(\d\d)T(\d\d):(\d\d):(\d\d)(?:\.\d{1,3})?(?:Z|[+-]\d\d:\d\d)$/);
  if(!parts)return NaN;
  const [,y,m,d,h,min,s]=parts.map(Number);
  // Date.parseは環境によって存在しない日付を翌月へ繰り上げる。
  if(y<2000||m<1||m>12||d<1||d>new Date(Date.UTC(y,m,0)).getUTCDate()||h>23||min>59||s>59)return NaN;
  return Date.parse(value);
}

export function eventTargetKey(related){
  if(!related||typeof related!=='object')return null;
  const id=parseId(related.id);
  if(related.kind==='gacha'){
    const kind=gachaTypes.get(related.gachaType);
    if(!kind||id===null||(related.code!=null&&related.code!==kind+id))return null;
    return 'gacha:'+kind+id;
  }
  if(related.kind==='map'){
    if(id!==null)return 'map-id:'+id;
    if(typeof related.id==='string'&&/^[A-Z][A-Z0-9-]{1,12}$/.test(related.id))return 'map:'+related.id;
  }
  if(related.kind==='stage'&&typeof related.id==='string'&&/^[A-Z][A-Z0-9-]{1,12}-\d{1,4}$/.test(related.id))return 'stage:'+related.id;
  return null;
}

function keyedTargets(related){
  const key=eventTargetKey(related);
  if(!key)return [];
  if(key.startsWith('map:')){
    if(related.sourceId==null)return [key];
    const nativeId=parseId(related.sourceId);
    return nativeId===null?[]:[key+'@'+nativeId];
  }
  if(key.startsWith('map-id:')&&related.sourceId!=null&&parseId(related.sourceId)!==parseId(related.id))return [];
  return [key];
}

export function eventAvailability(schedule,region='jp',now=Date.now(),category=null){
  const view={status:'unavailable',keys:new Set(),nextChange:Infinity,uncertain:new Set()};
  // KBCSの公式カタログは現在JP。別地域と同じ番号を同一視しない。
  if(region!=='jp'||schedule?.schemaVersion!==1||schedule.region!==region||!Array.isArray(schedule.entries))return view;
  const categorized=category!=null&&schedule.categories!=null;
  const status=categorized?schedule.categories[category]?.status:schedule.status;
  if(status==='stale'){view.status='stale';return view;}
  if(status!=='ready')return view;
  view.status='ready';
  for(const entry of schedule.entries){
    if(!entry||!Array.isArray(entry.related))continue;
    // 別のカテゴリの障害で正常な開催枠を捨てず、当該カテゴリの古い行は使わない。
    if(categorized&&(entry.kind!==category||entry.sourceStatus!=='ready'))continue;
    const start=instant(entry.occurrence?.startsAt),end=instant(entry.occurrence?.endsAt);
    const bounded=Number.isFinite(start)&&Number.isFinite(end)&&start<end;
    const ongoing=entry.state==='active'&&bounded&&start<=now&&now<end;
    const next=bounded?(start>now?start:end>now?end:Infinity):entry.state==='scheduled'?instant(entry.startsAt):Infinity;
    if(Number.isFinite(next)&&next>now)view.nextChange=Math.min(view.nextChange,next);
    if(!ongoing&&entry.state!=='unknown'&&!(entry.state==='active'&&!bounded))continue;
    if(!entry.related.length&&(entry.kind==='stage'||entry.kind==='gacha'))view.uncertain.add(entry.kind);
    for(const ref of entry.related){
      const keys=keyedTargets(ref);
      if(ongoing&&keys.length)for(const key of keys)view.keys.add(key);
      else if(ref?.kind==='gacha')view.uncertain.add('gacha');
      else if(ref?.kind==='map'||ref?.kind==='stage')view.uncertain.add('stage');
    }
  }
  return view;
}

export const isOngoingStage=(keys,map,stage)=>keys.has('map:'+map.key+'@'+map.nativeId)
  ||keys.has('map:'+map.key)||keys.has('map-id:'+map.nativeId)||keys.has('stage:'+stage.id);

export const isOngoingGacha=(keys,set)=>keys.has('gacha:'+set.kind+set.id);

export function knownStageEventKeys(database){
  return new Set([
    ...database.maps.flatMap(map=>['map:'+map.key,'map:'+map.key+'@'+map.nativeId,'map-id:'+map.nativeId]),
    ...database.stages.map(stage=>'stage:'+stage.id),
  ]);
}

export const knownGachaEventKeys=sets=>new Set(sets.map(set=>'gacha:'+set.kind+set.id));

export function markMissingEventTargets(view,type,knownKeys){
  if(view.status!=='ready'||view.uncertain.has(type))return view;
  const missing=[...view.keys].some(key=>(type==='gacha')===key.startsWith('gacha:')&&!knownKeys.has(key));
  return missing?{...view,uncertain:new Set([...view.uncertain,type])}:view;
}

export function createEventLinkResolver({stages,gachas,region='jp'}={}){
  if(region!=='jp'||(stages?.buildId&&gachas?.buildId&&stages.buildId!==gachas.buildId))return ()=>null;
  const mapsByKey=new Map((stages?.maps??[]).map(map=>[map.key,map]));
  const mapsById=new Map((stages?.maps??[]).map(map=>[map.nativeId,map]));
  const stagesById=new Map((stages?.stages??[]).map(stage=>[stage.id,stage]));
  const sets=new Map((gachas?.sets??[]).map(set=>[set.kind+set.id,set]));
  return related=>{
    const [key]=keyedTargets(related);
    if(!key)return null;
    if(related.kind==='gacha'){
      const set=sets.get(key.slice('gacha:'.length));
      return set?{href:gachaUrl(set),label:set.title||set.kind+set.id}:null;
    }
    if(related.kind==='stage'){
      const stage=stagesById.get(related.id);
      return stage&&mapsByKey.has(stage.map)?{href:stageDetailUrl(stage),label:stage.name||stage.id}:null;
    }
    const id=parseId(related.id),map=id===null?mapsByKey.get(related.id):mapsById.get(id);
    if(!map||(related.sourceId!=null&&parseId(related.sourceId)!==map.nativeId))return null;
    const info=stageEventIndexFacts(map,stages);
    return {href:stageMapUrl(map)+'&stage=all',label:map.name||map.key,...(info?{mapInfo:info}:{})};
  };
}

export async function loadEventLinkResolver(related,region='jp'){
  if(region!=='jp')return createEventLinkResolver({region});
  const refs=Array.isArray(related)?related.filter(ref=>keyedTargets(ref).length):[];
  // 片方の索引に障害があっても、もう片方のリンクは表示する。
  const [stages,gachas]=await Promise.all([
    refs.some(ref=>ref.kind==='map'||ref.kind==='stage')?loadStageSearchIndex().catch(()=>null):null,
    refs.some(ref=>ref.kind==='gacha')?loadGachaCatalog().catch(()=>null):null,
  ]);
  return createEventLinkResolver({stages,gachas,region});
}

export function eventFilterMessage(view,type){
  if(view.status==='loading')return '開催中の情報を確認しています。';
  if(view.status==='stale')return 'スケジュールが古いため開催中か確認できません。イベント画面で再取得してください。';
  if(view.status!=='ready')return '開催中の情報を取得できません。イベント画面で再取得してください。';
  if(view.uncertain.has(type))return '開催時刻や対応IDを確認できない項目は一覧に含めていません。';
  return '';
}

export function observeEventAvailability(onChange,{region='jp',category=null}={}){
  const noKeys=status=>({status,keys:new Set(),uncertain:new Set()});
  let enabled=false,generation=0,pending,timer,lastView;
  const same=(first,second)=>first.size===second.size&&[...first].every(value=>second.has(value));
  function publish(view){
    if(lastView&&view.status===lastView.status&&same(view.keys,lastView.keys)&&same(view.uncertain,lastView.uncertain))return;
    lastView=view;
    onChange(view);
  }
  async function load(){
    const current=++generation,controller=new AbortController();
    clearTimeout(timer);
    pending?.abort();
    pending=controller;
    // 初回は最大15秒のネイティブ取得を待つ。ローカル配信の余裕も確保する。
    const timeout=setTimeout(()=>controller.abort(),20_000);
    try{
      const response=await fetch('/api/events/schedule?'+new URLSearchParams({region}),{signal:controller.signal,cache:'no-store'});
      if(!response.ok)throw Error('Schedule unavailable');
      const schedule=await response.json();
      if(!enabled||current!==generation)return;
      const localNow=Date.now(),evaluatedAt=instant(schedule.evaluatedAt);
      const now=Number.isFinite(evaluatedAt)?evaluatedAt:localNow;
      const view=eventAvailability(schedule,region,now,category);
      publish(view);
      if(schedule.refreshing===true){
        // 初回・期限切れのバックグラウンド取得が終わったら一覧も復帰する。
        timer=setTimeout(load,2000);
      }else if(view.status==='ready'){
        // 開始・終了の境界で再照合。境界不明の周期は1分ごとに軽量なGETだけを読む。
        timer=setTimeout(load,Math.max(1000,Math.min(60_000,view.nextChange-now)));
      }
    }catch{
      if(enabled&&current===generation)publish(noKeys('unavailable'));
    }finally{
      clearTimeout(timeout);
      if(pending===controller)pending=null;
    }
  }
  return on=>{
    if(on===enabled)return;
    enabled=on;
    if(on){publish(noKeys('loading'));load();}
    else{generation++;clearTimeout(timer);pending?.abort();publish(noKeys('idle'));}
  };
}
