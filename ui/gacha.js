import {escapeHtml as esc} from './src/shared/game/database-view.js';

const seriesKey=set=>set.kind+':'+(set.series==null?'id'+set.id:set.series);
const asset=path=>'/api/asset/'+path;
let pending;

export function loadGachaCatalog(){
  return pending??=fetch('/api/gacha').then(async response=>{
    const data=await response.json();
    if(!response.ok)throw Error(data.error||'ガチャを読み込めませんでした。');
    if(data.schemaVersion!==1||!Array.isArray(data.sets))throw Error('ガチャデータの形式が不正です。');
    return data;
  }).catch(error=>{pending=null;throw error;});
}

export function latestGachas(sets){
  const latest=new Map();
  for(const set of sets){
    const key=seriesKey(set);
    const previous=latest.get(key);
    if(!previous){
      latest.set(key,set);
      continue;
    }
    const domestic=set.category!=='overseas';
    const previousDomestic=previous.category!=='overseas';
    if(domestic===previousDomestic?set.id>previous.id:domestic)latest.set(key,set);
  }
  return [...latest.values()];
}

export const gachaUrl=set=>'/pages/gacha/?'+new URLSearchParams({kind:set.kind,id:set.id});

export function gachaSeriesBanners(sets){
  const banners=new Map(latestGachas(sets.filter(set=>set.banner&&set.category!=='overseas')).map(set=>[seriesKey(set),set.banner]));
  return set=>banners.get(seriesKey(set));
}

export function gachaBanner(set,seriesBanner){
  if(set.category==='overseas')return '';
  const banner=set.banner??seriesBanner;
  if(!banner)return '';
  const button=banner.includes('_btn');
  return '<img class="gacha-banner'+(button?' gacha-banner-button':'')+'" src="'+esc(asset(banner))+'" alt="" loading="lazy"'+
    (button?'':' width="860" height="240"')+'>' + (!set.banner?'<small class="db-meta">シリーズ画像</small>':'');
}

export function unitGachas(sets,unit,history=false){
  const common=unit.rarity===2||unit.rarity===3;
  return (history?sets:latestGachas(sets)).filter(set=>{
    const candidate=set.entries.find(entry=>entry.unit===unit.id);
    if(!candidate)return false;
    if(!common)return true;
    const peers=new Set(set.entries.filter(entry=>entry.unit!=null&&entry.rarity===candidate.rarity).map(entry=>entry.unit));
    return peers.size<=5;
  });
}

export function createUnitGachaPanel(database,unit){
  const panel=document.createElement('div');
  panel.className='unit-gacha';
  panel.innerHTML='<div class="db-toolbar"><label><input type="checkbox">過去のガチャも表示</label><a href="/pages/gacha/">ガチャ一覧</a></div><div class="unit-gacha-results" role="status"></div>';
  const history=panel.querySelector('input'),results=panel.querySelector('.unit-gacha-results');
  let started=false,sets,banners;
  function render(){
    if(!sets)return;
    const entries=unitGachas(sets,unit,history.checked).sort((a,b)=>b.id-a.id||a.kind.localeCompare(b.kind));
    results.innerHTML=entries.length?entries.map(set=>{
      const banner=gachaBanner(set,history.checked?null:banners(set));
      const label=esc(set.title+'（'+set.kind+set.id+'）');
      return '<a class="unit-gacha-link" href="'+esc(gachaUrl(set))+'" aria-label="'+label+'" title="'+label+'">'+
        (banner||label)+'</a>';
    }).join(''):'表示対象のガチャはありません。';
  }
  history.addEventListener('change',render);
  return {
    mount(host,visible){
      host.append(panel);
      if(!visible||started)return;
      started=true;
      results.textContent='排出ガチャを読み込んでいます。';
      loadGachaCatalog().then(data=>{
        if(data.buildId!==database.buildId)throw Error('キャラとガチャのDBの版が一致しません。');
        sets=data.sets;
        banners=gachaSeriesBanners(sets);
        render();
      }).catch(error=>{results.textContent=error.message;started=false;});
    },
  };
}
