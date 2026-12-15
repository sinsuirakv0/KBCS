export const eventKinds=Object.freeze({gacha:'gatya',stage:'sale',item:'item',mission:'mission'});
export const eventStates=Object.freeze({active:'開催中',scheduled:'予定',inactive:'時間外',ended:'終了',unknown:'未確認'});
export const eventPhases=Object.freeze({
  all:'すべて',active:'開催中',scheduled:'予定',pending:'時間外・未確認',ended:'終了',
});
export const eventSources=Object.freeze({gacha:'ガチャ',stage:'ステージ・ミッション',item:'アイテム'});
export const eventPageSize=50;
const stateRank=['active','scheduled','inactive','unknown','ended'];
const isRecord=value=>value!==null&&typeof value==='object'&&!Array.isArray(value);
const revision=value=>typeof value==='string'&&/^[0-9a-f]{40}$/.test(value)?value:null;
const versionNumber=value=>Number.isSafeInteger(value)&&value>=0&&value<=999999?value:null;
const text=(value,limit)=>typeof value==='string'?value.replace(/[\u0000-\u001f\u007f]/g,' ').trim().slice(0,limit):'';
const idPattern=/^[a-z0-9][a-z0-9_-]{0,52}$/i;
const weekdays=Object.freeze({Sun:'日',Mon:'月',Tue:'火',Wed:'水',Thu:'木',Fri:'金',Sat:'土'});
const jst=new Intl.DateTimeFormat('ja-JP',{
  timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23',
});
const jstDay=new Intl.DateTimeFormat('ja-JP',{timeZone:'Asia/Tokyo',month:'numeric',day:'numeric',weekday:'short'});
const jstFullDay=new Intl.DateTimeFormat('ja-JP',{timeZone:'Asia/Tokyo',year:'numeric',month:'numeric',day:'numeric',weekday:'short'});
const jstYear=new Intl.DateTimeFormat('ja-JP',{timeZone:'Asia/Tokyo',year:'numeric'});
const jstClock=new Intl.DateTimeFormat('ja-JP',{timeZone:'Asia/Tokyo',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
const jstDayKey=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit'});
export function eventDay(stamp,reference){
  if(!Number.isFinite(stamp))return '日付未確認';
  const differentYear=Number.isFinite(reference)&&jstYear.format(stamp)!==jstYear.format(reference);
  return (differentYear?jstFullDay:jstDay).format(stamp);
}
export const eventClock=stamp=>Number.isFinite(stamp)?jstClock.format(stamp):'時刻未確認';

export function eventListMoment(event,previous=false){
  const prefix=previous?'前回データ：':'';
  if(event.state==='active'&&event.occurrence)return {stamp:event.occurrence.end,label:prefix+'開催枠の終了',mode:'end'};
  if(event.state==='ended')return {stamp:event.end,label:prefix+'配信終了',mode:'ended'};
  if(['scheduled','inactive'].includes(event.state)&&event.nextOccurrence)
    return {stamp:event.nextOccurrence.start,to:event.nextOccurrence.end,label:prefix+'次の開催枠',mode:'next'};
  return {stamp:null,label:prefix+'開催枠未確認',mode:'unknown'};
}

export function eventDayGroups(items,schedule){
  const groups=new Map();
  for(const entry of items){
    const moment=eventListMoment(entry,eventFromPrevious(schedule,entry));
    const day=Number.isFinite(moment.stamp)?jstDayKey.format(moment.stamp):'';
    const key=[day,moment.label].join('/');
    if(!groups.has(key))groups.set(key,{stamp:moment.stamp,label:moment.label,items:[]});
    groups.get(key).items.push({entry,moment});
  }
  return [...groups.values()];
}

const collator=new Intl.Collator('ja',{numeric:true,sensitivity:'base'});

function instant(value){
  if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,9})?Z$/.test(value))return null;
  const stamp=Date.parse(value);
  return Number.isFinite(stamp)&&new Date(stamp).toISOString().slice(0,19)===value.slice(0,19)?stamp:null;
}

export function eventJst(stamp){return Number.isFinite(stamp)?jst.format(stamp):'未確認';}
export function eventVersion(value,upper=false){
  if(value===null)return '未確認';
  if((upper&&value===999999)||(!upper&&value===0))return '原本の指定なし';
  return [Math.floor(value/10_000),Math.floor(value/100)%100,value%100].join('.');
}
const clock=value=>typeof value==='string'&&/^(?:(?:[01]\d|2[0-3]):[0-5]\d|24:00)$/.test(value);
function monthDate(value){
  if(typeof value!=='string'||!/^\d{2}-\d{2}$/.test(value))return false;
  return instant('2000-'+value+'T00:00:00Z')!==null;
}
const ruleList=(array,valid)=>Array.isArray(array)&&array.length<=128&&array.every(valid)?array:null;
function rule(value){
  if(!isRecord(value))return null;
  const dateRanges=ruleList(value.dateRanges,v=>isRecord(v)&&monthDate(v.startDate)&&monthDate(v.endDate)&&clock(v.startTime)&&clock(v.endTime)),
    monthDays=ruleList(value.monthDays,v=>Number.isInteger(v)&&v>=1&&v<=31),
    days=ruleList(value.weekdays,v=>typeof v==='string'&&Object.hasOwn(weekdays,v)),
    timeRanges=ruleList(value.timeRanges,v=>isRecord(v)&&clock(v.start)&&clock(v.end));
  return dateRanges&&monthDays&&days&&timeRanges?{dateRanges,monthDays,weekdays:days,timeRanges}:null;
}

const nonnegative=value=>Number.isSafeInteger(value)&&value>=0?value:null;
const boundedRate=value=>Number.isInteger(value)&&value>=0&&value<=10000?value:null;
const note=value=>typeof value==='string'?value.replace(/\r\n?/g,'\n').replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g,' ').trim().slice(0,2000):'';

function readWindow(value,start,end){
  const from=instant(value?.startsAt),to=instant(value?.endsAt);
  return from!==null&&to!==null&&from>=start&&to<=end&&from<to?{start:from,end:to}:null;
}
function readDetail(kind,raw){
  if(!isRecord(raw)||(raw.kind!=null&&raw.kind!==kind))return null;
  const message=note(raw.message);
  if(kind==='item')return {
    giftId:nonnegative(raw.giftId),giftName:text(raw.giftName,160),
    quantity:Number.isSafeInteger(raw.quantity)&&raw.quantity>0?raw.quantity:null,
    message,description:note(raw.description),repeat:['once','repeat'].includes(raw.repeat)?raw.repeat:null,
  };
  if(kind==='mission')return {description:note(raw.description),message};
  if(kind==='gacha'){
    const rateKeys=['normal','rare','superRare','uberRare','legendRare','featured'];
    const rates=isRecord(raw.rates)?Object.fromEntries(rateKeys.map(key=>[key,boundedRate(raw.rates[key])])):null;
    const feature=['ステップアップ','＋かけら','＋福引','＋福引＆かけら'].includes(raw.feature)?raw.feature:null;
    return {rates,feature,message,guaranteed:typeof raw.guaranteed==='boolean'?raw.guaranteed:null};
  }
  return null;
}

export function eventDetailTiming(event,previous=false){
  if(!event)return [];
  const label=previous?'前回データ：':'';
  const next=event.nextOccurrence;
  if(event.state==='ended')return [[label+'開催終了',event.end]];
  if(event.state==='active')return [
    [label+'この開催枠の終了',event.occurrence?.end??null],
    ...(next?[[label+'次の開催開始',next.start]]:[]),
  ];
  return [[label+'次の開催開始',next?.start??event.occurrence?.start??null,next?null:event.nextOccurrenceStatus==='none'?'この配信期間内にはありません':null]];
}

function readEvent(data,evaluatedAt){
  if(!isRecord(data)||typeof data.id!=='string'||!idPattern.test(data.id)||typeof data.kind!=='string'||!Object.hasOwn(eventKinds,data.kind))return null;
  const start=instant(data.startsAt),end=instant(data.endsAt);
  if(start===null||end===null||end<=start)return null;
  const occurrence=readWindow(data.occurrence,start,end);
  const future=readWindow(data.nextOccurrence,start,end);
  const nextOccurrence=future&&Number.isFinite(evaluatedAt)&&future.start>evaluatedAt&&
    (!occurrence||future.start>=occurrence.end)?future:null;
  const nextOccurrenceStatus=nextOccurrence?'scheduled':data.nextOccurrenceStatus==='none'?'none':'unknown';
  const rules=Array.isArray(data.rules)&&data.rules.length<=128?data.rules.map(rule):null;
  const state=typeof data.state==='string'&&Object.hasOwn(eventStates,data.state)?data.state:'unknown';
  const related=Array.isArray(data.related)?data.related.slice(0,128).filter(isRecord):[];
  return {id:data.id,kind:data.kind,title:text(data.title,160)||'名称未収録',start,end,state,occurrence,nextOccurrence,nextOccurrenceStatus,
    rules,related,detail:readDetail(data.kind,data.detail),
    sourceStatus:['ready','stale'].includes(data.sourceStatus)?data.sourceStatus:null,
    minVersion:versionNumber(data.minVersion),maxVersion:versionNumber(data.maxVersion),
    sourceId:Number.isSafeInteger(data.sourceId)&&data.sourceId>=0?data.sourceId:null};
}

export function readSchedule(value){
  if(!isRecord(value)||value.schemaVersion!==1||value.region!=='jp'||
    !['ready','stale','unavailable'].includes(value.status)||!Array.isArray(value.entries)||value.entries.length>8000){
    throw new TypeError('イベント日程のデータ形式を確認できませんでした。');
  }
  const fetchedAt=instant(value.fetchedAt),evaluatedAt=instant(value.evaluatedAt);
  if(value.status==='ready'&&(fetchedAt===null||evaluatedAt===null)){
    throw new TypeError('イベント日程の取得日時を確認できませんでした。');
  }
  const entries=[],ids=new Set();
  let rejected=0;
  if(value.status!=='unavailable')for(const raw of value.entries){
    const event=readEvent(raw,evaluatedAt);
    if(!event||ids.has(event.id)){rejected++;continue;}
    ids.add(event.id);entries.push(event);
  }
  const moment=e=>eventListMoment(e).stamp;
  entries.sort((a,b)=>stateRank.indexOf(a.state)-stateRank.indexOf(b.state)||
    (a.state==='ended'?b.end-a.end:(moment(a)??Infinity)-(moment(b)??Infinity))||
    a.start-b.start||collator.compare(a.title,b.title)||collator.compare(a.id,b.id));
  const categories={};
  if(isRecord(value.categories))for(const key of Object.keys(eventSources)){
    const category=value.categories[key];
    if(isRecord(category)&&['ready','stale','unavailable'].includes(category.status)){
      categories[key]={status:category.status,fetchedAt:instant(category.fetchedAt),updatedAt:instant(category.updatedAt),
        sourceRevision:revision(category.sourceRevision)};
    }
  }
  return {
    status:value.status,fetchedAt,evaluatedAt,refreshing:value.refreshing===true,
    categories,
    reason:['region_not_supported','no_snapshot','source_unavailable','expired'].includes(value.reason)?value.reason:null,
    sourceUpdatedAt:isRecord(value.sourceUpdatedAt)
      ?Object.fromEntries(Object.keys(eventKinds).map(key=>[key,instant(value.sourceUpdatedAt[key])]))
      :{all:instant(value.sourceUpdatedAt)},
    labelsComplete:value.labelsComplete!==false,entries,rejected,
    sourceRevision:revision(value.sourceRevision),
  };
}

export const eventSource=kind=>kind==='mission'?'stage':kind;
export function eventSourceIncomplete(schedule,kind){
  const keys=kind?[eventSource(kind)]:Object.keys(eventSources);
  return keys.some(key=>schedule?.categories?.[key]?.status==='unavailable');
}
export function eventFromPrevious(schedule,event){
  return schedule?.retained===true||event.sourceStatus==='stale'||
    (schedule?.status==='stale'&&event.sourceStatus!=='ready');
}

export function readEventView(search=''){
  const p=new URLSearchParams(search);
  const phase=p.get('phase'),kind=p.get('kind'),event=p.get('event'),page=p.get('page');
  return {
    phase:Object.hasOwn(eventPhases,phase)?phase:'all',kind:Object.hasOwn(eventKinds,kind)?kind:'',
    q:text(p.get('q'),100),page:/^[1-9]\d{0,3}$/.test(page??'')?Number(page):1,
    event:idPattern.test(event??'')?event:'',
  };
}

export function eventViewParams(view){
  const p=new URLSearchParams();
  if(view.phase!=='all')p.set('phase',view.phase);
  if(view.kind)p.set('kind',view.kind);
  if(view.q)p.set('q',view.q);
  if(view.page>1)p.set('page',String(view.page));
  if(view.event)p.set('event',view.event);
  return p;
}

const searchText=value=>String(value??'').normalize('NFKC').toLocaleLowerCase('ja');
const phaseOf=e=>e.state==='inactive'||e.state==='unknown'?'pending':e.state;

export function selectEventPage(entries,view){
  const words=searchText(view.q).trim().split(/\s+/).filter(Boolean),counts={all:0,active:0,scheduled:0,pending:0,ended:0};
  const filtered=[];
  for(const event of entries){
    if(view.kind&&event.kind!==view.kind)continue;
    const name=searchText(event.title+' '+event.id+' '+eventKinds[event.kind]+' '+event.related.map(rel=>typeof rel.id==='string'||Number.isSafeInteger(rel.id)?rel.id:'').join(' '));
    if(!words.every(word=>name.includes(word)))continue;
    const phase=phaseOf(event);counts.all++;counts[phase]++;
    if(view.phase==='all'||phase===view.phase)filtered.push(event);
  }
  const total=filtered.length,pages=Math.max(1,Math.ceil(total/eventPageSize)),page=Math.min(view.page,pages);
  const start=(page-1)*eventPageSize;
  return {counts,total,pages,page,items:filtered.slice(start,start+eventPageSize),first:total?start+1:0,last:Math.min(start+eventPageSize,total)};
}

export function eventRuleLines(rule){
  if(!rule)return [['周期・実施条件','未確認']];
  const dates=rule.dateRanges.map(x=>`${x.startDate.replace('-','/')} ${x.startTime} ～ ${x.endDate.replace('-','/')} ${x.endTime}`);
  const day=rule.monthDays.length?rule.monthDays.map(x=>x+'日').join('、'):'';
  const days=rule.weekdays.map(x=>weekdays[x]+'曜').join('、');
  const times=rule.timeRanges.map(x=>`${x.start} ～ ${x.end}`);
  return [['月日範囲',dates.join('、')],['毎月の日付',day],['曜日',days],['時間帯',times.join('、')]].filter(row=>row[1]);
}

// WebKitのkbcs:ではoriginがnullになるため、現在のURLのプロトコルとホストを直接照合する。
export function permittedEventLink(value,base){
  if(typeof value!=='string'||!value.startsWith('/')||value.startsWith('//')||value.includes('\\'))return null;
  try{
    const current=new URL(base),target=new URL(value,current);
    return target.protocol===current.protocol&&target.host===current.host&&
      ['/pages/stage-detail/','/pages/gacha/'].includes(target.pathname)?target.pathname+target.search:null;
  }catch{return null;}
}
