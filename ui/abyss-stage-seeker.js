import {readPageParams,writePageParams} from './native-state.js';
import {loadStageVariant} from './src/shared/game/stages.js';
import {loadEnemyDatabase} from './src/shared/game/enemies.js';
import {initializeStageMedia,stageMediaHtml} from './src/features/stages/native-media.js';

const page='abyss-stage-seeker', api='/api/abyss', seedMax=0xffffffff;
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
let templates=new Map(),floorMusic=new Map(),enemyNames=new Map();
let pending=false,poll,previewRequest=0;
const observations=new Map();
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
  writePageParams(page,new URLSearchParams({floor:el('floor').value,input:JSON.stringify(capture())}));
}

function chooseFloor(floor,query=''){
  el('floor').value=floor;
  el('query').value=query;
  renderCandidates();
  save();
}

function enemyName(id){return enemyNames.get(id)||'敵ID '+id;}

function musicLabels(floor){
  return (floorMusic.get(floor)??[]).map(({id})=>{
    const name=catalog?.musicCatalog?.tracks?.[id]?.name;
    return 'BGM '+id+(name?' '+name:'');
  });
}

function stageLabels(template){
  if(!template)return [];
  const {background,castle,enemyCastle,castleHealth}=template;
  const castleName=enemyCastle!=null?enemyName(enemyCastle):castle!=null?'敵城 '+castle:'敵城';
  return ['背景 '+background,castleName+'（耐久 '+displayNumber(castleHealth)+'）'];
}

function renderSelection(){
  const floor=Number(el('floor').value);
  const selected=observations.get(floor);
  el('selection').textContent=floorLabel(floor)+(selected?'の選択 '+[...selected].map(stageLabel).join('・'):'は未観測');
  el('clear-floor').disabled=!selected;
  const rows=capture().observations;
  el('observations').replaceChildren(...rows.map(({floor,ids})=>button(
    floorLabel(floor)+' '+ids.map(stageLabel).join('・'),()=>{chooseFloor(floor);el('floor').focus();},
  )));
  const firstEight=config.candidates.slice(0,8).map((_,index)=>observations.get(index+1));
  const used=new Set(firstEight.flatMap(ids=>ids?[...ids]:[]));
  const inferred=!observations.has(9)&&used.size===8&&firstEight.every(ids=>ids?.size===1)?
    config.candidates[8].find(id=>!used.has(id)):undefined;
  el('inferred').hidden=inferred===undefined;
  el('inferred').textContent=inferred===undefined?'':'1〜8階で使われなかった '+stageLabel(inferred)+' を9階に補完します。';
}

function renderCandidates(){
  const floor=Number(el('floor').value);
  const terms=normalize(el('query').value).trim().split(/\s+/).filter(Boolean);
  const floorTracks=musicLabels(floor);
  const nodes=[];
  for(const id of config.candidates[floor-1]){
    const template=templates.get(id), details=stageLabels(template);
    const enemies=[...new Set((template?.enemies??[]).map(enemy=>enemyName(enemy.id)))];
    const termsForStage=[stageLabel(id),...details,...enemies,...floorTracks].map(normalize);
    if(!terms.every(term=>termsForStage.some(value=>value.includes(term))))continue;
    const row=document.createElement('div');
    row.className='abyss-candidate';
    const label=document.createElement('label'),check=document.createElement('input');
    check.type='checkbox';
    check.checked=observations.get(floor)?.has(id)??false;
    check.addEventListener('change',()=>{
      const selected=observations.get(floor)??new Set();
      if(check.checked)selected.add(id);else selected.delete(id);
      if(selected.size)observations.set(floor,selected);else observations.delete(floor);
      renderSelection();
      edited();
    });
    label.append(check,stageLabel(id));
    row.append(label);
    if(template){
      const summary=document.createElement('span');
      summary.textContent=[...details,...enemies].join('・');
      row.append(summary,button('照合',()=>inspect(floor,id,template)));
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
        if(templates.has(id))inspect(floor,id,templates.get(id));else el('floor').focus();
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
  el('floor').replaceChildren(...config.candidates.map((_,index)=>new Option(floorLabel(index+1),index+1)));
  const saved=readPageParams(page);
  let previousInput;
  try{previousInput=JSON.parse(saved.get('input'));}catch{}
  restore((previous?.phase==='running'?previous:previousInput??previous)??{});
  const floor=Number(saved.get('floor'));
  chooseFloor(config.candidates[floor-1]?floor:1);
  update(previous);

  el('form').addEventListener('submit',event=>{event.preventDefault();operate('POST');});
  el('stop').addEventListener('click',()=>operate('DELETE'));
  el('floor').addEventListener('change',event=>chooseFloor(Number(event.target.value)));
  el('query').addEventListener('input',renderCandidates);
  el('clear-floor').addEventListener('click',()=>{observations.delete(Number(el('floor').value));renderCandidates();edited();});
  el('start').addEventListener('input',edited);
  el('end').addEventListener('input',edited);
  el('recommend').addEventListener('click',()=>{chooseFloor(job.recommendedFloor);el('floor').focus();});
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
    enemyNames=new Map(value.enemies.filter(Boolean).map(enemy=>[enemy.id,enemy.name]));
    renderCandidates();
  }).catch(()=>{});
}catch(error){
  el('version').textContent='抽選ルールを読み込めませんでした。';
  showError(error.message);
}
