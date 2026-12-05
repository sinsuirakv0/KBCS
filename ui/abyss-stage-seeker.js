import {readPageParams,writePageParams} from './native-state.js';
import {loadStageVariant} from './src/shared/game/stages.js';
import {loadEnemyDatabase} from './src/shared/game/enemies.js';
import {enemyImageHtml} from './src/shared/game/enemy-view.js';
import {initializeStageMedia,stageMediaHtml} from './src/features/stages/native-media.js';

const page='abyss-stage-seeker', api='/api/abyss', seedMax=0xffffffff, quickFloorCount=15;
const el=id=>document.getElementById('abyss-'+id);
const number=new Intl.NumberFormat('ja-JP');
const displayNumber=value=>number.format(value);
const floorLabel=floor=>floor+'階';
const stageLabel=id=>'ID '+id;
const normalize=text=>text.normalize('NFKC').toLowerCase();
const button=(label,action)=>{
  const node=document.createElement('button');
  node.type='button';
  node.textContent=label;
  node.addEventListener('click',action);
  return node;
};

let config,catalog,enemyData,job,preview;
let templates=new Map(),floorMusic=new Map(),enemiesById=new Map();
let activeFloor,pending=false,poll,previewRequest=0;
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
    observations:entries.map(([floor,ids])=>({floor,ids:[...ids].sort((left,right)=>left-right)})),
  };
}

function restore(input){
  observations.clear();
  for(const {floor,ids} of input.observations??[]){
    const allowed=config.candidates[floor-1];
    const valid=Array.isArray(ids)&&allowed?ids.filter(id=>allowed.includes(id)):[];
    if(valid.length)observations.set(floor,new Set(valid));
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

function enemyName(id){return enemiesById.get(id)?.name||'敵ID '+id;}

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
    const ids=observations.get(floor);
    selection.textContent=!ids?'':ids.size===1?stageLabel(ids.values().next().value):ids.size+'件選択';
    trigger.classList.toggle('has-selection',!!ids);
  }
  if(activeFloor!==undefined){
    const selected=observations.get(activeFloor);
    el('selection').textContent=selected?'選択中 '+[...selected].map(stageLabel).join('・'):'';
    el('clear-floor').disabled=!selected;
  }
  const rows=capture().observations.filter(({floor})=>floor>quickFloorCount);
  el('observations').hidden=!rows.length;
  el('observations').replaceChildren(...rows.map(({floor,ids})=>button(
    floorLabel(floor)+' '+ids.map(stageLabel).join('・'),()=>chooseFloor(floor,true),
  )));
  const firstEight=config.candidates.slice(0,8).map((_,index)=>observations.get(index+1));
  const used=new Set(firstEight.flatMap(ids=>ids?[...ids]:[]));
  const inferred=!observations.has(9)&&used.size===8&&firstEight.every(ids=>ids?.size===1)?
    config.candidates[8].find(id=>!used.has(id)):undefined;
  el('inferred').hidden=inferred===undefined;
  el('inferred').textContent=inferred===undefined?'':'1〜8階で使われなかった '+stageLabel(inferred)+' を9階に補完します。';
}

function enemyIcons(ids){
  const icons=document.createElement('span');
  icons.className='abyss-enemy-icons';
  for(const id of ids){
    const enemy=enemiesById.get(id);
    const icon=document.createElement('span');
    icon.setAttribute('role','img');
    icon.setAttribute('aria-label',enemyName(id));
    if(enemy?.icon){
      icon.innerHTML=enemyImageHtml(enemyData,enemy,32);
      icon.querySelector('img').addEventListener('error',()=>{icon.textContent='#'+id;},{once:true});
    }else icon.textContent='#'+id;
    icons.append(icon);
  }
  return icons;
}

function renderCandidates(){
  if(activeFloor===undefined)return;
  const floor=activeFloor;
  const terms=normalize(el('query').value).trim().split(/\s+/).filter(Boolean);
  const floorTracks=musicLabels(floor);
  const nodes=[];
  for(const id of config.candidates[floor-1]){
    const template=templates.get(id), details=stageLabels(template);
    const enemies=[...new Set((template?.enemies??[]).map(enemy=>enemy.id))];
    const termsForStage=[stageLabel(id),...details,...enemies.map(enemyName),...floorTracks].map(normalize);
    if(!terms.every(term=>termsForStage.some(value=>value.includes(term))))continue;
    const row=document.createElement('div');
    row.className='abyss-candidate';
    const label=document.createElement('label'),check=document.createElement('input');
    check.type='checkbox';
    check.setAttribute('aria-label',stageLabel(id));
    check.checked=observations.get(floor)?.has(id)??false;
    check.addEventListener('change',()=>{
      const selected=observations.get(floor)??new Set();
      if(check.checked)selected.add(id);else selected.delete(id);
      if(selected.size)observations.set(floor,selected);else observations.delete(floor);
      renderSelection();
      edited();
    });
    const identity=document.createElement('span');
    identity.className='abyss-stage-id';
    identity.textContent=stageLabel(id);
    label.append(check,identity,enemyIcons(enemies));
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
    const path='Data/stageL000_'+String(id).padStart(2,'0')+'.csv';
    const stage=await loadStageVariant('L000',floor-1,path);
    if(version!==previewRequest)return;
    preview={...stage,name:stageLabel(id)};
    comparison.innerHTML=stageMediaHtml(catalog,preview,enemyData??{enemies:[]});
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

function renderResult(){
  const running=job?.phase==='running', same=matchesCurrent(job);
  el('input').disabled=pending||running;
  el('submit').textContent=job?.phase==='paused'&&same?'探索を再開':'探索開始';
  el('stop').hidden=!running;
  el('stop').disabled=pending||!!job?.stopping;
  const applicable=job&&(same||running);
  const settled=applicable&&['paused','complete'].includes(job.phase);
  el('progress').hidden=!applicable;
  el('predictions').hidden=!settled||!job.predictions.length;
  el('seeds').hidden=!settled||!job.seeds.length;
  el('recommend').hidden=!settled||!job.recommendedFloor;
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
  if(!settled)return;
  el('recommend').textContent='次に観測するなら '+floorLabel(job.recommendedFloor);
  const list=job.seeds.map(seed=>'0x'+seed.toString(16).padStart(8,'0')).join('、');
  el('seed-list').textContent=list+(job.matches>job.seeds.length?' ほか'+displayNumber(job.matches-job.seeds.length)+'件':'');
  const rows=job.predictions.map((choices,index)=>{
    const row=document.createElement('tr'),floor=index+1;
    row.insertCell().textContent=floorLabel(floor);
    const candidates=row.insertCell();
    for(const [id,count] of choices){
      candidates.append(button(stageLabel(id)+'（'+displayNumber(count)+'）',()=>{
        chooseFloor(floor);
        if(templates.has(id))inspect(floor,id,templates.get(id));else el('picker').focus();
      }));
    }
    row.insertCell().textContent=job.full?(choices.length===1?'確定':'複数'):'暫定';
    return row;
  });
  el('results').replaceChildren(...rows);
}

function update(value){
  job=value;
  renderResult();
  clearTimeout(poll);
  if(job?.phase==='running')poll=setTimeout(refresh,700);
}

async function refresh(){
  try{update(await request('/search'));}
  catch(error){showError(error.message);poll=setTimeout(refresh,2000);}
}

async function operate(method){
  if(pending)return;
  pending=true;
  showError();
  clearTimeout(poll);
  renderResult();
  try{
    const body=method==='POST'?JSON.stringify(capture()):undefined;
    update(await request('/search',{method,headers:{'Content-Type':'application/json'},body}));
  }catch(error){
    showError(error.message);
    if(job?.phase==='running')poll=setTimeout(refresh,700);
  }finally{
    pending=false;
    renderResult();
  }
}

try{
  const [configuration,previous]=await Promise.all([request(),request('/search')]);
  config=configuration;
  el('version').textContent='地底迷宮グランドアビス / 日本版 v'+config.version+' の解析モデル';
  createFloorControls();
  const saved=readPageParams(page);
  let previousInput;
  try{previousInput=JSON.parse(saved.get('input'));}catch{}
  restore((previous?.phase==='running'?previous:previousInput??previous)??{});
  renderSelection();
  update(previous);

  el('form').addEventListener('submit',event=>{event.preventDefault();operate('POST');});
  el('stop').addEventListener('click',()=>operate('DELETE'));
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
  }).catch(()=>{});
  loadEnemyDatabase().then(value=>{
    enemyData=value;
    enemiesById=new Map(value.enemies.filter(Boolean).map(enemy=>[enemy.id,enemy]));
    renderCandidates();
  }).catch(()=>{});
}catch(error){
  el('version').textContent='抽選ルールを読み込めませんでした。';
  showError(error.message);
}
