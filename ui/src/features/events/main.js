import {eventFromPrevious,eventJst,eventKinds,eventPhases,eventRuleLines,eventSource,eventSourceIncomplete,eventSources,eventStates,eventVersion,eventViewParams,permittedEventLink,readEventView,readSchedule,selectEventPage} from './model.js';

const el=id=>document.getElementById(id);
const node=(tag,text,className)=>{
  const element=document.createElement(tag);
  if(text!=null)element.textContent=String(text);
  if(className)element.className=className;
  return element;
};
const page=el('main'),list=el('event-list'),detail=el('event-detail'),title=el('event-title'),rows=el('event-rows');
const status=el('event-fetch-status'),filters=el('event-filters'),refresh=el('event-refresh'),content=el('event-detail-content');
const phaseButtons=[...el('event-phases').querySelectorAll('button')];
let view=readEventView(location.search),snapshot=null,previous=null,request=null,timer=0,searchTimer=0;
let listKey='',detailKey='',listScroll=0,lastOpened='',resultPage=null,linkVersion=0,readOnlyRefresh=false;

function url(patch={}){
  const query=eventViewParams({...view,...patch}).toString();
  return '/pages/events/'+(query?'?'+query:'');
}
function updateHistory(method,state){
  const next=url();
  try{history[method](state,'',next);return true;}
  catch{
    // queryを履歴だけで変更できないカスタムスキームでも、同じ画面のURLとして開ける。
    if(new URL(next,location.href).href===location.href)return true;
    if(method==='replaceState')location.replace(next);
    else location.assign(next);
    return false;
  }
}
function navigate(patch,{replace=false,fromList=false,focus=false}={}){
  view={...view,...patch};
  if(!updateHistory(replace?'replaceState':'pushState',fromList?{eventListOrigin:true}:null))return;
  render();
  if(focus&&view.event){page.scrollTop=0;title.focus({preventScroll:true});}
}
function primary(event){return event.button===0&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey&&!event.altKey;}
function listFocus(){
  if(view.event||!resultPage)return;
  const saved=history.state?.eventsListReturn;
  const id=saved?.id||lastOpened;
  const top=Number.isFinite(saved?.top)?saved.top:listScroll;
  if(saved){
    const state={...history.state};delete state.eventsListReturn;
    try{history.replaceState(state,'');}catch{}
  }
  requestAnimationFrame(()=>{
    if(view.event)return;
    const match=[...rows.querySelectorAll('[data-event-id]')].find(a=>a.dataset.eventId===id);
    (match||phaseButtons.find(button=>button.dataset.eventPhase===view.phase))?.focus({preventScroll:true});
    page.scrollTop=top;
  });
}

function time(stamp){
  const t=node('time',eventJst(stamp));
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
function stateText(entry){return eventStates[entry.state]+(eventFromPrevious(snapshot,entry)?'（前回）':'');}
function stateCard(entry){
  const card=node('span',stateText(entry),'event-status');
  card.dataset.state=entry.state;
  return card;
}
function dataTable(entries){
  const table=node('table',null,'data-sheet'),body=table.createTBody();
  for(const [key,value]of entries){
    const row=body.insertRow(),label=node('th',key,'data-sheet-label'),cell=row.insertCell();
    label.scope='row';row.prepend(label);
    if(value instanceof Node)cell.append(value);
    else cell.textContent=value;
  }
  return table;
}
function conditionList(rules){
  if(rules===null)return node('p','条件の内訳は未収録です。');
  if(!rules.length)return node('p','周期の追加条件はありません。');
  const groups=node('ol',null,'event-rule-list');
  rules.forEach(rule=>{
    const group=node('li'),lines=eventRuleLines(rule);
    group.append(lines.length?dataTable(lines):node('p','追加の制限なし'));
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
  if(view.event){
    const entry=snapshot?.entries.find(event=>event.id===view.event);
    const category=snapshot?.categories?.[eventSource(entry?.kind)];
    const provenance=[
      ['取得状態',entry?(eventFromPrevious(snapshot,entry)?'前回取得のデータ':'取得済み'):stateLabel()],
      ['判定時刻（JST）',eventJst(snapshot?.evaluatedAt)],
    ];
    const obtained=category?.fetchedAt??snapshot?.fetchedAt;
    const updated=category?.updatedAt??snapshot?.sourceUpdatedAt?.[eventSource(entry?.kind)]??snapshot?.sourceUpdatedAt?.all;
    if(obtained!=null)provenance.push(['取得時刻（JST）',eventJst(obtained)]);
    if(updated!=null)provenance.push(['配信元の更新（JST）',eventJst(updated)]);
    const revision=category?.sourceRevision??snapshot?.sourceRevision;
    if(revision)provenance.push(['配信元の版',revision]);
    if(entry?.sourceId!=null)provenance.push(['原本ID',String(entry.sourceId)]);
    el('event-detail-provenance').replaceChildren(dataTable(provenance));
  }
}

function eventRow(entry){
  const r=node('tr'),name=node('th'),link=node('a',entry.title,'event-item-title'),phase=node('td'),when=node('td');
  name.scope='row';link.href=url({event:entry.id});link.dataset.eventId=entry.id;
  name.append(link,node('small',eventKinds[entry.kind],'db-meta'));
  phase.append(stateCard(entry));when.append(period(entry.start,entry.end));
  r.append(name,phase,when);
  return r;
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
  el('event-table').hidden=!found;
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
    if(!updateHistory('replaceState',history.state))return;
  }
  const key=JSON.stringify([view.phase,view.kind,view.q,view.page,snapshot.status,snapshot.retained,resultPage.items]);
  if(key!==listKey){
    const focused=rows.contains(document.activeElement)?document.activeElement.dataset.eventId:null;
    listKey=key;
    rows.replaceChildren(...resultPage.items.map(eventRow));
    if(focused)[...rows.querySelectorAll('[data-event-id]')].find(a=>a.dataset.eventId===focused)?.focus({preventScroll:true});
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
    }else items[i].textContent=relatedName(ref)+'：未収録・未確認';
  });
}
function section(label,child){
  const s=node('section',null,'table-section'),b=node('div',null,'table-section-body');
  b.append(child);s.append(node('h3',label),b);return s;
}
function renderDetail(){
  const event=snapshot?.entries.find(entry=>entry.id===view.event);
  const key=JSON.stringify([view.event,event,snapshot?.status,snapshot?.retained,snapshot?.sourceRevision]);
  if(key===detailKey)return;
  const opened=content.querySelector('#event-condition-details')?.open;
  detailKey=key;
  const version=++linkVersion;
  if(!event){
    title.textContent='イベント詳細';
    const message=!snapshot?'日程を取得しています…':snapshot.status==='unavailable'?'日程を取得できません。':'この取得分に対象のイベントはありません。';
    content.replaceChildren(node('p',message));
    return;
  }
  title.textContent=event.title;
  const table=dataTable([
    ['種別',eventKinds[event.kind]],['開催状況',stateCard(event)],['開催期間（JST）',period(event.start,event.end)],
    ['該当開催枠（JST）',event.occurrence?period(event.occurrence.start,event.occurrence.end):event.state==='inactive'?'該当枠なし':'未確認'],
  ]);
  const rules=node('details',null,'table-section');
  rules.id='event-condition-details';rules.open=opened??true;
  const ruleBody=node('div',null,'table-section-body');
  ruleBody.append(dataTable([['必要な版',eventVersion(event.minVersion)],['対象版の上限',eventVersion(event.maxVersion,true)]]));
  ruleBody.append(node('p','日付・時刻はJSTです。複数の条件組は、いずれか一組を満たす枠が対象です。','db-meta'),conditionList(event.rules));
  rules.append(node('summary','繰り返し・実施条件'),ruleBody);
  const related=node('div');
  const layout=node('div',null,'event-detail-sections');
  layout.append(section('日程',table),rules,section('関連データ',related));
  content.replaceChildren(layout);
  void setRelated(event,related,version);
}
function render(){
  detail.hidden=!view.event;list.hidden=Boolean(view.event);
  el('event-kind').value=view.kind;
  if(document.activeElement!==el('event-search'))el('event-search').value=view.q;
  for(const a of document.querySelectorAll('[data-event-back]'))a.href=url({event:''});
  if(view.event)renderDetail();else {
    detailKey='';linkVersion++;renderList();
    if(history.state?.eventsListReturn)listFocus();
  }
  renderStatus();
}

function nextCheck(){
  clearTimeout(timer);
  if(document.hidden)return;
  const now=Date.now();
  let delay=snapshot?.refreshing?5000:60_000;
  for(const e of snapshot?.entries||[]){
    for(const limit of [e.start,e.end,e.occurrence?.start,e.occurrence?.end]){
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
  listScroll=page.scrollTop;lastOpened=anchor.dataset.eventId;
  // 関連先からプロセスをまたいで戻っても、一覧の位置とフォーカスを履歴で復元する。
  try{history.replaceState({...history.state,eventsListReturn:{id:lastOpened,top:listScroll}},'');}catch{}
  navigate({event:lastOpened},{focus:true,fromList:true});
});
for(const a of document.querySelectorAll('[data-event-back]')){
  a.addEventListener('click',event=>{
    if(!view.event||!primary(event))return;
    event.preventDefault();
    if(history.state?.eventListOrigin)history.back();
    else{navigate({event:''},{replace:true});listFocus();}
  });
}
window.addEventListener('popstate',()=>{
  clearTimeout(searchTimer);
  const hasReturn=Boolean(history.state?.eventsListReturn);
  view=readEventView(location.search);el('event-search').value=view.q;render();
  if(view.event){page.scrollTop=0;title.focus({preventScroll:true});}
  else if(!hasReturn)listFocus();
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
render();void load(false);
