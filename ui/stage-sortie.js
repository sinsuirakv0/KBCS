import {readBattleSettings} from './battle-settings.js';
import {mountPlanSetup} from './battle-plan.js';
import {exStageSettings} from './battle-ex.js';
import {loadStageMapCatalog,loadStageVariant} from './src/shared/game/stages.js';
import {battleReplayCapabilities,mountReplaySetup} from './battle-replay.js';
import {replayEqual,verifyReplayIdentity} from './battle-replay-format.js';
import {loadEnemyDatabase} from './src/shared/game/enemies.js';
import {loadUnitDatabase} from './src/shared/game/units.js';
import {escapeHtml as esc,formatNumber} from './src/shared/game/database-view.js';
import {resolveStageRoute,applicableLimits} from './src/features/stages/model.js';
import {createBattleRecording} from './battle-recording.js';
import {createFormationView,fitFormationName,prepareFormationPanels} from './formation-view.js';
import {createFormationReorder} from './formation-reorder.js';
import {readSortiePreferences,sortieItemsHtml,toggleSortieItem,sortieLaunchHtml,sortieFixedMoney,sortieEnemyLinksHtml} from './sortie-view.js';
import {battleCheatNames,readBattleCheats,setBattleCheats} from './battle-cheats.js';
import {battleItemsAllowed,sortieItemSelection,readBattleJson,loadBattleArtwork,battleFormation,castleHealth,prepareBattleAssets,effectiveStageLimit,stageDeployment} from './battle-support.js';
import {enterPhoneFullscreen,phoneConnection} from './phone-connection.js';
import {loadStageSearchIndex} from './search-index.js';
import {checkStageSnapshot,loadStageRouteCatalog,needsStageIndex,stageDisplayDatabase} from './stage-detail-data.js';

const node=id=>document.getElementById('sortie-'+id),route=new URLSearchParams(location.search);
const largeStart=node('large-start');
const phone=route.get('phone')==='1',desktop=typeof window.ipc?.postMessage==='function';
const phonePolling=new AbortController();
let phoneLinked=false,phoneChecking=desktop&&!phone,phoneLoading=false,phoneMirror,phoneTimer,phoneDisconnect;
function stopPhonePolling(){phonePolling.abort();clearTimeout(phoneTimer);phoneMirror?.stop();}
window.addEventListener('pagehide',stopPhonePolling,{once:true});
if(phone)node('enemies').inert=true;
let artwork,battleArtwork,paintFormation,formationIndex=1,deployment,deployVersion=0,battle;
let database,enemies,units,map,stages=[],stage,entry,health,choiceVersion=0,controller,loadedAssets,prepared;
let reorder,formationSaving=false,formationSelected=-1,choiceLoading=false;
const fixedMode=node('formation-fixed'),fixedControl=node('formation-fixed-group');
let fixedDocument=null;
const fixedAvailable=()=>database?.gameVersion==='16.1.0'&&(units?.region??enemies?.region)==='jp'&&
 /^G[0-9]{3}$/.test(map?.key)&&stage?.formation?.selected===crown-1&&
 /^Certification[0-9]{3}\.preset$/.test(stage.formation.presetFile);
const useFixed=()=>fixedMode.checked&&fixedAvailable();
const activeFormation=()=>useFixed()?fixedDocument:entry?battleFormation(units,entry.document):null;
async function requestFixedFormation(document,targetMap,targetStage,targetCrown,signal){
  const {formation}=await readBattleJson('/api/battle-fixed-formation',{
    method:'POST',headers:{'Content-Type':'application/json'},signal,
    body:JSON.stringify({buildId:database.buildId,map:targetMap.key,stage:targetStage.index,crown:targetCrown,document})
  });
  return formation;
}
function resolvedFormation(saved,signal){
  const document=battleFormation(units,saved);
  return useFixed()?requestFixedFormation(document,map,stage,crown,signal):document;
}
if(phone)window.addEventListener('kbcs:phone-leave',()=>{
 stopPhonePolling();controller?.abort();
 battle?.stop();
});
let saved={items:{},speed:2};try{saved=readSortiePreferences(localStorage,sessionStorage);}catch{}
largeStart.checked=saved.large===true;
const cheatOptions=node('cheats').querySelector('.battle-cheats');
setBattleCheats(cheatOptions,saved.cheats);
function showCheatCount(){
  const count=battleCheatNames(cheatOptions).length;
  node('cheats').querySelector('summary').textContent=count?'チート '+count+'件オン':'チート';
}
showCheatCount();
cheatOptions.addEventListener('change',()=>{saved.cheats=readBattleCheats(cheatOptions);showCheatCount();store();});
let crown=Math.max(1,Number(route.get('crown'))||1),items={...saved.items},speed=saved.speed;
let sidebar,sidebarRequest,sidebarDatabase;
const variantRequests=new Map();
node('enemies').addEventListener('error',event=>{
  const icon=event.target.closest?.('.enemy-icon');
  if(icon){icon.nextElementSibling.hidden=false;icon.remove();}
},true);
function status(message,error=false){
  node('message').textContent=message;node('message').classList.toggle('sortie-status-error',error);
  if(error&&useFixed()&&!fixedDocument)node('formation-preview').textContent='固定編成を読み込めません';
}
function store(){saved={...saved,formation:entry?.id??saved.formation,items,speed};try{for(const storage of [localStorage,sessionStorage])storage.setItem('kbcs:sortie',JSON.stringify(saved));}catch{}}
largeStart.onchange=()=>{saved.large=largeStart.checked;store();};
const moneyControls=document.createElement('label');moneyControls.className='sortie-fixed-money';moneyControls.hidden=true;
moneyControls.innerHTML='所持金<input type="number" min="0" max="10000000" step="1" aria-label="お小遣い制ステージの所持金">円<button type="button">ステージ初期値</button>';
node('items').before(moneyControls);
const moneyInput=moneyControls.querySelector('input');
moneyInput.addEventListener('change',()=>{try{const value=sortieFixedMoney(map,moneyInput.valueAsNumber);saved.fixedMoney={...saved.fixedMoney,[map.key]:value};moneyInput.setCustomValidity('');store();}catch(error){moneyInput.setCustomValidity(error.message);moneyInput.reportValidity();}});
moneyControls.querySelector('button').onclick=()=>{if(saved.fixedMoney)delete saved.fixedMoney[map.key];moneyInput.value=sortieFixedMoney(map);moneyInput.setCustomValidity('');store();};
function ready(){
  fixedMode.disabled=!!controller||!entry||choiceLoading||formationSaving||!!reorder?.active;
  if(phoneDisconnect)phoneDisconnect.disabled=phoneChecking||!!controller;
  node('launch').disabled=!!controller||phoneChecking||phoneLoading||!!phoneMirror||choiceLoading||formationSaving||!!reorder?.active||!entry||!health||!deployment||!stage||variantRequests.has(stage.index)||!!(stage.variants?.length&&!stage.patternSource)||!(stage.width>0)||stage.background==null;
}
function drawFormation(){
  if(!paintFormation)return;
  const preview=node('formation-preview'),edit=node('formation-edit');
  edit.hidden=!entry||useFixed();
  if(!entry){preview.innerHTML=phone?'PCで編成を作成してください':'<a href="/pages/formation/">編成を作成</a>';return;}
  const document=activeFormation();
  if(!document){preview.textContent='固定編成を確認中…';return;}
  edit.href='/pages/formation/?'+new URLSearchParams({id:entry.id,map:map.key,stage:stage.index,crown});
  const focus=preview.contains(preview.ownerDocument.activeElement)?preview.ownerDocument.activeElement.dataset:null;
  preview.innerHTML=paintFormation(document,{index:formationIndex,selected:formationSelected,deployment,preview:true,navigation:!useFixed(),...reorder?.view});
  fitFormationName(preview,artwork);reorder?.renderFloating();ready();
  if(focus?.action)preview.querySelector('[data-action="'+focus.action+'"]')?.focus({preventScroll:true});
  else if(focus?.slot)preview.querySelector('[data-slot="'+focus.slot+'"]')?.focus({preventScroll:true});
}
async function refreshFormationStats(version){
  const current=entry,target=stage,level=crown,fixed=useFixed();
  const document=await resolvedFormation(current.document),value=await castleHealth(units,document);
  // 自由編成の城HPは面・冠で変わらない。取得中に面を移っても、現在の面で制限だけ計算し直す。
  if(version!==choiceVersion||entry!==current||fixed!==useFixed()||(fixed&&(target!==stage||level!==crown)))return;
  fixedDocument=fixed?document:null;
  health=value;node('health-breakdown').innerHTML=[['施設',value.facility],['城開発',value.development],['お宝',value.beforeCombo-value.facility-value.development],['コンボ加算',value.maximum-value.beforeCombo]].map(([name,amount])=>'<tr><th scope="row">'+name+'</th><td class="data-align-right">'+formatNumber(amount)+'</td></tr>').join('');
  const castle=formatNumber(value.maximum),sniper=formatNumber(value.sniper);
  node('castle-health').textContent=castle;node('sniper-damage').textContent=sniper;
  node('sniper-castle-health').textContent=castle;node('sniper-formula').textContent='⌊'+castle+' ÷ 20⌋ = '+sniper;
  store();status('');await refreshDeployment();
}
async function saveFormationOrder(before){
  const current=entry,version=++choiceVersion;formationSaving=true;health=null;deployment=null;++deployVersion;
  node('formation-edit').inert=true;drawFormation();status('編成を保存中');
  try{
    const result=await readBattleJson('/api/formations',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:current.id,revision:current.revision,document:structuredClone(current.document)})});
    current.revision=result.entry.revision;
    try{localStorage.setItem('kbcs:formation-update',Date.now()+':'+current.id+':'+current.revision);}catch{}
    await refreshFormationStats(version);
  }catch(error){
    // 競合や応答切断時は保存済みの版を取り直し、未保存の並びで出撃しない。
    try{const latest=await readBattleJson('/api/formations?current='+current.id);entry=latest.entry;}catch{current.document.slots=before;}
    reorder.cancel();
    try{if(entry)await refreshFormationStats(version);}catch{}
    drawFormation();status(error.message,true);
  }finally{formationSaving=false;node('formation-edit').inert=false;ready();}
}
async function refreshDeployment(){
  if(!entry||!stage||!artwork||!health||!activeFormation())return;
  const version=++deployVersion;deployment=null;ready();
  try{
    const value=await stageDeployment(units,map,stage,crown,activeFormation());
    if(version!==deployVersion)return;deployment=value;drawFormation();
    const count=value.slots.filter(slot=>slot.reasons).length;
    node('restricted').textContent=count?count+'枠が出撃不可':'';
  }catch(error){if(version===deployVersion)status(error.message,true);}finally{if(version===deployVersion)ready();}
}
function readFormation(id,direction=0){
  const query=new URLSearchParams();
  if(Number.isSafeInteger(Number(id))&&Number(id)>0)query.set('current',id);
  if(direction)query.set('direction',direction);
  return readBattleJson('/api/formations?'+query);
}
async function chooseFormation(id,direction=0,loaded){
  if(formationSaving)return;reorder?.cancel();formationSelected=-1;
  const version=++choiceVersion;choiceLoading=true;clearFormationStats();status('編成を読み込み中');
  try{
    const result=loaded??await readFormation(id,direction);
    if(version!==choiceVersion)return;
    entry=result.entry;formationIndex=result.index;choiceLoading=false;ready();
    fixedControl.hidden=!fixedAvailable();
    if(fixedControl.hidden)fixedMode.checked=false;
    fixedDocument=null;drawFormation();
    if(entry)await refreshFormationStats(version);
    else status('使用する編成を作成してください');
  }catch(error){if(version===choiceVersion)status(error.message,true);}
  finally{if(version===choiceVersion){choiceLoading=false;ready();}}
}
function showSidebarMessage(message){node('details-message').textContent=message;}
function refreshStageDetails(){
  if(phone||!stage||!sidebarDatabase||!units||!node('initial').hidden)return;
  if(!sidebar){
    if(!sidebarRequest)sidebarRequest=import('./sortie-stage-detail.js').then(({mountSortieStageDetail})=>
      mountSortieStageDetail(node('details'),{onCrown:selectCrown,onPattern:selectPattern,onMessage:showSidebarMessage})
    ).then(details=>{sidebar=details;refreshStageDetails();})
      .catch(error=>{showSidebarMessage(error.message);node('details').setAttribute('aria-busy','false');})
      .finally(()=>{sidebarRequest=null;});
    return;
  }
  showSidebarMessage('');
  node('details').setAttribute('aria-busy','false');
  void sidebar.render({database:sidebarDatabase,map,stage,stages,crown,units,enemies})
    .catch(error=>showSidebarMessage(error.message));
}
function clearFormationStats(){
  fixedDocument=null;health=null;deployment=null;++deployVersion;ready();
  for(const id of ['castle-health','sniper-damage','sniper-castle-health','sniper-formula'])node(id).textContent='—';
  node('health-breakdown').replaceChildren();node('restricted').textContent='';
}
function refreshMode(){
  reorder?.cancel();clearFormationStats();
  if(entry){
    const version=++choiceVersion;
    void refreshFormationStats(version).catch(error=>{if(version===choiceVersion)status(error.message,true);});
  }
}
fixedMode.addEventListener('change',()=>{refreshMode();drawFormation();});
function renderStage(){
  const selectedFixed=fixedMode.checked;
  fixedControl.hidden=!fixedAvailable();
  if(fixedControl.hidden)fixedMode.checked=false;
  if(selectedFixed&&!choiceLoading)refreshMode();
  const fixed=sortieFixedMoney(map,saved.fixedMoney?.[map.key]);moneyControls.hidden=fixed===null;moneyInput.value=fixed??'';moneyInput.setCustomValidity('');
  node('title').textContent=stage.name;document.title=stage.name+' 出撃準備 | Kenkou Battle Cats Simulator';node('map').textContent=map.key+'-'+stage.index+' '+map.name;
  node('stages').innerHTML=stages.map(value=>'<button type="button" data-stage="'+value.index+'" aria-current="'+(value.index===stage.index)+'">'+(value.index+1)+'. '+esc(value.name)+'</button>').join('');
  node('crowns').innerHTML=map.stars.map((_,index)=>'<button type="button" data-crown="'+(index+1)+'" aria-label="'+(index+1)+'冠" title="'+(index+1)+'冠" aria-pressed="'+(crown===index+1)+'"><img src="/icons/stages/crown-'+(index<crown?'on':'off')+'.png" alt="" width="25" height="24"></button>').join('');
  const continueStatus=stage.width==null?'未収録':stage.noContinue?'不可':'可';
  node('crown-rate').textContent='倍率'+formatNumber(map.stars[crown-1])+'%';
  node('continue-status').textContent='コンテニュー'+continueStatus;
  node('pattern').innerHTML=stage.variants?.length?'<label>'+esc(stage.patternLabel||'出現パターン')+'<select data-pattern><option value="" disabled '+(!stage.patternSource?'selected':'')+'>選択してください</option>'+stage.variants.map(value=>'<option value="'+esc(value.source)+'" '+(value.source===stage.patternSource?'selected':'')+'>'+esc(value.name)+'</option>').join('')+'</select></label>':'';
  node('enemies').innerHTML=sortieEnemyLinksHtml(stage,map,crown,enemies);
  const limit=effectiveStageLimit(map,stage,crown),hasLimit=Object.keys(limit).length>0;
  node('limit-summary').textContent=hasLimit||map.rules.length||stage.formation?'出撃制限・特殊条件あり':'';
  refreshStageDetails();
  node('database-link').href='/pages/stage-detail/?'+new URLSearchParams({map:map.key,stage:stage.index,crown});
  const nextRoute=new URLSearchParams({map:map.key,stage:stage.index,crown});
  if(phone)nextRoute.set('phone','1');
  else if(route.get('text-preview')==='pixel8')nextRoute.set('text-preview','pixel8');
  history.replaceState(null,'','/pages/stage-sortie/?'+nextRoute);drawFormation();refreshDeployment();ready();
}
function report(label,current,total){node('loading-status').textContent=label+' '+current+' / '+total;node('progress').max=Math.max(1,total);node('progress').value=current;}
let recording;
function battleMode(active){
  if(active)sidebar?.clear();
  document.dispatchEvent(new CustomEvent('kbcs:battle-mode',{detail:active}));
  if(!active)refreshStageDetails();
}
// 編成の再取得に加え、スマホ接続確認・画面モジュールの読み込み中の操作も照合する。
function watchSelection(){
  const selected=entry,revision=entry.revision,selectedStage=stage,selectedCrown=crown,selectedDeployment=deployment,fixed=useFixed();
  const options=JSON.stringify(items),rate=speed,money=moneyInput.value,flags=readBattleCheats(cheatOptions),plan=planSetup.revision;
  return ()=>{
    if(selected!==entry||revision!==entry?.revision||selectedStage!==stage||selectedCrown!==crown||
       selectedDeployment!==deployment||fixed!==useFixed()||variantRequests.has(stage.index)||options!==JSON.stringify(items)||
       rate!==speed||money!==moneyInput.value||flags!==readBattleCheats(cheatOptions)||plan!==planSetup.revision)
      throw Error('出撃条件が変更されました。現在の設定を確認してください。');
  };
}
async function sortieSnapshot(signal,checkSelection=watchSelection()){
  const latest=await readBattleJson('/api/formations?current='+entry.id,{signal});
  checkSelection();
  if(latest.entry?.id!==entry.id||latest.entry.revision!==entry.revision){await chooseFormation(entry.id,0,latest);throw Error('編成が更新されました。設定を確認してから出撃してください');}
  const formation=await resolvedFormation(entry.document,signal),currentHealth=await castleHealth(units,formation);
  checkSelection();
  const seed=new Uint32Array(1);while(!seed[0])crypto.getRandomValues(seed);
  const snapshot={schemaVersion:1,version:database.gameVersion,buildId:database.buildId,stage:structuredClone(stage),map:structuredClone(map),crown,formationId:entry.id,formationRevision:entry.revision,formation,fixedMoney:sortieFixedMoney(map,saved.fixedMoney?.[map.key]),...sortieItemSelection(map,items,speed),cheats:readBattleCheats(cheatOptions),seed:seed[0],limits:applicableLimits(map,stage,crown),castle:currentHealth,deployment:structuredClone(deployment),frame:0};
  if(useFixed())snapshot.formationMode="fixed";
  snapshot.stage.musicTracks=(stage.musicTracks||[]).map(track=>({...track,loop:database.musicCatalog?.tracks?.[track.id]?.loop!==false}));
  return snapshot;
}
const planSetup=mountPlanSetup(document.getElementById('battle-plan-setup'),{
  isPhone:phone,cheatOptions,
  getSnapshot:async()=>{
    if(node('launch').disabled||!moneyInput.reportValidity())
      throw Error('出撃できるステージ・編成を選択してから確認してください。');
    return sortieSnapshot(phonePolling.signal);
  },
});
function phoneFailure(message){
 return readBattleJson('/api/phone/failure',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(message)}).catch(()=>{});
}
const canOpenReplay=()=>!!(units&&enemies&&battleArtwork&&!controller&&!battle&&!phoneMirror);
const replaySetup=mountReplaySetup(document.querySelector('#battle-replay-setup'),{
 canOpen:canOpenReplay,verify:resolveBattleReplay,start:({file,snapshot})=>depart(snapshot,{mode:'play',identity:file.identity,file}),
});
async function resolveBattleReplay(file,signal){
 const identity=await battleReplayCapabilities(signal);
 verifyReplayIdentity(file.identity,identity);
 const input=file.boot.snapshot,stageKey=input.stage;
 const detail=await loadStageMapCatalog(input.map.key);
 signal.throwIfAborted();
 checkStageSnapshot(detail,database);
 const targetMap=detail.maps.find(item=>item.key===input.map.key);
 let target=detail.stages.find(item=>item.index===stageKey.index);
 if(!targetMap||!target||input.crown>targetMap.stars.length)throw Error('記録時のステージ・冠がありません。');
 const pattern=stageKey.patternSource;
 if(pattern){
  if(!target.variants?.some(value=>value.source===pattern))throw Error('記録時の出現パターンがありません。');
  const variant=await loadStageVariant(targetMap.key,target.index,pattern);
  target={...target,...variant};
 }
 if((target.source??null)!==stageKey.source||(target.patternSource??null)!==pattern)
  throw Error('記録時のステージデータが一致しません。');
 const selected=sortieItemSelection(targetMap,input.items,input.speed);
 if(!replayEqual(selected.items,input.items)||selected.speed!==input.speed||
     sortieFixedMoney(targetMap,input.fixedMoney)!==input.fixedMoney)
  throw Error('記録時のアイテム・速度・所持金が使えません。');
 const formation=input.formationMode==='fixed'
  ?await requestFixedFormation(input.formation,targetMap,target,input.crown,signal)
  :battleFormation(units,input.formation);
 if(!replayEqual(formation,input.formation))throw Error('記録時の編成と現在のデータが一致しません。');
 const [castle,deployment]=await Promise.all([
  castleHealth(units,formation),stageDeployment(units,targetMap,target,input.crown,formation),
 ]);
 signal.throwIfAborted();
 const snapshot={...input,schemaVersion:1,map:targetMap,
  stage:{...target,musicTracks:(target.musicTracks||[]).map(track=>({...track,loop:detail.musicCatalog?.tracks?.[track.id]?.loop!==false}))},
  formation,castle,deployment,limits:applicableLimits(targetMap,target,input.crown),frame:0};
 return {snapshot,display:target.name,identity};
}
async function continueEx({target,previous},signal){
 const detail=await loadStageMapCatalog(target.map);
 signal.throwIfAborted();
 checkStageSnapshot(detail,database);
 const {map,stage,crown,items,speed}=exStageSettings(target,detail,previous);
 const formation=structuredClone(previous.formation);
 const [castle,deployment]=await Promise.all([
  castleHealth(units,formation),stageDeployment(units,map,stage,crown,formation),
 ]);
 signal.throwIfAborted();
 // 勝利後の城煙等も共有乱数を進める。抽選直後の値へ巻き戻さず、遷移時の値で次面を初期化。
 return {schemaVersion:1,version:previous.version,buildId:previous.buildId,map,stage,crown,
  formationId:previous.formationId,formationRevision:previous.formationRevision,formation,
  fixedMoney:sortieFixedMoney(map),...sortieItemSelection(map,items,speed),
  ...(Object.hasOwn(previous,'screenProfile')?{screenProfile:previous.screenProfile}:{}),
  cheats:previous.cheats,seed:target.seed,limits:applicableLimits(map,stage,crown),castle,deployment,frame:0};
}
function confirmBackgroundOmission(path,signal){
 const dialog=node('background-confirm');
 node('background-text').textContent=`${path} がありません。背景は表示されませんが、戦闘は続けられます。`;
 dialog.returnValue='cancel';
 return new Promise((resolve,reject)=>{
  const close=()=>{signal.removeEventListener('abort',abort);resolve(dialog.returnValue==='launch');};
  const abort=()=>{dialog.close('cancel');reject(signal.reason);};
  signal.throwIfAborted();
  dialog.addEventListener('close',close,{once:true});
  signal.addEventListener('abort',abort,{once:true});
  dialog.showModal();
 });
}
async function depart(assigned,replay,ex){
  if(controller||battle||phoneMirror||(!assigned&&!ex&&(node('launch').disabled||!moneyInput.reportValidity())))return;
  if(phone&&!assigned&&!ex)void enterPhoneFullscreen();
  const active=new AbortController();controller=active;ready();
  let entering=false;
  try{
    const checkSelection=assigned||ex?null:watchSelection();
    if(ex)status('EXステージを準備中…');
    if(!assigned&&replaySetup.recording)replay={mode:'record',identity:await battleReplayCapabilities(active.signal)};
    const paired=!ex&&!replay&&phoneLinked&&(await phoneConnection()).paired;
    checkSelection?.();
    if(phone&&assigned&&Object.hasOwn(assigned,'battleOrders'))throw Error('スマホ出撃ではプランを使えません。');
    // PC/スマホで必要な側だけを、編成の再照合と並行して読み込む。
    const [current,modules]=await Promise.all([
      ex?continueEx(ex,active.signal):assigned??sortieSnapshot(active.signal,checkSelection),
      Promise.all([import('./src/features/stages/native-media.js'),paired?import('./phone-battle.js'):import('./battle-screen.js')]),
    ]);
    active.signal.throwIfAborted();
    checkSelection?.();
    let snapshot=assigned||ex?current:planSetup.apply(current,{phone:phone||paired});
    const [{loadStageScene},battleModule]=modules;
    if(snapshot.buildId!==database.buildId)throw Error('DBが更新されました。出撃準備を開き直してください');
    status('ステージを準備中…');
    const scene=await loadStageScene(snapshot.stage,{frame:0,showEnemy:true,showPlayer:true,showEffects:true},active.signal);
    checkSelection?.();
    const missing=(scene.missing??[]).filter(path=>path!==scene.backgroundMissing);
    if(missing.length)throw Error('ステージ素材が未収録です：'+missing.join(', '));
    if(snapshot.omitBackgroundAsset!==undefined&&snapshot.omitBackgroundAsset!==scene.backgroundMissing)
      throw Error('背景なしの出撃条件が一致しません');
    if(scene.backgroundMissing&&!snapshot.omitBackgroundAsset){
      if(assigned)throw Error('背景なしの出撃を出撃準備から確認してください');
      if(!await confirmBackgroundOmission(scene.backgroundMissing,active.signal)){status('');return;}
      active.signal.throwIfAborted();checkSelection?.();
      snapshot={...snapshot,omitBackgroundAsset:scene.backgroundMissing};
    }
    if(paired){
      await battleModule.sendPhoneControl({type:'launch',snapshot:{...snapshot,screenProfile:readBattleSettings().fixedScreen}});phoneLoading=true;status('スマホで戦闘素材を準備しています…');return;
    }
    entering=true;node('initial').hidden=false;node('setup').hidden=true;battleMode(true);node('blackout').hidden=false;node('load-info').hidden=false;report('ステージを準備中',0,1);
    if(phone)window.top.document.documentElement.classList.add('phone-playing');
    const {prepareBattleScreen,startBattleScreen}=battleModule;
    loadedAssets=phone?{images:new Map()}:await prepareBattleAssets(snapshot.stage,snapshot.formation,scene,report,active.signal);
    const screen=await prepareBattleScreen(units,snapshot,loadedAssets,active.signal,report,enemies,battleArtwork,{phone,onFailure:phone?phoneFailure:undefined});active.signal.throwIfAborted();
    prepared=snapshot;
    const leave=target=>{
      returnToPreparation();
      // 再生終了・手動終了・辞退では別の試合を起動しない。入場経路をURLに残さない。
      if(target&&replay?.mode!=='play'&&!phonePolling.signal.aborted)
        void depart(undefined,undefined,{target,previous:snapshot});
    };
    battle=await startBattleScreen(node('initial'),node('canvas'),scene,snapshot,screen,leave,replay?.mode==='play'?undefined:recording,active.signal,phone||largeStart.checked,replay);active.signal.throwIfAborted();status('');
  }catch(error){
    if(entering)returnToPreparation();
    if(phone&&!phonePolling.signal.aborted)void phoneFailure(error.name==='AbortError'?'スマホで出撃を取り消しました':error.message);
    if(error.name!=='AbortError')status(error.message,true);
  }finally{if(controller===active){controller=null;node('blackout').hidden=true;node('load-info').hidden=true;ready();}}
}
node('launch').addEventListener('click',()=>depart());
node('cancel').addEventListener('click',()=>controller?.abort());
function returnToPreparation(){
 battle?.stop();battle=null;phoneMirror?.stop();phoneMirror=null;phoneLoading=false;
 if(phone)window.top.document.documentElement.classList.remove('phone-playing');
 document.body.classList.remove('phone-battle-monitor');prepared=null;loadedAssets=null;node('initial').hidden=true;node('setup').hidden=false;battleMode(false);ready();
}
node('stages').addEventListener('click',event=>{const target=event.target.closest('[data-stage]');if(target){stage=stages.find(value=>value.index===Number(target.dataset.stage));renderStage();}});
function selectCrown(value){crown=value;renderStage();}
async function selectPattern(target,source){
  const index=target.index,request=loadStageVariant(map.key,index,source);
  variantRequests.set(index,request);ready();
  try{
    const variant=await request;
    if(variantRequests.get(index)!==request)return;
    const value={...target,...variant};
    stages=stages.map(item=>item.index===index?value:item);
    if(stage.index===index){stage=value;renderStage();status('');}
  }catch(error){
    if(variantRequests.get(index)===request)throw error;
  }finally{
    if(variantRequests.get(index)===request){variantRequests.delete(index);ready();}
  }
}
node('crowns').addEventListener('click',event=>{const target=event.target.closest('[data-crown]');if(target)selectCrown(Number(target.dataset.crown));});
node('pattern').addEventListener('change',async event=>{
  const select=event.target,previous=stage;
  select.disabled=true;
  try{await selectPattern(previous,select.value);}
  catch(error){select.value=previous.patternSource??'';status(error.message,true);}
  finally{select.disabled=false;}
});
node('formation-preview').addEventListener('click',event=>{
 if(useFixed()||formationSaving||reorder?.active||reorder?.suppressClick)return;
 const target=event.target.closest('[data-action],[data-slot]');if(!target)return;
 const action=target.dataset.action;
 if(action==='previous'||action==='next'){
  if(entry)void chooseFormation(entry.id,action==='next'?1:-1);
 }else if(target.dataset.slot!=null){formationSelected=Number(target.dataset.slot);drawFormation();}
});
node('formation-preview').addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){const button=event.target.closest('[role=button]');if(button){event.preventDefault();button.dispatchEvent(new MouseEvent('click',{bubbles:true}));}}});
node('items').addEventListener('click',event=>{const button=event.target.closest('[data-item]'),key=button?.dataset.item;if(key&&battleItemsAllowed(map)){const focused=document.activeElement===button;speed=toggleSortieItem(items,speed,key);node('items').innerHTML=sortieItemsHtml(battleArtwork.atlas,items,speed,map);if(focused)node('items').querySelector('[data-item="'+key+'"]').focus({preventScroll:true});store();}});
async function load(){
  try{
    if(!phone&&!recording)recording=createBattleRecording();
    const stageRequest=Promise.all([loadStageRouteCatalog(route,loadStageSearchIndex),loadEnemyDatabase()]).then(([detail,enemyData])=>{
      checkStageSnapshot(detail,enemyData);
      database=detail;enemies=enemyData;
      const resolved=resolveStageRoute(detail,route);
      map=resolved.map;stages=detail.stages;stage=stages.find(value=>value.id===resolved.selected)||stages[0];crown=Math.min(map.stars.length,crown);
      renderStage();node('status').hidden=true;
      if(!phone)void (needsStageIndex(detail,map)?loadStageSearchIndex():Promise.resolve(null)).then(index=>{
        sidebarDatabase=stageDisplayDatabase(detail,index);refreshStageDetails();
      }).catch(error=>{showSidebarMessage(error.message);node('details').setAttribute('aria-busy','false');});
    });
    const formationData=Promise.all([loadUnitDatabase(),readBattleJson('/images/native-formation/manifest.json').then(prepareFormationPanels),loadBattleArtwork(),readFormation(saved.formation)]);
    const [display,resources]=await Promise.allSettled([stageRequest,formationData]);
    if(display.status==='rejected')throw display.reason;
    if(resources.status==='rejected')throw resources.reason;
    const [unitData,formationArtwork,itemsArtwork,formation]=resources.value;
    checkStageSnapshot(database,unitData);
    units=unitData;artwork=formationArtwork;battleArtwork=itemsArtwork;
    paintFormation=createFormationView(units,artwork);
    reorder=createFormationReorder(node('formation-preview'),{
      getDocument:()=>entry?.document,getDeployment:()=>deployment,paint:paintFormation,allowRemove:false,
      canStart:()=>!!(entry&&health&&deployment&&!controller&&!formationSaving&&!useFixed()),
      onSelect:slot=>{formationSelected=slot;},onDraw:drawFormation,onCommit:saveFormationOrder
    });
    node('items').innerHTML=sortieItemsHtml(battleArtwork.atlas,items,speed,map);node('launch').innerHTML=sortieLaunchHtml(battleArtwork.atlas);
    node('options').inert=false;refreshStageDetails();
    await chooseFormation(saved.formation,0,formation);
  }catch(error){if(stage)status(error.message,true);else node('status').textContent=error.message;}
  finally{node('content').setAttribute('aria-busy','false');}
}
let refreshTime=0,refreshVersion=0;
async function refreshSavedFormation(event){
  if(!paintFormation||controller||battle||phoneMirror||choiceLoading||formationSaving||reorder?.active)return;
  if(event?.type!=='storage'&&Date.now()-refreshTime<300)return;
  refreshTime=Date.now();
  const version=choiceVersion,request=++refreshVersion;
  try{
    const result=await readFormation(entry?.id??saved.formation);
    if(request!==refreshVersion||version!==choiceVersion||controller||battle||phoneMirror||formationSaving||reorder?.active)return;
    if(result.entry?.id!==entry?.id||result.entry?.revision!==entry?.revision||result.index!==formationIndex)
      await chooseFormation(result.entry?.id,0,result);
  }catch(error){if(request===refreshVersion&&version===choiceVersion)status(error.message,true);}
}
window.addEventListener('pageshow',event=>{if(event.persisted)refreshSavedFormation();});
window.addEventListener('focus',refreshSavedFormation);
window.addEventListener('kbcs:simulation-change',refreshStageDetails);
window.addEventListener('storage',event=>{
  if(event.key==='kbcs:database-display:stages'||event.key===null)refreshStageDetails();
});
window.addEventListener('storage',event=>{if(event.key==='kbcs:formation-update')refreshSavedFormation(event);});
async function listenToPc(){
 if(phonePolling.signal.aborted)return;
 let delay=0;
 try{
  const commands=await readBattleJson('/api/phone/commands',{signal:phonePolling.signal});
  for(const command of commands){
   if(command.type==='launch'){
    if(controller||battle)void phoneFailure('スマホで出撃準備中、または戦闘中です');
    else void depart(command.snapshot);
   }else document.dispatchEvent(new CustomEvent('kbcs:phone-control',{detail:command}));
  }
 }catch{delay=250;}
 if(!phonePolling.signal.aborted)phoneTimer=setTimeout(listenToPc,delay);
}
function phoneBattleEnded(disconnected=false){
 if(disconnected){phoneLinked=false;phoneDisconnect?.remove();}
 returnToPreparation();status('');void pollPhoneBattle();
}
async function pollPhoneBattle(){
 if(phonePolling.signal.aborted||phoneMirror||!phoneLinked)return;
 try{
  if(controller||battle||phoneChecking)return;
  const loading=phoneLoading;
  const value=await readBattleJson('/api/phone/battle',{signal:phonePolling.signal});
  if(phonePolling.signal.aborted||!phoneLinked||phoneChecking||controller||battle||phoneMirror||loading!==phoneLoading)return;
  if(value.id&&value.start&&units&&!battle&&!controller){
   const {startPhoneBattle}=await import('./phone-battle.js');
   if(phonePolling.signal.aborted||phoneMirror||battle||controller||!phoneLinked||phoneChecking||loading!==phoneLoading)return;
   document.body.classList.add('phone-battle-monitor');node('initial').hidden=false;node('setup').hidden=true;battleMode(true);
   phoneMirror=startPhoneBattle(value.id,value.start,units,enemies,phoneBattleEnded);return;
  }
  if(value.loading!==phoneLoading||value.error&&node('message').textContent!==value.error){
   phoneLoading=value.loading;status(value.error||(phoneLoading?'スマホで戦闘素材を準備しています…':''),!!value.error);ready();
  }
 }catch(error){if(!phonePolling.signal.aborted&&phoneLinked&&!phoneChecking&&!controller&&!battle)status(error.message,true);}
 finally{if(!phonePolling.signal.aborted&&phoneLinked&&!phoneMirror)phoneTimer=setTimeout(pollPhoneBattle,240);}
}
async function openSortie(){
 const validate=desktop&&!phone?phoneConnection().catch(()=>null):null;
 await load();
 if(phone&&map)void listenToPc();
 const connection=await validate;
 phoneChecking=false;ready();
 if(connection?.active){
  phoneLinked=true;
  phoneDisconnect=document.createElement('button');phoneDisconnect.textContent='スマホ接続を終了';phoneDisconnect.type='button';node('launch').after(phoneDisconnect);
  phoneDisconnect.onclick=async()=>{
   if(controller||phoneChecking||battle||phoneMirror)return;
   phoneChecking=true;ready();
   try{await phoneConnection('DELETE');phoneBattleEnded(true);}
   catch(error){status(error.message,true);}
   finally{phoneChecking=false;ready();}
  };
  void pollPhoneBattle();
 }
}
openSortie();
