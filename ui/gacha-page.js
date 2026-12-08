import {gachaKinds,gachaBanner,gachaSeriesBanners,gachaUrl,latestGachas,loadGachaCatalog} from './gacha.js';
import {loadUnitDatabase} from './src/shared/game/units.js';
import {imageHtml,handleUnitImages} from './src/features/units/view.js';
import {escapeHtml as esc} from './src/shared/game/database-view.js';
import {rarityNames} from './src/shared/game/unit-stats.js';

const element=id=>document.getElementById(id);
const params=new URLSearchParams(location.search);
const normalize=value=>String(value??'').normalize('NFKC').toLowerCase().trim();
const code=set=>set.kind+set.id;
const series=set=>set.series==null?'':('s'+set.series+(set.seriesName?' '+set.seriesName:''));

function showList(sets,units,bannerFor){
  const search=element('gacha-query'),kind=element('gacha-kind'),order=element('gacha-order');
  const latest=latestGachas(sets);
  const chosen=group=>group.querySelector('input:checked').value;
  const matches=(set,query)=>normalize([set.title,code(set),series(set)].join(' ')).includes(query)||
    set.entries.some(entry=>units.get(entry.unit)?.forms.some(form=>normalize(form.name).includes(query)));
  function render(){
    const type=chosen(kind),query=normalize(search.value);
    const rows=(chosen(order)==='series'?latest:sets).filter(set=>(!type||set.kind===type)&&matches(set,query))
      .sort((a,b)=>a.kind.localeCompare(b.kind)||b.id-a.id);
    element('gacha-list').innerHTML=rows.map(set=>{
      const banner=gachaBanner(set,bannerFor(set));
      return '<li><a class="gacha-list-entry" href="'+esc(gachaUrl(set))+'">'+
        (banner?'<div class="gacha-list-banner">'+banner+'</div>':'')+
        '<span class="gacha-entry-name"><strong>'+code(set)+'</strong> '+esc(set.title)+'</span>'+
        '<small class="db-meta">'+esc([gachaKinds[set.kind]+'ガチャ',series(set)].filter(Boolean).join(' / '))+'</small></a></li>';
    }).join('');
    element('gacha-count').textContent=rows.length?rows.length+'件':'該当するガチャはありません。';
  }
  search.addEventListener('input',render);
  kind.addEventListener('change',render);
  order.addEventListener('change',render);
  render();
  element('gacha-catalog').hidden=false;
}

function memberLabel(entry){
  const id=(entry.unit!=null?'ユニットID ':'候補ID ')+entry.id;
  return id+' / 原本枠 '+entry.slot;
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

function showDetail(selected,sets,database,units,bannerFor){
  element('gacha-title').textContent=code(selected)+' '+selected.title;
  document.title=selected.title+' | KBCS';
  element('gacha-banner').innerHTML=gachaBanner(selected,bannerFor(selected));
  element('gacha-meta').textContent=[gachaKinds[selected.kind]+'ガチャ',series(selected)].filter(Boolean).join(' / ');
  const neighbors=sets.filter(set=>set.kind===selected.kind).sort((a,b)=>a.id-b.id);
  const index=neighbors.indexOf(selected);
  for(const [id,set,label] of [['gacha-previous',neighbors[index-1],'前のガチャ'],['gacha-next',neighbors[index+1],'次のガチャ']]){
    const link=element(id);
    if(set){link.href=gachaUrl(set);link.textContent=label+' '+code(set);link.hidden=false;}
  }

  const groups=new Map(),members=[],items=[],other=[];
  for(const entry of selected.entries){
    const unit=units.get(entry.unit),form=unit?.forms[0],label=memberLabel(entry);
    if(entry.pool===1){
      const member={name:form?.name??unit?.name??'ユニット '+entry.id,label,
        image:form?.icon?imageHtml(database,form,69,53):'',href:form?'/pages/unit-detail/?id='+unit.id:''};
      const rank=unit?.rarity??-1;
      if(!groups.has(rank))groups.set(rank,[]);
      groups.get(rank).push(member);members.push(member);
    }else if(entry.pool===3){
      items.push({name:entry.name??'アイテム '+entry.id,label,
        image:entry.icon?'<img src="/api/asset/'+esc(entry.icon)+'" alt="" width="48" height="48" loading="lazy">':''});
    }else other.push({name:entry.name??'候補ID '+entry.id,label});
  }
  const toggle=element('gacha-group');
  function renderMembers(){
    element('gacha-members').innerHTML=toggle.checked?[...groups].sort(([a],[b])=>b-a).map(([rank,entries])=>
      memberPanel(rarityNames[rank]??'分類未収録',entries,{rank,units:true})).join(''):
      memberPanel('排出キャラクター',members,{units:true});
  }
  element('gacha-group-control').hidden=members.length===0;
  toggle.addEventListener('change',renderMembers);
  renderMembers();
  element('gacha-items').innerHTML=memberPanel('排出アイテム',items)+memberPanel('その他の排出候補',other);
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
    if(event.target.matches?.('.gacha-banner'))event.target.parentElement.replaceChildren();
  },true);
  if(selected)showDetail(selected,catalog.sets,database,units,bannerFor);
  else showList(catalog.sets,units,bannerFor);
  if(params.has('id')&&!selected)status.textContent='指定されたガチャは収録されていません。';
  else status.hidden=true;
}catch(error){status.textContent=error.message;}
