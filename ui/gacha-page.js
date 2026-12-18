import {gachaBanner,gachaSeriesBanners,gachaUrl,latestGachas,loadGachaCatalog} from './gacha.js';
import {loadUnitDatabase} from './src/shared/game/units.js';
import {eventFilterMessage,isOngoingGacha,knownGachaEventKeys,markMissingEventTargets,observeEventAvailability} from './event-availability.js';
import {imageHtml,handleUnitImages} from './src/features/units/view.js';
import {escapeHtml as esc} from './src/shared/game/database-view.js';
import {rarityNames} from './src/shared/game/unit-stats.js';

const element=id=>document.getElementById(id);
const params=new URLSearchParams(location.search);
const normalize=value=>String(value??'').normalize('NFKC').toLowerCase().trim();
const code=set=>set.kind+set.id;
const seriesCode=set=>set.series==null?'':'s'+String(set.series).padStart(2,'0');
const titlePrefix=set=>[code(set),seriesCode(set)].filter(Boolean).join(' ');
const categories={selection:'セレクション・その他',fest:'祭・プラチナ・レジェンド',regular:'常設',collab:'コラボ',seasonal:'季節',overseas:'海外版'};

function bannerContent(set,seriesBanner){
  const fallback=set.category==='overseas'?'海外用データ':'バナーなし';
  const message='<span class="gacha-banner-missing">'+fallback+'</span>';
  return gachaBanner(set,seriesBanner)+message;
}

function gachaTile(set,{related=false,seriesBanner}={}){
  const label=related?' title="'+esc(set.title)+'"':'';
  const name=related?'<span class="visually-hidden"> '+esc(set.title)+'</span>':' '+esc(set.title);
  return '<li><a class="gacha-list-entry" href="'+esc(gachaUrl(set))+'"'+label+'>'+
    '<div class="gacha-list-banner">'+bannerContent(set,seriesBanner)+'</div>'+
    '<span class="gacha-entry-name"><strong>'+(related?code(set):titlePrefix(set))+'</strong>'+name+'</span></a></li>';
}

function showList(sets,units,bannerFor){
  const search=element('gacha-query'),kind=element('gacha-kind'),order=element('gacha-order');
  const filter=element('gacha-category'),activeOnly=element('gacha-active-only'),activeStatus=element('gacha-active-status');
  activeOnly.checked=params.get('active')==='1';
  let availability={status:'idle'},knownScheduleKeys;
  const observeActive=observeEventAvailability(view=>{
    if(view.status==='ready')knownScheduleKeys??=knownGachaEventKeys(sets);
    availability=knownScheduleKeys?markMissingEventTargets(view,'gacha',knownScheduleKeys):view;
    render();
  },{category:'gacha'});
  const chosen=group=>group.querySelector('input:checked').value;
  const matches=(set,query)=>normalize([titlePrefix(set),set.title,set.series==null?'':'s'+set.series,set.seriesName].join(' ')).includes(query)||
    set.entries.some(entry=>units.get(entry.unit)?.forms.some(form=>normalize(form.name).includes(query)));
  function updateCategories(){
    const previous=filter.value;
    const available=new Set(sets.filter(set=>set.kind===chosen(kind)).map(set=>set.category));
    filter.replaceChildren(new Option('指定なし',''),...Object.entries(categories).filter(([key])=>available.has(key))
      .map(([key,label])=>new Option(label,key)));
    if(available.has(previous))filter.value=previous;
  }
  function render(){
    const type=chosen(kind),query=normalize(search.value),bySeries=chosen(order)==='series';
    const pending=activeOnly.checked&&availability.status!=='ready';
    activeStatus.textContent=activeOnly.checked?eventFilterMessage(availability,'gacha'):'';
    activeStatus.hidden=!activeStatus.textContent;
    const selected=pending?[]:sets.filter(set=>set.kind===type&&(!filter.value||set.category===filter.value)
      &&(!activeOnly.checked||isOngoingGacha(availability.keys,set)));
    const rows=(bySeries?latestGachas(selected):selected).filter(set=>matches(set,query)).sort((a,b)=>
      (bySeries?(a.series??Infinity)-(b.series??Infinity):0)||b.id-a.id);
    element('gacha-list').innerHTML=rows.map(set=>gachaTile(set,{seriesBanner:bannerFor(set)})).join('');
    element('gacha-count').textContent=pending?'':rows.length?rows.length+'件':activeOnly.checked?'選択中の種類に該当する開催中のガチャはありません。':'該当するガチャはありません。';
  }
  search.addEventListener('input',render);
  kind.addEventListener('change',()=>{updateCategories();render();});
  order.addEventListener('change',render);
  filter.addEventListener('change',render);
  activeOnly.addEventListener('change',()=>{
    const query=new URLSearchParams(location.search);
    if(activeOnly.checked)query.set('active','1');else query.delete('active');
    history.replaceState(history.state,'',location.pathname+(query.size?'?'+query:'')+location.hash);
    observeActive(activeOnly.checked);
    render();
  });
  updateCategories();
  observeActive(activeOnly.checked);
  render();
  element('gacha-catalog').hidden=false;
}

function memberLabel(entry){
  const id=(entry.unit!=null?'ユニットID ':'候補ID ')+entry.id;
  return id+' / 原本枠 '+entry.slot;
}

function memberView(entry,database,units){
  const unit=units.get(entry.unit),form=unit?.forms[0];
  if(entry.pool===1)return {name:form?.name??unit?.name??'ユニット '+entry.id,
    image:form?.icon?imageHtml(database,form,69,53):'',href:form?'/pages/unit-detail/?id='+unit.id:''};
  return {name:entry.name??(entry.pool===3?'アイテム ':'候補ID ')+entry.id,
    image:entry.icon?'<img class="gacha-item-icon" src="/api/asset/'+esc(entry.icon)+'" alt="" width="48" height="48" loading="lazy">':''};
}

function memberPanel(title,members,{rank=-1,units=false}={}){
  if(!members.length)return '';
  const pictures=members.map((member,index)=>{
    const label=esc(index+' '+member.name+' / '+member.label);
    const picture=(member.image||'<span class="gacha-image-missing">画像未収録</span>')+
      '<span class="gacha-member-number" aria-hidden="true">'+index+'</span>';
    return '<li>'+(member.href?'<a href="'+esc(member.href)+'" aria-label="'+label+'" title="'+label+'">'+picture+'</a>':
      '<span class="gacha-item-image" title="'+label+'">'+picture+'</span>')+'</li>';
  }).join('');
  const names=members.map((member,index)=>'<li><span class="gacha-name-number" aria-hidden="true">'+index+'</span> '+
    '<span title="'+esc(member.label)+'">'+esc(member.name)+'</span></li>').join('');
  return '<section class="gacha-group" data-rarity="'+rank+'"><h2>'+esc(title)+
    '<small>'+members.length+(units?'体':'枠')+'</small></h2><ul class="gacha-portraits" aria-label="'+esc(title)+'の画像">'+pictures+
    '</ul><ol class="gacha-names" start="0" aria-label="'+esc(title)+'の名前">'+names+'</ol></section>';
}

function showEvent(event,database,units){
  const featured=event.featured;
  const entries=featured?.entries??[];
  const hasFeatured=entries.length>0;
  element('gacha-featured').innerHTML='<section class="gacha-group" aria-labelledby="gacha-event-title">'+
    '<h2 id="gacha-event-title">'+(hasFeatured?'目玉アイテム':'イベントガチャの確定枠')+'</h2>'+
    (hasFeatured?'<ul class="gacha-portraits gacha-featured-list" aria-label="目玉アイテムの取得上限">'+entries.map(entry=>{
      const member=memberView(entry,database,units);
      return '<li>'+(member.image||'<span class="gacha-image-missing">画像未収録</span>')+
        '<span title="取得上限"><span class="visually-hidden">取得上限 </span>×'+entry.limit+'</span><small>'+esc(member.name)+'</small></li>';
    }).join('')+'</ul>':'')+'<dl class="gacha-guarantee">'+
    (hasFeatured&&featured.interval>0?'<div><dt>目玉枠の確定間隔</dt><dd>'+featured.interval+'回</dd></div>':'')+
    (event.guaranteeInterval>0?'<div><dt>周期確定の間隔</dt><dd>'+event.guaranteeInterval+'回 <small>配信で確定枠が有効な場合</small></dd></div>':'')+
    '</dl></section>';
}

function showDetail(selected,sets,database,units,bannerFor){
  element('gacha-title').textContent=titlePrefix(selected)+' '+selected.title;
  element('gacha-detail').dataset.kind=selected.kind;
  document.title=selected.title+' | Kenkou Battle Cats Simulator';
  element('gacha-banner').innerHTML=bannerContent(selected,bannerFor(selected));
  const neighbors=sets.filter(set=>set.kind===selected.kind).sort((a,b)=>a.id-b.id);
  const index=neighbors.indexOf(selected);
  for(const [id,set,label] of [['gacha-previous',neighbors[index-1],'前のガチャ'],['gacha-next',neighbors[index+1],'次のガチャ']]){
    const link=element(id);
    if(set){link.href=gachaUrl(set);link.textContent=label+' '+code(set);link.hidden=false;}
  }

  if(selected.kind==='E'&&(selected.featured?.entries.length||selected.guaranteeInterval))showEvent(selected,database,units);
  const groups=new Map(),items=[],other=[];
  for(const entry of selected.entries){
    const member={...memberView(entry,database,units),label:memberLabel(entry)};
    if(entry.pool===1){
      const rank=units.get(entry.unit)?.rarity??-1;
      if(!groups.has(rank))groups.set(rank,[]);
      groups.get(rank).push(member);
    }else if(entry.pool===3)items.push(member);
    else other.push(member);
  }
  element('gacha-members').innerHTML=[...groups].sort(([a],[b])=>b-a).map(([rank,entries])=>
    memberPanel(rarityNames[rank]??'分類未収録',entries,{rank,units:true})).join('');
  element('gacha-items').innerHTML=memberPanel('排出アイテム',items)+memberPanel('その他の排出候補',other);
  const related=selected.series==null?[]:neighbors.filter(set=>set.series===selected.series&&set.id!==selected.id).reverse();
  if(related.length){
    const section=element('gacha-related');
    section.querySelector('ul').innerHTML=related.map(set=>gachaTile(set,{related:true})).join('');
    section.hidden=false;
  }
  element('gacha-detail').hidden=false;
}

const status=element('gacha-status');
try{
  const [catalog,database]=await Promise.all([loadGachaCatalog(),loadUnitDatabase()]);
  if(catalog.buildId!==database.buildId)throw Error('キャラとガチャのDBの版が一致しません。');
  const units=new Map(database.units.map(unit=>[unit.id,unit]));
  const selected=catalog.sets.find(set=>set.kind===params.get('kind')&&String(set.id)===params.get('id'));
  const bannerFor=gachaSeriesBanners(catalog.sets);
  handleUnitImages();
  element('main').addEventListener('error',event=>{
    if(event.target.matches?.('.gacha-banner')){
      if(event.target.nextElementSibling?.matches('small'))event.target.nextElementSibling.remove();
      event.target.remove();
    }
    if(event.target.matches?.('.gacha-item-icon'))event.target.replaceWith(Object.assign(document.createElement('span'),{className:'gacha-image-missing',textContent:'画像未収録'}));
  },true);
  if(selected)showDetail(selected,catalog.sets,database,units,bannerFor);
  else showList(catalog.sets,units,bannerFor);
  if(params.has('id')&&!selected)status.textContent='指定されたガチャは収録されていません。';
  else status.hidden=true;
}catch(error){status.textContent=error.message;}
