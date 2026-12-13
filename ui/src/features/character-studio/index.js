import {mountStudioFiles} from '../../shared/ui/studio-files.js';
import {escapeHtml,formatNumber,formatTime} from '../../shared/game/database-view.js';
import {attackDetails} from '../units/sheet.js';
import {mountAssetStudio,validateAssetTexts} from '../asset-studio/index.js';
import {createCharacter,validateCharacter,analyzeCharacter,fields,hitFields,sideName} from './model.js';
import {createCharacterAnalysis} from './analysis.js';
import {mountCatalogSource} from './catalog-source.js';

const byId=id=>document.getElementById('character-'+id);
const form=byId('editor'),field=key=>form.elements.namedItem(key);
const tabs=[...document.querySelectorAll('.character-tabs [role=tab]')];
const rows=byId('hits'),hitIndex=byId('hit-index'),useLength=byId('use-length');
let side,analysis,lastValid,assetTexts,assetTimer;

function status(message,error=false){
  byId('status').dataset.error=String(error);
  byId('status').textContent=message;
}

function updateLength(){
  const end=assets.getMaxFrame();
  const hasMotion=assetTexts?.maanim?.trim()&&end!=null;
  byId('asset-length').textContent=hasMotion?'素材 '+(end+1)+'F':'';
  useLength.disabled=!hasMotion||end+1>fields.animationLength[2];
}

const assets=mountAssetStudio(byId('asset-editor'),{
  onStatus:status,
  canExport:type=>!catalog.metadata().catalogSource?.types.includes(type),
  onChange:(value,meta)=>{
    catalog.changed(meta);
    assetTexts=value;
    files.dirty();
    clearTimeout(assetTimer);
    // テキスト入力中は毎回モデル全体を解析せず、最後の変更をまとめて反映する。
    assetTimer=setTimeout(()=>{assetTimer=undefined;updateLength();refresh();},180);
  },
});
assets.setVisible(false);
const catalog=mountCatalogSource(document.querySelector('[data-catalog-source]'),{assets,onStatus:status});
const validate=value=>validateCharacter(value,validateAssetTexts);
const files=mountStudioFiles(byId('files'),{
  kind:'character',read,write:load,validate,onStatus:status,onNew:reset,
});

function showTab(tab){
  for(const button of tabs){
    const active=button===tab;
    button.setAttribute('aria-selected',String(active));
    button.tabIndex=active?0:-1;
    document.getElementById(button.getAttribute('aria-controls')).hidden=!active;
  }
  const editing=tab.id==='tab-assets';
  byId('layout').hidden=editing;
  assets.setVisible(editing);
  if(editing)updateLength();
  else if(assetTimer){
    clearTimeout(assetTimer);assetTimer=undefined;
    refresh();
  }
  analysis?.setVisible(tab.id==='tab-analysis');
}
tabs.forEach((tab,index)=>{
  tab.addEventListener('click',()=>showTab(tab));
  tab.addEventListener('keydown',event=>{
    const target={ArrowLeft:(index+tabs.length-1)%tabs.length,ArrowRight:(index+1)%tabs.length,
      Home:0,End:tabs.length-1}[event.key];
    if(target==null)return;
    event.preventDefault();
    tabs[target].focus();
    showTab(tabs[target]);
  });
});

function numberInput(name,value,[label,min,max],prefix=''){
  const input=document.createElement('input');
  input.type='number';input.name=name;input.min=min;input.max=max;input.step=1;input.required=true;
  input.setAttribute('aria-label',prefix+label);
  input.value=value;
  return input;
}

function selectHit(index){
  if(!rows.children[index])return;
  hitIndex.selectedIndex=index;
  Array.from(rows.children).forEach((row,i)=>row.hidden=i!==index);
}
// 右欄に選択中の段だけを出す。非表示の段も同じフォーム内に残して入力値を保つ。
hitIndex.addEventListener('input',event=>{
  event.stopPropagation();
  selectHit(hitIndex.selectedIndex);
});
function appendHit(hit){
  const i=rows.children.length,row=document.createElement('fieldset');
  const title='第'+(i+1)+'段';
  row.setAttribute('aria-label',title+'の攻撃設定');
  hitIndex.add(new Option(title,String(i)));
  for(const [key,spec] of Object.entries(hitFields)){
    const label=document.createElement('label');
    label.append(spec[0],numberInput('attacks.'+i+'.'+key,hit[key],spec,(i+1)+'段目の'));
    row.append(label);
  }
  rows.append(row);
  selectHit(i);
}

function reset(){
  clearTimeout(assetTimer);assetTimer=undefined;
  analysis?.dispose();analysis=undefined;
  side=lastValid=assetTexts=undefined;
  catalog.reset();
  assets.setVisible(false);assets.setValue(null);
  byId('kind').hidden=true;
  byId('start').hidden=false;
  byId('workbench').hidden=true;
  byId('validation').textContent='';
  byId('start').querySelector('button').focus();
}

function load(draft){
  reset();
  side=draft.side;
  byId('kind').textContent=sideName[side];
  byId('kind').hidden=false;
  byId('start').hidden=true;
  byId('workbench').hidden=false;
  for(const key of ['name','description'])field(key).value=draft[key];
  field('area').value=draft.area?'area':'single';
  byId('numbers').replaceChildren();
  byId('timing').replaceChildren();
  for(const [key,spec] of Object.entries(fields)){
    if(!Object.hasOwn(draft,key))continue;
    const label=document.createElement('label');
    label.append(spec[0],numberInput(key,draft[key],spec));
    byId(key==='intervalRaw'||key==='animationLength'?'timing':'numbers').append(label);
  }
  rows.replaceChildren();hitIndex.replaceChildren();
  draft.attacks.forEach(appendHit);
  selectHit(0);
  assetTexts=draft.assets;
  assets.setValue(assetTexts);
  catalog.reset(draft.catalogSource,assetTexts);
  byId('distance').value=draft.range;
  analysis=createCharacterAnalysis(byId('analysis'),assets,side==='enemy'?1:-1,selectHit);
  showTab(tabs[0]);
  refresh();
  if(matchMedia('(pointer:fine)').matches&&field('name').getClientRects().length){
    field('name').focus({preventScroll:true});
    field('name').select();
  }else tabs[0].focus({preventScroll:true});
}

function read(){
  if(!side)throw new Error('味方または敵を選んでください。');
  const value={
    side,name:field('name').value,description:field('description').value,
    area:field('area').value==='area',assets:assetTexts,...catalog.metadata(),
    attacks:Array.from(rows.children,(_,i)=>Object.fromEntries(Object.keys(hitFields)
      .map(key=>[key,field('attacks.'+i+'.'+key).valueAsNumber]))),
  };
  for(const key of Object.keys(fields)){
    if(field(key))value[key]=field(key).valueAsNumber;
  }
  return value;
}

function renderSummary(){
  if(!lastValid)return;
  const {draft,data}=lastValid;
  const time=frames=>formatTime(frames,byId('seconds').checked);
  byId('readout').textContent='攻撃力 '+formatNumber(data.total)+' ／ DPS '+formatNumber(data.dps)+' ／ '+time(data.cycle);
  const hits=attackDetails({
    foreswings:draft.attacks.map(hit=>hit.frame),
    hitRanges:draft.attacks.map(hit=>[hit.from,hit.to]),
  },{attacks:draft.attacks.map(hit=>hit.damage),attack:data.total},time,true);
  const table=entries=>'<table class="character-sheet"><tbody>'+entries.map(([label,value,key])=>
    '<tr><th scope="row">'+label+'</th><td'+(key?' class="character-important" data-stat="'+key+'"':'')+'>'+
    escapeHtml(value)+'</td></tr>').join('')+'</tbody></table>';
  const base=[
    ['体力',formatNumber(draft.hp),'hp'],['攻撃力',formatNumber(data.total),'total'],
    ['DPS',formatNumber(data.dps),'dps'],['KB',formatNumber(draft.knockbacks)],
    ['速度',formatNumber(draft.speed)],['感知射程',formatNumber(draft.range)],
    side==='ally'?['コスト',formatNumber(draft.cost)]:['お金',formatNumber(draft.drop)],
  ];
  const action=[
    ['攻撃対象',draft.area?'範囲':'単体'],['攻撃頻度',time(data.cycle),'cycle'],
    ['攻撃発生',time(draft.attacks[0].frame)],['攻撃後',time(data.backswing)],
    ['待機時間',time(data.wait)],['攻撃待機',time(Math.max(0,draft.intervalRaw*2-1))],
    side==='ally'?['再生産',time(draft.respawn)]:['モーション長',time(draft.animationLength)],
  ];
  byId('summary').innerHTML='<h3>'+escapeHtml(draft.name)+'</h3><div class="character-values">'+
    table(base)+table(action)+'</div><table class="character-sheet"><tbody><tr><th scope="col">攻撃の内訳</th></tr>'+
    '<tr><td class="character-long">'+hits+'</td></tr></tbody></table>'+
    (draft.description?'<p class="character-long">'+escapeHtml(draft.description)+'</p>':'');
}

function refresh(){
  if(!side)return;
  byId('add').disabled=rows.children.length>=3;
  byId('remove').disabled=rows.children.length<=1;
  for(const input of form.querySelectorAll('[aria-invalid]'))input.removeAttribute('aria-invalid');
  let draft;
  try{draft=validate(read());}
  catch(error){
    if(error.field){
      field(error.field)?.setAttribute('aria-invalid','true');
      if(error.field.startsWith('attacks.'))selectHit(Number(error.field.split('.')[1]));
    }
    byId('validation').textContent=error.message+(lastValid?' 直前の有効な設定を表示しています。':'');
    return;
  }
  byId('validation').textContent='';
  lastValid={draft,data:analyzeCharacter(draft)};
  renderSummary();
  analysis.update(draft,lastValid.data);
}

function change(){
  catalog.cancel();
  files.dirty();
  status('');
  refresh();
}

for(const button of byId('start').querySelectorAll('[data-side]')){
  button.addEventListener('click',()=>{
    load(createCharacter(button.dataset.side));
    status('');
  });
}
form.addEventListener('submit',event=>event.preventDefault());
form.addEventListener('input',change);
byId('seconds').addEventListener('change',renderSummary);
byId('add').addEventListener('click',()=>{
  refresh();
  if(byId('validation').textContent||rows.children.length>=3)return;
  const {attacks,animationLength}=lastValid.draft;
  const last=attacks.at(-1);
  if(last.frame+1>=animationLength){
    status('発生を追加するには、モーション長を伸ばすか最終段を早めてください。',true);return;
  }
  appendHit({...last,frame:Math.min(animationLength-1,last.frame+10)});
  change();
  field('attacks.'+attacks.length+'.frame').focus();
});
byId('remove').addEventListener('click',()=>{
  if(rows.children.length<=1)return;
  rows.lastElementChild.remove();hitIndex.remove(hitIndex.length-1);
  selectHit(Math.max(0,hitIndex.selectedIndex));
  change();
});
useLength.addEventListener('click',()=>{
  const end=assets.getMaxFrame();
  if(end==null||end+1>fields.animationLength[2])return;
  const last=field('attacks.'+(rows.children.length-1)+'.frame').valueAsNumber;
  if(!Number.isFinite(last)||last>end){
    status('最終段の発生が素材の長さに収まりません。先に発生を調整してください。',true);return;
  }
  field('animationLength').value=end+1;
  change();
  status('モーション長を'+(end+1)+'Fに変更しました。');
});
