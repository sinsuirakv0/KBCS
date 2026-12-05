import {readPageParams,writePageParams} from './native-state.js';
import {loadStageVariant} from './src/shared/game/stages.js';
import {enemyImageHtml} from './src/shared/game/enemy-view.js';
import {stageDetailUrl} from './src/features/stages/model.js';
import {initializeStageMedia,stageMediaHtml} from './src/features/stages/native-media.js';

const page='abyss-stage-seeker', api='/api/abyss', seedMax=0xffffffff, quickFloorCount=15;
const el=id=>document.getElementById('abyss-'+id);
const number=new Intl.NumberFormat('ja-JP');
const displayNumber=value=>number.format(value);
const floorLabel=floor=>floor+'階';
const stageLabel=id=>'ID '+id;
const abyssMap='L000',tableHash='#abyss-stage-table',searchHash='#abyss-seeker';
const stageSource=id=>'Data/stageL000_'+String(id).padStart(2,'0')+'.csv';
const seedHash=seed=>tableHash+'?seed='+seed;
const seedValue=value=>/^\d{1,10}$/.test(value)&&Number(value)<=seedMax?String(Number(value)):null;
const normalize=text=>text.normalize('NFKC').toLowerCase();
const button=(label,action)=>{
  const node=document.createElement('button');
  node.type='button';
  node.textContent=label;
  node.addEventListener('click',action);
  return node;
};
const link=(label,href)=>{
  const node=document.createElement('a');
  node.textContent=label;
  node.href=href;
  return node;
};

let config,catalog,job,preview;
let templates=new Map(),floorMusic=new Map();
let activeFloor,pending=false,poll,previewRequest=0,searchRequest=0,seedPage=0;
let visibleSeeds='',activeRoute,routeRequest=0;
const observations=new Map(),floorControls=new Map();
const media=initializeStageMedia(el('media'),()=>preview);

async function request(path='',options){
  const response=await fetch(api+path,{cache:'no-store',...options});
  const value=await response.json();
  if(!response.ok)throw Error(value.error||'探索の状態を取得できませんでした。');
  return value;
}

function showError(message=''){
  el('error').textContent=message;
  el('error').hidden=!message;
}

function capture(){
  const entries=[...observations].sort(([left],[right])=>left-right);
  return {
    start:el('start').valueAsNumber,end:el('end').valueAsNumber+1,
    observations:entries.map(([floor,id])=>({floor,ids:[id]})),
  };
}

function restore(input){
  observations.clear();
  for(const {floor,ids} of input.observations??[]){
    const allowed=config.candidates[floor-1];
    if(Array.isArray(ids)&&ids.length===1&&allowed?.includes(ids[0]))observations.set(floor,ids[0]);
  }
  el('start').value=input.start??0;
  el('end').value=(input.end??seedMax+1)-1;
}

function save(){
  writePageParams(page,new URLSearchParams({input:JSON.stringify(capture())}));
}

function closePicker(restoreFocus=false){
  if(activeFloor===undefined)return;
  const control=floorControls.get(activeFloor)?.trigger;
  control?.setAttribute('aria-expanded','false');
  if(!control)el('floor').value='';
  activeFloor=undefined;
  el('picker').hidden=true;
  if(restoreFocus)(control??el('floor')).focus();
}

function chooseFloor(floor,focus=false){
  closePicker();
  const picker=el('picker'),control=floorControls.get(floor);
  if(control){
    control.trigger.setAttribute('aria-expanded','true');
    control.row.after(picker);
  }else{
    el('later-floors').open=true;
    el('later-floors').append(picker);
    el('floor').value=floor;
  }
  activeFloor=floor;
  el('query').value='';
  el('picker-title').textContent=floorLabel(floor)+'の候補';
  picker.hidden=false;
  renderCandidates();
  if(focus)picker.focus();
}

function createFloorControls(){
  const groups=el('quick-floors');
  // 開いた候補一覧は、その階がある行の下に表示する。
  const columns=5;
  for(let first=1;first<=quickFloorCount;first+=columns){
    const row=document.createElement('div');
    row.className='abyss-floor-row';
    for(let floor=first;floor<first+columns;floor++){
      const trigger=button(floorLabel(floor),event=>{
        if(activeFloor===floor)closePicker(true);else chooseFloor(floor,event.detail===0);
      });
      trigger.className='abyss-floor-trigger';
      trigger.setAttribute('aria-controls','abyss-picker');
      trigger.setAttribute('aria-expanded','false');
      const selection=document.createElement('span');
      selection.className='abyss-floor-selection';
      trigger.append(selection);
      floorControls.set(floor,{trigger,selection,row});
      row.append(trigger);
    }
    groups.append(row);
  }
  el('floor').append(...config.candidates.slice(quickFloorCount).map((_,index)=>{
    const floor=index+quickFloorCount+1;
    return new Option(floorLabel(floor),floor);
  }));
}

function enemyName(id){return catalog?.enemies?.[id]?.name||'敵ID '+id;}

function musicLabels(floor){
  return (floorMusic.get(floor)??[]).map(({id})=>{
    const name=catalog?.musicCatalog?.tracks?.[id]?.name;
    return 'BGM '+id+(name?' '+name:'');
  });
}

function stageLabels(template){
  if(!template)return [];
  const {background,castle,enemyCastle,castleHealth}=template;
  const castleName=enemyCastle!=null?'敵城ID '+enemyCastle:castle!=null?'敵城 '+castle:'敵城';
  return ['背景 '+background,castleName+'（耐久 '+displayNumber(castleHealth)+'）'];
}

function renderSelection(){
  for(const [floor,{trigger,selection}] of floorControls){
    const id=observations.get(floor);
    selection.textContent=id===undefined?'':stageLabel(id);
    trigger.classList.toggle('has-selection',id!==undefined);
  }
  if(activeFloor!==undefined){
    const selected=observations.get(activeFloor);
    el('selection').textContent=selected===undefined?'':'選択中 '+stageLabel(selected);
    el('clear-floor').disabled=selected===undefined;
  }
  const rows=capture().observations.filter(({floor})=>floor>quickFloorCount);
  el('observations').hidden=!rows.length;
  el('observations').replaceChildren(...rows.map(({floor,ids})=>button(
    floorLabel(floor)+' '+stageLabel(ids[0]),()=>chooseFloor(floor,true),
  )));
  const firstEight=config.candidates.slice(0,8).map((_,index)=>observations.get(index+1));
  const used=new Set(firstEight);
  const inferred=!observations.has(9)&&used.size===8&&!used.has(undefined)?
    config.candidates[8].find(id=>!used.has(id)):undefined;
  el('inferred').hidden=inferred===undefined;
  el('inferred').textContent=inferred===undefined?'':'1〜8階で使われなかった '+stageLabel(inferred)+' を9階に補完します。';
}

function templateEnemyIds(template){
  return new Set((template?.enemies??[]).map(enemy=>enemy.id));
}

function enemyIcons(ids){
  const icons=document.createElement('span');
  icons.className='abyss-enemy-icons';
  for(const id of ids){
    const enemy=catalog?.enemies?.[id];
    const icon=document.createElement('span');
    icon.setAttribute('role','img');
    icon.setAttribute('aria-label',enemyName(id));
    if(enemy?.icon){
      icon.innerHTML=enemyImageHtml(catalog,enemy,32);
      icon.querySelector('img').addEventListener('error',()=>{icon.textContent='#'+id;},{once:true});
    }else icon.textContent='#'+id;
    icons.append(icon);
  }
  return icons;
}

function routeStatus(message=''){
  el('route-status').textContent=message;
  el('route-status').hidden=!message;
}

function renderRoute(){
  if(!activeRoute)return;
  const rows=activeRoute.stages.map((id,index)=>{
    const row=document.createElement('tr');
    const floor=document.createElement('th');
    floor.scope='row';
    floor.textContent=(index+1)+'層';
    row.append(floor);
    const enemies=templateEnemyIds(templates.get(id));
    row.insertCell().append(enemies.size?enemyIcons(enemies):'—');
    const href=stageDetailUrl({map:abyssMap,index})+'&'+new URLSearchParams({pattern:stageSource(id)});
    const detail=link('ステージ詳細',href);
    detail.setAttribute('aria-label',(index+1)+'層のステージ詳細');
    row.insertCell().append(detail);
    return row;
  });
  el('route-rows').replaceChildren(...rows);
  el('route-wrap').hidden=false;
  routeStatus();
}

async function loadRoute(seed){
  el('route-seed').value=seed;
  if(String(activeRoute?.seed)===seed)return;
  const version=++routeRequest;
  activeRoute=undefined;
  el('route-wrap').hidden=true;
  routeStatus('ステージ一覧を読み込んでいます…');
  try{
    const value=await request('/route?'+new URLSearchParams({seed}));
    if(version!==routeRequest)return;
    activeRoute=value;
    renderRoute();
  }catch(error){
    if(version===routeRequest)routeStatus(error.message);
  }
}

function syncTabs(){
  const [fragment,params]=location.hash.split('?');
  const table=fragment===tableHash||fragment==='#abyss-table-heading';
  el('seeker').hidden=table;
  el('stage-table').hidden=!table;
  for(const [id,selected] of [['search-tab',!table],['table-tab',table]]){
    el(id).setAttribute('aria-selected',String(selected));
    el(id).tabIndex=selected?0:-1;
  }
  const linkedSeed=new URLSearchParams(params).get('seed');
  if(table&&linkedSeed!==null){
    const seed=seedValue(linkedSeed);
    if(seed===null)routeStatus('シードは0〜4294967295の10進数で入力してください。');
    else void loadRoute(seed);
  }
}

function renderCandidates(){
  if(activeFloor===undefined)return;
  const floor=activeFloor;
  const terms=normalize(el('query').value).trim().split(/\s+/).filter(Boolean);
  const floorTracks=musicLabels(floor);
  const nodes=[];
  for(const id of config.candidates[floor-1]){
    const template=templates.get(id), details=stageLabels(template);
    const enemies=templateEnemyIds(template);
    const termsForStage=[stageLabel(id),...details,...Array.from(enemies,enemyName),...floorTracks].map(normalize);
    if(!terms.every(term=>termsForStage.some(value=>value.includes(term))))continue;
    const row=document.createElement('div');
    row.className='abyss-candidate';
    const label=document.createElement('label'),choice=document.createElement('input');
    choice.type='radio';
    choice.name='abyss-floor-choice';
    choice.setAttribute('aria-label',stageLabel(id));
    choice.checked=observations.get(floor)===id;
    choice.addEventListener('change',()=>{
      if(!choice.checked)return;
      observations.set(floor,id);
      renderSelection();
      edited();
    });
    const identity=document.createElement('span');
    identity.className='abyss-stage-id';
    identity.textContent=stageLabel(id);
    label.append(choice,identity,enemyIcons(enemies));
    row.append(label);
    if(template){
      const summary=document.createElement('span');
      summary.className='db-meta abyss-stage-details';
      summary.textContent=details.join('・');
      label.append(summary);
      row.append(button('照合',()=>inspect(floor,id,template)));
    }
    nodes.push(row);
  }
  if(!nodes.length)nodes.push(document.createTextNode('条件に合う候補がありません。'));
  el('candidates').replaceChildren(...nodes);
  const base=catalog?(catalog.version===config.version?'':'ステージDB v'+catalog.version+' の資料を表示しています。'):'ステージ資料がなくても定義IDで入力できます。';
  el('catalog').textContent=[base,...floorTracks].filter(Boolean).join(' ');
  renderSelection();
}

async function inspect(floor,id,template){
  const version=++previewRequest;
  const root=el('media'),dialog=el('inspect');
  el('inspect-title').textContent=floorLabel(floor)+' / '+stageLabel(id);
  const details=document.createElement('p');
  details.textContent=stageLabels(template).join('・');
  const enemies=document.createElement('ul');
  for(const enemy of template.enemies){
    const row=document.createElement('li');
    row.textContent=enemyName(enemy.id)+'｜体力 '+enemy.health+'%・攻撃 '+enemy.attack+'%'+(enemy.boss?'・ボス':'')+'｜'+(enemy.count?'最大 '+enemy.count+'体':'出現数無制限');
    enemies.append(row);
  }
  const comparison=document.createElement('div');
  comparison.textContent='背景・BGMを読み込んでいます…';
  root.replaceChildren(details,enemies,comparison);
  dialog.showModal();
  try{
    const stage=await loadStageVariant(abyssMap,floor-1,stageSource(id));
    if(version!==previewRequest)return;
    preview={...stage,name:stageLabel(id)};
    comparison.innerHTML=stageMediaHtml(catalog,preview,catalog);
    media.refresh();
  }catch(error){
    if(version===previewRequest)comparison.textContent=error.message;
  }
}

function matchesCurrent(value){
  if(!value)return false;
  const {start,end,observations}=capture();
  return value.start===start&&value.end===end&&JSON.stringify(value.observations)===JSON.stringify(observations);
}

function edited(){
  showError();
  save();
  renderResult();
}

function renderSeeds(applicable){
  const show=applicable&&job.matches>0;
  el('seeds').hidden=!show;
  if(!show)return;
  const newest=job.latestSeed!=null&&!job.seeds.includes(job.latestSeed)?job.latestSeed:null;
  const key=JSON.stringify([job.seeds,newest]);
  if(key!==visibleSeeds){
    visibleSeeds=key;
    const seedLink=seed=>link(String(seed),seedHash(seed));
    el('seed-list').replaceChildren(...job.seeds.map(seedLink));
    el('latest-seed').hidden=newest===null;
    el('latest-seed').replaceChildren(...(newest===null?[]:['最新 ',seedLink(newest)]));
  }
  el('seed-pages').hidden=job.seedPages<=1;
  el('seed-page').textContent=(job.seedPage+1)+' / '+job.seedPages;
  el('seed-prev').disabled=pending||job.seedPage===0;
  el('seed-next').disabled=pending||job.seedPage+1>=job.seedPages;
}

function renderResult(){
  const running=job?.phase==='running', same=matchesCurrent(job);
  el('input').disabled=pending||running;
  el('submit').textContent=job?.phase==='paused'&&same?'探索を再開':'探索開始';
  el('stop').hidden=!running;
  el('stop').disabled=pending||!!job?.stopping;
  const applicable=job&&(same||running);
  el('progress').hidden=!applicable;
  el('recommend').hidden=!applicable||!job.recommendedFloor;
  if(applicable&&job.recommendedFloor)el('recommend').textContent='次に観測するなら '+floorLabel(job.recommendedFloor);
  renderSeeds(applicable);
  let status='未探索';
  if(job&&!applicable)status='観測または範囲が変更されました。現在の条件で探索してください。';
  if(applicable){
    if(running)status=job.stopping?'一時停止しています…':job.refining?'前回の候補を絞り込み中':'探索中';
    else if(job.phase==='failed')status='探索が中断されました。もう一度探索してください。';
    else if(job.phase==='paused')status='一時停止中・暫定結果';
    else if(!job.full)status='指定範囲の探索完了・暫定結果';
    else if(job.matches===0)status='全域探索完了・該当なし';
    else status=job.matches===1?'全域探索完了・シード一意':'全域探索完了・複数のシードが一致';
    el('meter').max=job.total||1;
    el('meter').value=job.total?job.checked:1;
    el('count').textContent=displayNumber(job.checked)+' / '+displayNumber(job.total)+(job.refining?' 件の候補を照合':' シードを検査')+'・一致 '+displayNumber(job.matches)+'件';
  }
  if(el('status').textContent!==status)el('status').textContent=status;
}

function update(value){
  job=value;
  seedPage=value?.seedPage??0;
  renderResult();
  clearTimeout(poll);
  if(job?.phase==='running')poll=setTimeout(refresh,700);
}

const searchPath=()=>'/search?seedPage='+seedPage;

async function refresh(){
  clearTimeout(poll);
  const version=++searchRequest;
  try{
    const value=await request(searchPath());
    if(version===searchRequest)update(value);
  }catch(error){
    if(version===searchRequest){showError(error.message);poll=setTimeout(refresh,2000);}
  }
}

async function operate(method){
  if(pending)return;
  pending=true;
  searchRequest++;
  showError();
  clearTimeout(poll);
  renderResult();
  try{
    const body=method==='POST'?JSON.stringify(capture()):undefined;
    if(method==='POST')seedPage=0;
    update(await request(searchPath(),{method,headers:{'Content-Type':'application/json'},body}));
  }catch(error){
    showError(error.message);
    if(job?.phase==='running')poll=setTimeout(refresh,700);
  }finally{
    pending=false;
    renderResult();
  }
}

el('search-tab').addEventListener('click',()=>{location.hash=searchHash;});
el('table-tab').addEventListener('click',()=>{
  location.hash=activeRoute?seedHash(activeRoute.seed):tableHash;
});
el('tabs').addEventListener('keydown',event=>{
  const {key,target}=event;
  if(!['ArrowLeft','ArrowRight','Home','End'].includes(key))return;
  event.preventDefault();
  const table=key==='End'||key!=='Home'&&target===el('search-tab');
  const tab=el(table?'table-tab':'search-tab');
  tab.click();
  tab.focus();
});
el('route-form').addEventListener('submit',event=>{
  event.preventDefault();
  const seed=seedValue(el('route-seed').value.trim());
  if(seed===null){routeStatus('シードは0〜4294967295の10進数で入力してください。');return;}
  if(location.hash===seedHash(seed))void loadRoute(seed);
  else location.hash=seedHash(seed);
});
window.addEventListener('hashchange',syncTabs);
syncTabs();

try{
  const [configuration,previous]=await Promise.all([request(),request('/search')]);
  config=configuration;
  createFloorControls();
  const saved=readPageParams(page);
  let previousInput;
  try{previousInput=JSON.parse(saved.get('input'));}catch{}
  restore((previous?.phase==='running'?previous:previousInput??previous)??{});
  renderSelection();
  update(previous);

  el('form').addEventListener('submit',event=>{event.preventDefault();operate('POST');});
  el('stop').addEventListener('click',()=>operate('DELETE'));
  el('seed-prev').addEventListener('click',()=>{seedPage=job.seedPage-1;void refresh();});
  el('seed-next').addEventListener('click',()=>{seedPage=job.seedPage+1;void refresh();});
  el('floor').addEventListener('change',event=>{
    const floor=Number(event.target.value);
    if(floor)chooseFloor(floor);else closePicker();
  });
  el('later-floors').addEventListener('toggle',()=>{
    if(!el('later-floors').open&&activeFloor>quickFloorCount)closePicker();
  });
  el('close-picker').addEventListener('click',()=>closePicker(true));
  el('picker').addEventListener('keydown',event=>{
    if(event.key==='Escape'){event.preventDefault();closePicker(true);}
  });
  el('query').addEventListener('input',renderCandidates);
  el('clear-floor').addEventListener('click',()=>{observations.delete(activeFloor);renderCandidates();edited();});
  el('start').addEventListener('input',edited);
  el('end').addEventListener('input',edited);
  el('recommend').addEventListener('click',()=>chooseFloor(job.recommendedFloor,true));
  el('inspect-close').addEventListener('click',()=>el('inspect').close());
  el('inspect').addEventListener('close',()=>{previewRequest++;preview=null;media.clear();el('media').replaceChildren();});

  request('/catalog').then(value=>{
    catalog=value;
    templates=new Map(value.templates.map(item=>[item.id,item]));
    floorMusic=new Map(value.floors.map(item=>[item.floor,item.musicTracks]));
    renderCandidates();
    renderRoute();
  }).catch(()=>{});
}catch(error){
  el('status').textContent='抽選ルールを読み込めませんでした。';
  showError(error.message);
}
