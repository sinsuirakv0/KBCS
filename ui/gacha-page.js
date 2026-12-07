import {gachaKinds,gachaBanner,gachaUrl,latestGachas,loadGachaCatalog} from './gacha.js';
import {loadUnitDatabase} from './src/shared/game/units.js';
import {imageHtml,handleUnitImages} from './src/features/units/view.js';
import {escapeHtml as esc} from './src/shared/game/database-view.js';

const element=id=>document.getElementById(id),params=new URLSearchParams(location.search);
const status=element('gacha-status'),search=element('gacha-query'),kind=element('gacha-kind'),history=element('gacha-history');
const rarity=['基本','レア','激レア','超激レア','伝説レア'];
const normalizeQuery=value=>value.normalize('NFKC').toLowerCase().trim();

try{
  const [catalog,database]=await Promise.all([loadGachaCatalog(),loadUnitDatabase()]);
  if(catalog.buildId!==database.buildId)throw Error('キャラとガチャのDBの版が一致しません。');
  const units=new Map(database.units.map(unit=>[unit.id,unit]));
  const selected=catalog.sets.find(set=>set.kind===params.get('kind')&&String(set.id)===params.get('id'));
  const contains=(set,query)=>normalizeQuery([set.title,set.seriesName,set.kind+set.id,set.series==null?'':'s'+set.series].join(' ')).includes(query);
  const drawList=()=>{
    const query=normalizeQuery(search.value.trim());
    const entries=(history.checked?catalog.sets:latestGachas(catalog.sets))
      .filter(set=>(!kind.value||set.kind===kind.value)&&contains(set,query))
      .sort((a,b)=>a.kind.localeCompare(b.kind)||b.id-a.id);
    element('gacha-list').innerHTML=entries.map(set=>'<tr><td>'+set.kind+set.id+'</td><td>'+gachaKinds[set.kind]+
      '</td><td><a href="'+esc(gachaUrl(set))+'">'+esc(set.title)+'</a></td><td>'+(set.series==null?'—':'s'+set.series+' '+esc(set.seriesName??''))+'</td></tr>').join('');
    status.textContent=(params.has('id')&&!selected?'指定されたガチャは収録されていません。 ':'')+entries.length+'件';
  };
  function member(entry){
    const unit=units.get(entry.unit),form=unit?.forms[0];
    const name=esc(form?.name??entry.name??(entry.pool===2?'候補種別2':'未収録'));
    const image=form?imageHtml(database,form,42,32):entry.icon?'<img src="/api/asset/'+esc(entry.icon)+'" alt="" width="32" height="32" loading="lazy">':'';
    const value=image+'<span>'+name+'<small>枠 '+entry.slot+' / ID '+entry.id+'</small></span>';
    return '<li class="gacha-member">'+(form?'<a href="/pages/unit-detail/?id='+unit.id+'">'+value+'</a>':value)+'</li>';
  }
  if(selected){
    const title=element('gacha-title');title.textContent=selected.title;document.title=selected.title+' | KBCS';
    element('gacha-meta').textContent=gachaKinds[selected.kind]+'ガチャ / '+selected.kind+selected.id+(selected.series==null?'':' / s'+selected.series);
    const related=catalog.sets.filter(set=>set.kind===selected.kind&&selected.series!=null&&set.series===selected.series&&set.banner).sort((a,b)=>b.id-a.id);
    element('gacha-banner').innerHTML=gachaBanner(selected,related[0]?.banner);
    const groups=new Map();
    for(const entry of selected.entries){const rank=entry.rarity??-1;if(!groups.has(rank))groups.set(rank,[]);groups.get(rank).push(entry);}
    element('gacha-members').innerHTML=[...groups].sort(([a],[b])=>b-a).map(([rank,entries])=>{
      const label=rarity[rank]??(rank<0?'分類未収録':'レアリティ '+rank);
      return '<tr><th scope="row">'+esc(label)+'</th><td><ul class="gacha-members">'+entries.map(member).join('')+'</ul></td></tr>';
    }).join('');
    element('gacha-detail').hidden=false;
    kind.value=selected.kind;
  }
  search.addEventListener('input',drawList);
  kind.addEventListener('change',drawList);history.addEventListener('change',drawList);
  drawList();
  element('gacha-catalog').hidden=false;
  handleUnitImages();
}catch(error){status.textContent=error.message;}
