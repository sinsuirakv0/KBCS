import {eventClock,eventDay,eventDayGroups,eventDetailTiming,eventFromPrevious,eventJst,eventKinds,eventPhases,eventRuleLines,eventSource,eventSourceIncomplete,eventSources,eventStates,eventVersion,eventViewParams,permittedEventLink,readEventView,readSchedule,selectEventPage} from './model.js';

import {stageEventDetails} from './stage-info.js';

const el=id=>document.getElementById(id);
const node=(tag,text,className)=>{
  const element=document.createElement(tag);
  if(text!=null)element.textContent=String(text);
  if(className)element.className=className;
  return element;
};
const page=el('main'),detail=el('event-detail'),title=el('event-title'),rows=el('event-rows');
const detailScroll=el('event-detail-scroll'),detailRefresh=el('event-detail-refresh'),closeButton=el('event-close');
const status=el('event-fetch-status'),filters=el('event-filters'),refresh=el('event-refresh'),content=el('event-detail-content');
const phaseButtons=[...el('event-phases').querySelectorAll('button')];
const fragmentKey='#event-view=';
let view=readLocation(),snapshot=null,previous=null,request=null,timer=0,searchTimer=0;
let listKey='',detailKey='',relatedKey='',resultPage=null,linkVersion=0,readOnlyRefresh=false;
let returnTo=null,restorePending=false,closing=false,wasOpen='',listReady=false;
let matchedMaps=[],stageDetail=null,mapRequest=null,matchedTitle='';

function readLocation(){
  if(location.hash.startsWith(fragmentKey)){
    try{return readEventView(decodeURIComponent(location.hash.slice(fragmentKey.length)));}
    catch{/* 壊れているフラグメントは通常クエリで表示する。 */}
  }
  return readEventView(location.search);
}
function url(patch={}){
  const query=eventViewParams({...view,...patch}).toString();
  return '/pages/events/'+(query?'?'+query:'');
}
function updateHistory(method,state){
  const next=url();
  try{history[method](state,'',next);return true;}
  catch{
    // カスタムスキームのWebViewでクエリ変更が制限されても同一文書内のフラグメントを使う。
    const fallback=location.pathname+location.search+fragmentKey+encodeURIComponent(eventViewParams(view).toString());
    try{history[method](state,'',fallback);return true;}catch{return false;}
  }
}
function navigate(patch,{replace=false,fromList=false}={}){
  view={...view,...patch};
  updateHistory(replace?'replaceState':'pushState',fromList?{eventListOrigin:true}:null);
  render();
}
function primary(event){return event.button===0&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey&&!event.altKey;}
function listFocus(){
  if(view.event||(!resultPage&&!snapshot))return;
  const saved=history.state?.eventsListReturn??returnTo;
  const fallback=phaseButtons.find(button=>button.dataset.eventPhase===view.phase);
  restorePending=false;
  requestAnimationFrame(()=>{
    if(view.event)return;
    const match=[...rows.querySelectorAll('[data-event-id]')].find(a=>a.dataset.eventId===saved?.id);
    (match||fallback)?.focus({preventScroll:true});
    if(Number.isFinite(saved?.top))page.scrollTop=saved.top;
  });
}
function closeDetail(){
  if(!view.event||closing)return;
  if(history.state?.eventListOrigin){
    closing=true;history.back();
  }else{
    navigate({event:''},{replace:true});
  }
}

function time(stamp,short=''){
  const t=node('time',short||eventJst(stamp));
  if(Number.isFinite(stamp))t.dateTime=new Date(stamp).toISOString();
  return t;
}
function period(from,to){
  const p=node('span',null,'event-period'),sep=node('span','～');
  sep.setAttribute('aria-hidden','true');
  const start=time(from),end=time(to);
  start.setAttribute('aria-label','開始 '+eventJst(from));
  end.setAttribute('aria-label','終了 '+eventJst(to));
  p.append(start,sep,end);
  return p;
}
const kindLabels={stage:'ステージ等',gacha:'ガチャ',item:'アイテム',mission:'ミッション'};
function stateCard(entry){
  const previous=eventFromPrevious(snapshot,entry);
  const actual=entry.state==='active'&&!entry.occurrence?'unknown':entry.state;
  const card=node('span',previous?'前回：'+eventStates[actual]:eventStates[actual],'event-status');
  card.dataset.state=previous?'previous':actual;
  return card;
}
function facts(entries){
  const group=node('dl',null,'event-facts');
  for(const [key,value]of entries){
    const pair=node('div'),label=node('dt',key),description=node('dd');
    if(value instanceof Node)description.append(value);
    else description.textContent=value;
    pair.append(label,description);group.append(pair);
  }
  return group;
}
function conditionList(rules){
  if(rules===null)return node('p','条件の内訳は未収録です。','event-muted');
  if(!rules.length)return node('p','周期の追加条件はありません。','event-muted');
  const groups=node('ol',null,'event-rule-list');
  rules.forEach((rule,i)=>{
    const group=node('li'),lines=eventRuleLines(rule);
    if(rules.length>1)group.append(node('h4','条件 '+(i+1)));
    group.append(lines.length?facts(lines.map(([label,value])=>{
      const choices=node('ul',null,'event-chips');choices.setAttribute('role','list');
      for(const choice of value.split('、'))choices.append(node('li',choice));
      return [label,choices];
    })):node('p','追加の制限なし','event-muted'));
    groups.append(group);
  });
  return groups;
}

function stateLabel(){
  if(!snapshot)return request?'日程を取得しています…':'日程未取得';
  if(snapshot.status==='unavailable'){
    if(snapshot.refreshing)return '日程を取得しています…';
    if(snapshot.reason==='no_snapshot')return '日程はまだ取得されていません。';
    return '取得できませんでした。再取得できます。';
  }
  if(snapshot.status==='stale'&&!snapshot.retained){
    const categories=Object.entries(snapshot.categories??{});
    if(categories.some(([,category])=>category.status==='ready')){
      const affected=categories.filter(([,category])=>category.status!=='ready').map(([key,category])=>
        eventSources[key]+'：'+(category.status==='stale'?'前回取得':'未取得'));
      if(affected.length)return affected.join('・')+(snapshot.refreshing?'（更新中）':'');
    }
  }
  const label=snapshot.status==='stale'?'前回取得':'取得済み';
  const note=snapshot.refreshing?'（更新中）':snapshot.status==='stale'?'（配信の更新は未確認）':'';
  return label+'：'+eventJst(snapshot.fetchedAt)+note;
}
function renderStatus(){
  status.dataset.state=snapshot?.status||'loading';
  status.textContent=stateLabel()+(readOnlyRefresh?' この画面では読み直しのみ。配信元の再取得はPC版から。':'');
  refresh.disabled=Boolean(request||snapshot?.refreshing);
  refresh.textContent=refresh.disabled?'取得中…':readOnlyRefresh?'読み直す':'再取得';
  detailRefresh.disabled=refresh.disabled;
  detailRefresh.textContent=refresh.textContent;
  if(view.event){
    const entry=snapshot?.entries.find(event=>event.id===view.event);
    const category=snapshot?.categories?.[eventSource(entry?.kind)];
    const provenance=[
      ['取得状態',entry?(eventFromPrevious(snapshot,entry)?'前回取得のデータ':'取得済み'):stateLabel()],
      ['判定時刻（JST）',eventJst(snapshot?.evaluatedAt)],
    ];
    const obtained=category?.fetchedAt??snapshot?.fetchedAt;
    const updated=category?.updatedAt??snapshot?.sourceUpdatedAt?.[eventSource(entry?.kind)]??snapshot?.sourceUpdatedAt?.all;
    const revision=category?.sourceRevision??snapshot?.sourceRevision;
    const dataset={gacha:'gatya.json',stage:'sale.json',mission:'sale.json',item:'item.json'}[entry?.kind];
    provenance.push(
      ['出典',dataset?'KBC イベント配信 / '+dataset:'未確認'],
      ['地域',snapshot?'JP':'未確認'],
      ['取得時刻（JST）',eventJst(obtained)],
      ['配信元の更新（JST）',eventJst(updated)],
      ['配信元の版',revision??'未確認'],
      ['原本ID',entry?.sourceId!=null?String(entry.sourceId):'未確認'],
    );
    if(matchedTitle&&entry)provenance.push(['原本の表記',entry.title]);
    el('event-detail-provenance').replaceChildren(facts(provenance));
  }
}

function cardTime(moment){
  const value=node('span',null,'event-card-time');
  if(!Number.isFinite(moment.stamp)){value.textContent='開催枠未確認';return value;}
  value.append(time(moment.stamp,eventClock(moment.stamp)));
  if(moment.mode==='next'&&Number.isFinite(moment.to)){
    value.append(' ～ ',time(moment.to,eventDay(moment.stamp)===eventDay(moment.to)?eventClock(moment.to):eventDay(moment.to,moment.stamp)+' '+eventClock(moment.to)));
  }else if(moment.mode==='end')value.append(' まで');
  return value;
}
function eventRow(entry,moment){
  const item=node('li'),link=node('a',null,'event-card'),head=node('span',null,'event-card-title-row');
  link.href=url({event:entry.id});link.dataset.eventId=entry.id;
  link.setAttribute('aria-haspopup','dialog');link.setAttribute('aria-controls','event-detail');
  const mark=node('span','›','event-card-open');mark.setAttribute('aria-hidden','true');
  head.append(node('span',entry.title,'event-item-title'),stateCard(entry));
  const meta=node('span',null,'event-card-meta');meta.append(node('span',kindLabels[entry.kind],'event-kind-tag'),cardTime(moment));
  link.append(head,meta,mark);
  item.append(link);
  return item;
}
function eventGroup(group,index){
  const section=node('section',null,'event-day-group'),heading=node('h3',null,'event-day-heading'),items=node('ul',null,'event-cards');
  heading.id='event-day-'+index;section.setAttribute('aria-labelledby',heading.id);
  if(Number.isFinite(group.stamp))heading.append(time(group.stamp,eventDay(group.stamp,snapshot?.evaluatedAt)),node('span',group.label,'event-day-label'));
  else heading.append(node('span',group.label,'event-day-label'));
  items.setAttribute('role','list');items.append(...group.items.map(({entry,moment})=>eventRow(entry,moment)));
  section.append(heading,items);
  return section;
}
function renderList(){
  const available=snapshot&&snapshot.status!=='unavailable';
  const incomplete=eventSourceIncomplete(snapshot,view.kind);
  resultPage=available?selectEventPage(snapshot.entries,view):null;
  for(const button of phaseButtons){
    const phase=button.dataset.eventPhase,number=resultPage?.counts[phase];
    button.textContent=eventPhases[phase]+(number==null||(!number&&incomplete)?'':' '+number.toLocaleString('ja-JP'));
    button.setAttribute('aria-pressed',String(phase===view.phase));
  }
  const found=Boolean(resultPage?.total);
  rows.hidden=!found;
  el('event-empty').hidden=found;
  el('event-pages').hidden=!found||resultPage.pages===1;
  const unavailable=snapshot&&!snapshot.refreshing?'日程を取得できません。':'日程を取得しています…';
  el('event-empty').textContent=available?(incomplete?'取得できた範囲にありません。未取得の種別があります。':'条件に一致するイベントはありません。'):unavailable;
  const total=available&&(!incomplete||found)?resultPage.total.toLocaleString('ja-JP')+'件'+(incomplete?'（取得分）':''):'';
  const rejected=available&&snapshot.rejected?' · 確認できない '+snapshot.rejected+' 件は一覧外':'';
  const partial=available&&snapshot.labelsComplete===false?' · 名称未取得の項目を含む':'';
  el('event-result').textContent=total+rejected+partial;
  if(!found){listKey='';rows.replaceChildren();return;}
  if(view.page!==resultPage.page){
    view={...view,page:resultPage.page};
    updateHistory('replaceState',history.state);
  }
  const key=JSON.stringify([view.phase,view.kind,view.q,view.page,snapshot.status,snapshot.retained,resultPage.items]);
  if(key!==listKey){
    const focused=rows.contains(document.activeElement)?document.activeElement.dataset.eventId:null;
    listKey=key;
    rows.replaceChildren(...eventDayGroups(resultPage.items,snapshot).map(eventGroup));
    if(focused&&!view.event)[...rows.querySelectorAll('[data-event-id]')].find(a=>a.dataset.eventId===focused)?.focus({preventScroll:true});
  }
  el('event-position').textContent=resultPage.first+'–'+resultPage.last+' / '+resultPage.total;
  el('event-prev').disabled=resultPage.page===1;el('event-next').disabled=resultPage.page>=resultPage.pages;
}

function relatedName(ref){
  const kind=ref.kind==='gacha'?'ガチャ':ref.kind==='stage'?'ステージ':ref.kind==='map'?'マップ':'関連データ';
  const id=(typeof ref.id==='string'||typeof ref.id==='number')?String(ref.id).slice(0,100):'';
  return id?kind+' '+id:kind;
}
async function setRelated(event,target,version){
  if(!event.related.length){target.append(node('p','関連するステージ・ガチャの対応情報は未収録です。'));return;}
  const group=node('ul',null,'event-related-list'),items=event.related.map(ref=>node('li',relatedName(ref)+'：照合中…'));
  group.append(...items);target.append(group);
  let resolver;
  try{
    const {loadEventLinkResolver}=await import('/event-availability.js');
    resolver=await loadEventLinkResolver(event.related,'jp');
  }catch{/* DB未導入・未対応でもイベントそのものは表示する。 */}
  if(version!==linkVersion||view.event!==event.id||!target.isConnected)return;
  event.related.forEach((ref,i)=>{
    let link;
    try{link=resolver?.(ref);}catch{/* 照合できない参照はリンクにしない。 */}
    const href=permittedEventLink(link?.href,location.href);
    if(href){
      const anchor=node('a',link.label||relatedName(ref));anchor.href=href;items[i].replaceChildren(anchor);
      if(link.mapInfo){
        matchedMaps.push(link.mapInfo);
        const {count,stars}=link.mapInfo;
        const facts=[link.mapInfo.key,count==null?'':count+'ステージ',stars.length?'冠 '+stars.map(v=>v+'%').join(' / '):''].filter(Boolean);
        items[i].append(node('small',facts.join(' · '),'db-meta'));
      }else if(ref.kind==='gacha'&&/^[NRE]\d{1,9}$/.test(ref.code??'')){
        items[i].append(node('small',ref.code,'db-meta'));
      }
      // 配信名がIDだけの場合は、厳密に照合できた同一IDの導入データの名称を使う。
      if(event.related.length===1&&link.label&&link.label!==event.title&&
        (event.title==='ステージイベント '+event.sourceId||event.title==='ガチャ '+ref.code)){
        matchedTitle=link.label;title.textContent=matchedTitle;renderStatus();
      }
    }else items[i].textContent=relatedName(ref)+'：未収録・未確認';
  });
  void loadStageExtra();
}
function renderTiming(event,stale){
  const group=node('dl',null,'event-timing');
  for(const [label,stamp,empty]of eventDetailTiming(event,stale)){
    const pair=node('div'),value=node('dd');
    value.append(Number.isFinite(stamp)?time(stamp):node('span',empty??'未確認'));
    pair.append(node('dt',label),value);group.append(pair);
  }
  return group;
}
function clearRelated(){
  relatedKey='';linkVersion++;matchedMaps=[];stageDetail=null;matchedTitle='';
  mapRequest?.abort();mapRequest=null;
}
async function loadStageExtra(){
  const box=el('event-extra-details');
  if(!detail.open||!box.open||matchedMaps.length!==1||mapRequest||stageDetail?.status==='ready')return;
  const entry=snapshot?.entries.find(event=>event.id===view.event);
  if(entry?.kind!=='stage')return;
  const info=matchedMaps[0],version=linkVersion,controller=new AbortController();
  mapRequest=controller;stageDetail={status:'loading'};renderExtra(entry);
  const timeout=setTimeout(()=>controller.abort(),8000);
  try{
    const response=await fetch('/api/stages?'+new URLSearchParams({map:info.key}),{
      cache:'no-store',redirect:'error',signal:controller.signal,headers:{Accept:'application/json'},
    });
    if(!response.ok)throw Error('Map details unavailable');
    const facts=stageEventDetails(info,await response.json());
    if(!facts)throw Error('Map generation mismatch');
    if(version===linkVersion)stageDetail={status:'ready',facts};
  }catch{
    if(version===linkVersion)stageDetail={status:'unavailable'};
  }finally{
    clearTimeout(timeout);
    if(version===linkVersion){mapRequest=null;renderExtra(entry);}
  }
}
function renderStageExtra(body,event){
  const state=stageDetail?.status;
  if(state==='ready'){
    const info=matchedMaps[0],{rows,conditions,rewards,truncated}=stageDetail.facts;
    body.replaceChildren(
      node('p','Kenkou Battle Cats SimulatorのJP導入データ v'+info.gameVersion+'。イベント配信元とは別の情報です。','db-meta'),
      ...(rows.length?[facts(rows)]:[]),
      ...(conditions.length?[facts(conditions)]:[]),
      ...(rewards.length?[node('h4','確認できたステージ報酬'),facts(rewards)]:[node('p','この範囲で確認できるステージ報酬はありません。')]),
      node('p',truncated?'先頭12ステージの要約です。全件と入手条件は関連先で確認できます。':'その他の報酬・入手条件は関連先で確認できます。','db-meta'),
    );
  }else body.replaceChildren(node('p',state==='loading'?'KBCS導入データと照合中…':
    state==='unavailable'?'同じ版のステージ情報を確認できませんでした。イベント配信原本の期間情報は上で確認できます。':
      event.related.length?'イベント原本に報酬内訳はありません。照合できる関連マップの条件・報酬を表示します。':'イベント原本に確認できる内訳はありません。'));
}
function renderExtra(event){
  const extra=event.detail,body=el('event-extra-body'),summary=el('event-extra-title');
  const rows=[],notes=[],rates=[];
  summary.textContent=({gacha:'提供割合・ガチャ内容',item:'配布・販売内容',mission:'ミッション内容',stage:'ステージ条件・報酬'})[event.kind];
  if(event.kind==='gacha'&&extra){
    const labels={normal:'ノーマル',rare:'レア',superRare:'激レア',uberRare:'超激レア',legendRare:'伝説レア',featured:'目玉（内訳参考）'};
    for(const [key,label]of Object.entries(labels)){
      const rate=extra.rates?.[key];
      if(rate!=null&&(key!=='featured'||rate>0))rates.push([label,(rate/100).toFixed(2)+'%']);
    }
    if(extra.guaranteed!=null)rows.push(['確定枠',extra.guaranteed?'あり':'原本の指定なし']);
    if(extra.feature)rows.push(['方式',extra.feature]);
  }else if(event.kind==='item'&&extra){
    if(extra.giftName||extra.giftId>0||extra.quantity!=null)rows.push(
      ['内容',extra.giftName||(extra.giftId>0?'アイテムID '+extra.giftId:'名称は未確認')],
      ['数量',extra.quantity==null?'未確認':extra.quantity.toLocaleString('ja-JP')],
    );
    if(extra.repeat)rows.push(['受け取り',extra.repeat==='once'?'1回のみ':'繰り返し可']);
  }
  for(const value of new Set([extra?.description,extra?.message]))if(value)notes.push(node('p',value,'event-detail-text'));
  if(event.kind==='stage'){renderStageExtra(body,event);return;}
  if(rows.length||notes.length||rates.length){
    const rateList=node('dl',null,'event-rates');
    for(const [label,value]of rates){
      const pair=node('div');pair.append(node('dt',label),node('dd',value));rateList.append(pair);
    }
    body.replaceChildren(...(rates.length?[rateList]:[]),...(rows.length?[facts(rows)]:[]),...notes);
  }
  else body.replaceChildren(node('p','イベント原本に確認できる内訳はありません。'));
}
function renderDetail(){
  const entry=snapshot?.entries.find(event=>event.id===view.event);
  const stale=Boolean(entry&&eventFromPrevious(snapshot,entry));
  const key=JSON.stringify([view.event,entry,stale,snapshot?.status,snapshot?.refreshing]);
  if(key===detailKey)return;
  detailKey=key;
  title.textContent=entry?.title??'イベント詳細';
  el('event-detail-badges').replaceChildren(node('span',entry?kindLabels[entry.kind]+' · JST':'イベント詳細','db-meta'),...(entry?[stateCard(entry)]:[]));
  const notice=el('event-detail-notice');
  notice.hidden=Boolean(entry&&!stale);
  notice.textContent=entry?'前回取得した情報です。現在の配信内容は確認できていません。':
    !snapshot||snapshot.refreshing?'日程を取得しています…':
      snapshot.status==='unavailable'?'日程を取得できません。':'この取得分に対象のイベントはありません。';
  detailRefresh.hidden=Boolean(entry||!snapshot||snapshot.status!=='unavailable'||snapshot.refreshing);
  content.hidden=!entry;
  if(!entry){clearRelated();return;}

  el('event-detail-summary').replaceChildren(renderTiming(entry,stale));
  const conditions=el('event-condition-body');
  conditions.replaceChildren(facts([
    ['配信期間（JST）',period(entry.start,entry.end)],
    ['該当開催枠（JST）',entry.occurrence?period(entry.occurrence.start,entry.occurrence.end):entry.state==='inactive'?'該当枠なし':'未確認'],
    ['次の開催枠（JST）',entry.nextOccurrence?period(entry.nextOccurrence.start,entry.nextOccurrence.end):
      entry.nextOccurrenceStatus==='none'?'この配信期間内にはありません':'未確認'],
  ]),node('p','日付・時刻はJSTです。複数の条件組があるときは、いずれか一組を満たす枠が対象です。','db-meta'),conditionList(entry.rules));
  el('event-version-body').replaceChildren(facts([
    ['必要な版',eventVersion(entry.minVersion)],['対象版の上限',eventVersion(entry.maxVersion,true)],
  ]));
  const linkKey=JSON.stringify([entry.id,entry.related]);
  if(linkKey!==relatedKey){
    clearRelated();relatedKey=linkKey;
    const target=el('event-related');target.replaceChildren();
    void setRelated(entry,target,linkVersion);
  }else if(matchedTitle){
    const [ref]=entry.related;
    if(entry.title==='ステージイベント '+entry.sourceId||entry.title==='ガチャ '+ref?.code)title.textContent=matchedTitle;
    else matchedTitle='';
  }
  renderExtra(entry);
}
function render(){
  el('event-kind').value=view.kind;
  if(document.activeElement!==el('event-search'))el('event-search').value=view.q;
  for(const a of document.querySelectorAll('[data-event-back]'))a.href=url({event:''});
  // 開いたままの裏の一覧は更新しない。閉じた時に最新の絞り込みで開く前の位置に戻る。
  if(!view.event||!listReady){
    renderList();
    if(snapshot)listReady=true;
  }
  if(view.event){
    if(wasOpen!==view.event){
      for(const disclosure of content.querySelectorAll('details'))disclosure.open=false;
    }
    renderDetail();
    if(!detail.open)detail.showModal();
    if(wasOpen!==view.event){
      wasOpen=view.event;detailScroll.scrollTop=0;title.focus({preventScroll:true});
    }
  }else if(detail.open){
    detail.close();wasOpen='';detailKey='';clearRelated();restorePending=true;
  }
  if(restorePending)listFocus();
  renderStatus();
}

function nextCheck(){
  clearTimeout(timer);
  if(document.hidden)return;
  const now=Date.now();
  let delay=snapshot?.refreshing?5000:60_000;
  for(const e of snapshot?.entries||[]){
    for(const limit of [e.start,e.end,e.occurrence?.start,e.occurrence?.end,e.nextOccurrence?.start,e.nextOccurrence?.end]){
      if(limit>now)delay=Math.min(delay,limit-now+100);
    }
  }
  timer=setTimeout(()=>void load(false),Math.max(1000,delay));
}
async function load(force){
  if(request||(!force&&document.hidden))return;
  clearTimeout(timer);
  const controller=new AbortController();request=controller;renderStatus();
  const expiry=setTimeout(()=>controller.abort(),20_000);
  try{
    const send=post=>fetch(post?'/api/events/schedule/refresh?region=jp':'/api/events/schedule?region=jp',{
      method:post?'POST':'GET',cache:'no-store',redirect:'error',headers:{Accept:'application/json'},signal:controller.signal,
    });
    const post=force&&!readOnlyRefresh;
    let response=await send(post);
    if(post&&[403,404,405].includes(response.status)){
      // スマホ接続面からは配信元の取得要求を出せない。許可済みの日程表示だけを更新する。
      readOnlyRefresh=true;
      response=await send(false);
    }
    const body=await response.json();
    if(!response.ok&&!['stale','unavailable'].includes(body?.status))throw new Error('Event schedule unavailable');
    const checked=readSchedule(body);
    if(checked.status==='unavailable'&&previous)snapshot={...previous,status:'stale',retained:true,refreshing:checked.refreshing,reason:checked.reason};
    else {
      snapshot=checked;
      if(checked.status!=='unavailable')previous=checked;
    }
  }catch{
    snapshot=previous?{...previous,status:'stale',retained:true,refreshing:false}:{status:'unavailable',entries:[],rejected:0};
  }finally{
    clearTimeout(expiry);request=null;render();nextCheck();
  }
}

rows.addEventListener('click',event=>{
  const anchor=event.target.closest('a[data-event-id]');
  if(!anchor||!primary(event))return;
  event.preventDefault();clearTimeout(searchTimer);
  // 関連先へ遷移した後に戻っても、オーバーレイと一覧の位置は別々に復元する。
  returnTo={id:anchor.dataset.eventId,top:page.scrollTop};
  try{history.replaceState({...history.state,eventsListReturn:returnTo},'');}catch{}
  navigate({event:returnTo.id},{fromList:true});
});
closeButton.addEventListener('click',closeDetail);
detailRefresh.addEventListener('click',()=>void load(true));
el('event-extra-details').addEventListener('toggle',()=>void loadStageExtra());
detail.addEventListener('cancel',event=>{event.preventDefault();closeDetail();});
detail.addEventListener('keydown',event=>{
  if(event.key!=='Tab'||event.defaultPrevented||event.altKey||event.ctrlKey||event.metaKey)return;
  const candidates=[...detail.querySelectorAll('button:not([disabled]),a[href],summary')].filter(element=>{
    const disclosure=element.closest('details:not([open])');
    return element.getClientRects().length&&!element.closest('[hidden]')&&(!disclosure||element===disclosure.firstElementChild);
  });
  if(!candidates.length)return;
  event.preventDefault();
  const index=candidates.indexOf(document.activeElement);
  const next=index<0?(event.shiftKey?candidates.length-1:0):(index+(event.shiftKey?-1:1)+candidates.length)%candidates.length;
  candidates[next].focus();
});
let downOutside=false;
function isBackdrop(event){
  if(event.target!==detail)return false;
  const bounds=detail.getBoundingClientRect();
  return event.clientX<bounds.left||event.clientX>=bounds.right||event.clientY<bounds.top||event.clientY>=bounds.bottom;
}
detail.addEventListener('pointerdown',event=>{downOutside=event.isPrimary&&isBackdrop(event);});
detail.addEventListener('click',event=>{
  if(downOutside&&isBackdrop(event))closeDetail();
  downOutside=false;
});
window.addEventListener('popstate',()=>{
  clearTimeout(searchTimer);closing=false;
  view=readLocation();el('event-search').value=view.q;
  if(!view.event&&history.state?.eventsListReturn)restorePending=true;
  render();
});
filters.addEventListener('submit',event=>{
  event.preventDefault();clearTimeout(searchTimer);
  el('event-search').blur();navigate({q:el('event-search').value.trim(),page:1},{replace:true});
});
el('event-search').addEventListener('input',event=>{
  if(event.isComposing)return;
  clearTimeout(searchTimer);searchTimer=setTimeout(()=>navigate({q:event.target.value.trim(),page:1},{replace:true}),200);
});
el('event-search').addEventListener('compositionend',event=>{
  clearTimeout(searchTimer);navigate({q:event.target.value.trim(),page:1},{replace:true});
});
el('event-kind').addEventListener('change',event=>{
  clearTimeout(searchTimer);navigate({kind:event.target.value,q:el('event-search').value.trim(),page:1});
});
for(const button of phaseButtons)button.addEventListener('click',()=>{
  clearTimeout(searchTimer);navigate({phase:button.dataset.eventPhase,q:el('event-search').value.trim(),page:1});
});
el('event-reset').addEventListener('click',()=>{
  clearTimeout(searchTimer);el('event-search').value='';navigate({q:'',kind:'',phase:'all',page:1});
});
el('event-prev').addEventListener('click',()=>{if(resultPage?.page>1)navigate({page:resultPage.page-1});});
el('event-next').addEventListener('click',()=>{if(resultPage?.page<resultPage?.pages)navigate({page:resultPage.page+1});});
refresh.addEventListener('click',()=>void load(true));
document.addEventListener('visibilitychange',()=>{if(document.hidden)clearTimeout(timer);else void load(false);});
window.addEventListener('pageshow',event=>{if(event.persisted)void load(false);});
restorePending=!view.event&&Boolean(history.state?.eventsListReturn);
render();void load(false);
