import {maxEnemyRowPercent} from '../../shared/game/enemy-stats.js';
import {rawTraitsHtml} from '../../../effect-support.js';
import {pictureBookHtml} from '../../../picture-book.js';
import {readEnemySettings,writeEnemySettings,calculateEnemyStats,prepareEnemyStatistics,enemyCrystals} from '/native-enemy-statistics.js';
import {readPageParams,writePageParams,bindDetailNavigation} from "/native-state.js";
import {loadEnemyDatabase} from '../../shared/game/enemies.js';
import {defaultEnemySettings} from '../../shared/game/enemy-stats.js';
import {saveElementImage} from '../../shared/browser/capture.js';
import {bindStatHelp} from '../../shared/browser/stat-help.js';
import {deferActionPreview,deferDetailSource} from '../motion/deferred-action-preview.js';
import {createUnitGrowth} from '../units/growth.js';
import {matchesEnemyQuery} from './model.js';
import {enemySheetHtml,enemyConditionControls,enemyComparisonHtml,enemyRadarHtml,enemyStatHelp} from './view.js';
import {readGameSettings,initializeGameSettings} from '../../shared/browser/game-settings.js';
import {compactState} from '../../shared/game/share-state.js';
import {mountSheetSkeleton} from '../../shared/ui/data-sheet.js';

const element=id=>document.getElementById(id),params=readPageParams("enemy-detail");
let database,enemy,peer,currentSettings,settings=readEnemySettings(params,readGameSettings()),same=params.get('same')!=='false'&&settings.health===settings.attack;
let comparison={enabled:false,id:null,same:true,settings:readEnemySettings(new URLSearchParams(),readGameSettings())};
try {
  const value=JSON.parse(params.get('compare')||'null');
  if(value&&Number.isInteger(value.id)&&value.id>=0)comparison={enabled:value.enabled!==false,id:value.id,same:value.same!==false,settings:readEnemySettings(new URLSearchParams(value.settings||{}),readGameSettings())};
}catch{}

async function request(path,options) {
  const response=await fetch(path,options);
  const result=await response.json();
  if(!response.ok)throw Error(result.error||'敵の詳細を読み込めませんでした。');
  return result;
}

bindStatHelp(element('enemy-sheet-output'),enemyStatHelp);
const actionPreview=deferActionPreview(element('enemy-action-panel'),()=>{
  if(!currentSettings)return;
  const s=currentSettings,id=enemy.id;
  const payload={
    id,buildId:database.buildId,rates:[s.health,s.attack,s.nativeCrown].map(Math.trunc),
    crystals:enemyCrystals(s),
    procs:[s.strengthen,s.critical,s.savage].map(Boolean),
  };
  return {
    id,form:{index:0,name:enemy.name},abilities:enemy.abilities,key:JSON.stringify(payload),attackCycle:enemy.attackCycle,
    attack:action=>request('/api/enemy-detail-action',{
      method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...payload,action}),
    }),
  };
},{kind:'enemy'});
const growth=createUnitGrowth(()=>{
  if(!currentSettings)return;
  const s=currentSettings,{health,attack,seconds,...modifiers}=s;
  const healthRate=Math.trunc(health),attackRate=Math.trunc(attack),maximum=Math.max(200,healthRate,attackRate);
  const step=Math.max(5,Math.ceil(maximum/500)*5);
  const rates=[...new Set([0,healthRate,attackRate,maximum,...Array.from({length:Math.floor(maximum/step)},(_,i)=>(i+1)*step)])].sort((a,b)=>a-b);
  return {
    form:{code:String(enemy.id),name:enemy.name},level:healthRate===attackRate?healthRate:null,
    key:JSON.stringify([rates,modifiers]),
    async buildRows(){
      const entries=rates.map(rate=>({enemy,settings:{...s,health:rate,attack:rate}}));
      await prepareEnemyStatistics(entries);
      return entries.map(entry=>{
        const {hp,attack}=calculateEnemyStats(enemy,entry.settings);
        return {level:entry.settings.health,hp,attack};
      });
    },
  };
},{prefix:'enemy-growth',axis:'%',note:'体力・攻撃に同じ倍率を適用し、冠・クリスタル・発動条件を表と揃えます。'});

function saveState() {
  const query=writeEnemySettings(new URLSearchParams({id:String(enemy.id)}),settings);
  if(!same)query.set('same','false');
  if(comparison.enabled&&comparison.id!=null) {
    const peer=compactState({id:comparison.id,same:comparison.same},{same:true});
    if(!comparison.same)peer.settings=compactState(comparison.settings,defaultEnemySettings);
    query.set('compare',JSON.stringify(peer));
  }
  writePageParams("enemy-detail",query);
}
function renderPeerOptions() {
  const query=element('enemy-compare-query').value;
  const candidates=database.enemies.filter(item=>matchesEnemyQuery(item,query)||item.id===comparison.id);
  element('enemy-compare-id').replaceChildren(new Option('敵を選択',''),...candidates.map(item=>new Option(item.id+' '+item.name,item.id,false,item.id===comparison.id)));
}
function renderPeerControls() {
  peer=database.enemies.find(item=>item.id===comparison.id);
  element('enemy-peer-condition-controls').innerHTML=peer?enemyConditionControls(peer,comparison.settings,'enemy-peer-'):'';
  for(const key of ['health','attack'])element('enemy-compare-'+key).value=comparison.settings[key];
}
function readConditions(container,target) {
  for(const input of container.querySelectorAll('[data-enemy-condition]')) {
    const key=input.dataset.enemyCondition;
    target[key]=input.type==='checkbox'?input.checked:Math.max(Number(input.min),Math.min(Number(input.max),Number(input.value)||0));
  }
}
function renderResults() {
  const output=element('enemy-comparison-results');
  output.hidden=!comparison.enabled||!peer;
  if(output.hidden)return;
  const options={...(comparison.same?settings:comparison.settings),seconds:settings.seconds};
  const entries=[{enemy,settings,stats:calculateEnemyStats(enemy,settings)},{enemy:peer,settings:options,stats:calculateEnemyStats(peer,options)}];
  element('enemy-comparison-output').innerHTML=enemyComparisonHtml(database,entries,settings.seconds)+
    '<details><summary>レーダーチャート</summary>'+enemyRadarHtml(entries)+'</details>';
}
let revision=0,finishLoading;
function settleLoading(error){
  if(!finishLoading)return;
  finishLoading();finishLoading=null;
  const status=element('enemy-status');status.hidden=!error;
  if(error){status.textContent=error.message;element('enemy-retry').hidden=false;}
}
async function render() {
  const current=++revision;
  try{await prepareEnemyStatistics([{enemy,settings},...(comparison.enabled&&peer?[{enemy:peer,settings:comparison.same?settings:comparison.settings}]:[])]);}
  catch(error){
    if(current!==revision)return;
    if(finishLoading){
      settleLoading(error);
      element('enemy-sheet-output').innerHTML=rawTraitsHtml(database,[enemy]);
      element('enemy-content').hidden=false;
    }else element('enemy-sheet-output').textContent=error.message;
    return;
  }
  if(current!==revision)return;
  currentSettings={...settings};
  element('enemy-sheet-output').innerHTML=enemySheetHtml(database,enemy,calculateEnemyStats(enemy,currentSettings),currentSettings);
  if(finishLoading)deferDetailSource(element('enemy-source-panel'),element('enemy-source-text'),
    element('enemy-source-metadata'),'/api/source?kind=enemy&id='+enemy.id);
  settleLoading();element('enemy-content').hidden=false;
  document.querySelector('[data-capture="enemy-sheet-output"]').disabled=false;
  // 未使用の比較欄に敵全件の option を先に作らない。保存状態からの復元もここを通す。
  if(comparison.enabled&&!element('enemy-compare-id').options.length)renderPeerOptions();
  element('enemy-compare-controls').hidden=!comparison.enabled;element('enemy-compare-conditions').hidden=comparison.same;
  renderResults();saveState();actionPreview.update();growth.update();
}
function update(event) {
  const target=event?.target;
  same=element('enemy-same').checked;
  const bound=id=>Math.max(0,Math.min(maxEnemyRowPercent,Number(element(id).value)||0));
  settings.health=bound('enemy-health');settings.attack=bound('enemy-attack');
  if(same&&target?.id==='enemy-health') {settings.attack=settings.health;element('enemy-attack').value=settings.attack;}
  else if(same) {settings.health=settings.attack;element('enemy-health').value=settings.health;}
  settings.seconds=!element('enemy-time').checked;
  readConditions(element('enemy-condition-controls'),settings);
  comparison.enabled=element('enemy-compare-enabled').checked;comparison.same=element('enemy-compare-same').checked;
  for(const key of ['health','attack'])comparison.settings[key]=bound('enemy-compare-'+key);
  readConditions(element('enemy-peer-condition-controls'),comparison.settings);
  render();
}
function initialize() {
  const id=params.get('id')??'0';
  if(!/^\d+$/.test(id))throw Error('敵IDを確認してください。');
  enemy=database.enemies.find(item=>item.id===Number(id));
  if(!enemy)throw Error('ID '+id+'の敵は収録されていません。');
  if(comparison.id!=null&&!database.enemies.some(item=>item.id===comparison.id))comparison={...comparison,id:null,enabled:false};
  element('enemy-title').textContent=enemy.name+' 敵詳細';document.title=enemy.name+' | Kenkou Battle Cats Simulator';
  element('enemy-version').textContent='JP データv'+database.gameVersion;
  element('enemy-content').querySelector('.picture-book')?.remove();
  element('enemy-sheet-output').insertAdjacentHTML('afterend',pictureBookHtml(database,{enemy:true,includeSupported:false}));
  for(const key of ['health','attack'])element('enemy-'+key).value=settings[key];
  element('enemy-time').checked=!settings.seconds;element('enemy-same').checked=same;
  element('enemy-compare-enabled').checked=comparison.enabled;element('enemy-compare-same').checked=comparison.same;
  element('enemy-condition-controls').innerHTML=enemyConditionControls(enemy,settings,'enemy-current-');
  renderPeerControls();
  const section=element(location.hash.slice(1));
  if(section?.matches('#enemy-content details'))section.open=true;
  return render();
}
initializeGameSettings(element('enemy-version').parentElement,()=>settings,values=>{
  Object.assign(settings,readEnemySettings(new URLSearchParams(),{...settings,...values}));
  if(!enemy)return;
  element('enemy-time').checked=!settings.seconds;
  element('enemy-condition-controls').innerHTML=enemyConditionControls(enemy,settings,'enemy-current-');render();
});
let inputTimer;
const isCondition=target=>target.id==='enemy-time'||target.closest('#enemy-detail-settings,#enemy-multipliers,#enemy-compare-settings')&&target.id!=='enemy-compare-query';
element('enemy-detail-expanded').addEventListener('change',event=>{
  element('enemy-sheet-output').classList.toggle('is-expanded',event.target.checked);
});
element('workspace-body').addEventListener('input',event=>{
  if(!enemy||!isCondition(event.target))return;
  clearTimeout(inputTimer);inputTimer=setTimeout(()=>update(event),150);
});
element('workspace-body').addEventListener('change',event=>{
  if(!enemy||!isCondition(event.target))return;
  clearTimeout(inputTimer);
  if(event.target.id==='enemy-compare-id') {
    comparison.id=event.target.value===''?null:Number(event.target.value);renderPeerControls();
  }
  update(event);
});
element('enemy-compare-query').addEventListener('input',renderPeerOptions);
element('workspace-body').addEventListener('click',async event=>{
  const button=event.target.closest('[data-capture]');if(!button)return;
  button.disabled=true;const status=element('enemy-capture-status');status.textContent='画像を作成しています。';
  try{await saveElementImage(element(button.dataset.capture),'KBC-'+enemy.id+'-'+button.dataset.capture);status.textContent='画像を保存しました。';}catch(error){status.textContent=error.message;}finally{button.disabled=false;}
});
document.addEventListener('error',event=>{if(event.target.matches?.('[data-enemy-image]')){event.target.hidden=true;event.target.parentElement.title='画像未収録';}},true);
async function load(){
  element('enemy-retry').hidden=true;
  const status=element('enemy-status');status.textContent='敵データを読み込んでいます。';status.hidden=false;
  finishLoading=mountSheetSkeleton(element('enemy-content'),[
    ['攻撃特性','体力','攻撃頻度'],['','攻撃力','攻撃発生'],['','DPS','攻撃後'],['お金','KB','待機時間'],['回数制限','速度','射程'],
  ]);
  try{database=await loadEnemyDatabase();await initialize();}
  catch(error){settleLoading(error);}
}
element('enemy-retry').addEventListener('click',load);load();

bindDetailNavigation('enemy-detail','/pages/tunit-detail/',target=>writeEnemySettings(new URLSearchParams(),!comparison.same&&Number(target.searchParams.get('id'))===comparison.id?comparison.settings:settings));

window.addEventListener('kbcs:simulation-change',event=>{Object.assign(settings,event.detail);Object.assign(comparison.settings,event.detail);if(enemy){element('enemy-condition-controls').innerHTML=enemyConditionControls(enemy,settings,'enemy-current-');renderPeerControls();render();}});
