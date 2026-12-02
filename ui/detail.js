import {isUnsupported,partialCalculation,talentMaximum,unsupportedTalentHtml} from './effect-support.js';
import {unitSheetHtml,unitInformationRow as information} from './src/features/units/sheet.js';
import {loadUnitDatabase} from './src/shared/game/units.js';
import {readUnitSettings,unitDetailUrl} from './src/shared/game/unit-stats.js';
import {createUnitDetailCalculation} from './unit-detail-calculation.js';
import {readSimulationProfile} from './simulation-store.js';
import {chooseEquipment,equipmentKind,equipmentKinds,equipmentRows,setEquipment} from './formation-equipment.js';
import {createDamageCalculator} from './damage-calculator.js';
import {createUnitGrowth} from './src/features/units/growth.js';
import {comparisonHtml} from './src/features/units/view.js';
import {createComboBuilder} from './src/features/units/combo-builder.js';
import {isStatCombo} from './src/features/units/combo-model.js';
import {saveElementImage} from './src/shared/browser/capture.js';
import {readGameSettings} from './src/shared/browser/game-settings.js';
import {readPageParams,writePageParams,bindDetailNavigation} from './native-state.js';
import {escapeHtml,formatNumber,formatTime,propertyIconHtml,handleUnitImages,imageHtml} from './src/features/units/view.js';

const element=id=>document.getElementById(id),params=readPageParams('unit-detail');
const settings=readUnitSettings(params,readGameSettings());
let database,unit,calculator,prepared;
let renderVersion=0;
let damageCalculator;

let talentLevels={};
let growthPanel,growthForm,comboBuilder,equipment,orbKinds;
const restore=key=>{try{const value=JSON.parse(params.get(key)||'{}');return value&&typeof value==='object'?value:{};}catch{return {};}};
const restored={...restore('calc'),...restore('display')};
const orbs={orbs:[]};

function progressionHtml(value){
  const lines=[],description=value.description.trim();
  if(/^[？?]+$/.test(description))lines.push('<li>図鑑では非表示</li>');
  else if(description&&!/^Lv\d+で進化$/.test(description)&&!/^合計Lv\d+到達後\n必要数のXP、(?:マタタビ|獣石)を使用で進化$/.test(description))lines.push('<li class="unit-description">'+escapeHtml(description)+'</li>');
  const materials=[...(value.level>0?['合計Lv'+value.level]:[]),...(value.xp>0?['XP '+formatNumber(value.xp)]:[]),...(value.materials||[]).map(item=>'<span class="unit-material" title="'+escapeHtml(item.name)+'">'+(item.icon?'<img src="'+escapeHtml(database.imageBase+item.icon)+'" alt="'+escapeHtml(item.name)+'" loading="lazy">':escapeHtml(item.name))+'×'+item.count+'</span>')];
  if(materials.length)lines.push('<li>'+materials.join(' / ')+'</li>');
  if(value.stages.length)lines.push('<li>'+(value.stages.length>1?'対象ステージ（いずれか）：':'対象ステージ：')+'<ul>'+value.stages.map(stage=>{
    const label=escapeHtml((stage.series?stage.series+' / ':'')+stage.mapName+'「'+stage.stageName+'」の報酬');
    return '<li>'+(stage.map>=0&&stage.map<1000?'<a href="/pages/stage-detail/?map=N'+String(stage.map).padStart(3,'0')+'&stage='+stage.stage+'">'+label+'</a>':label)+'</li>';
  }).join('')+'</ul></li>');
  return lines.length?'<ul class="unit-progression">'+lines.join('')+'</ul>':'条件の記載なし';
}

function sheet(form){
  const profile=prepared.calculate(form);
  const evolution=unit.evolution.find(value=>value.form===form.index);
  return unitSheetHtml(database,unit,profile,settings,
    (profile.effective===form.index?'':information('戦闘時の形態','合計Lv'+profile.stats.level+'では第'+(profile.effective+1)+'形態で出撃'))+
    information('説明','<span class="unit-description">'+escapeHtml(form.description)+'</span>',true)+
    (form.index===0?information('入手条件',progressionHtml(unit.acquisition),true):'')+
    (evolution?information('進化条件',progressionHtml(evolution),true):'')+
    information('表示','<a href="/pages/unit-motion/?id='+unit.id+'&form='+form.code+'">モーション</a> <button type="button" data-capture="unit-sheet-'+form.code+'">画像保存</button>')+
    (form.index===unit.forms.at(-1).index&&unit.talents.length?information('本能','<div id="unit-talent-host"></div>'):'') );
}

function talentFields(){
  element('unit-calc-talents').innerHTML=unit.talents.map(talent=>{
    if(isUnsupported(talent))return unsupportedTalentHtml(talent);
    const icon=database.propertyAtlas.icons[talent.effect.key]?propertyIconHtml(database,talent.effect.key,talent.name,18,false):'';
    return '<div class="unit-talent-entry"><div class="unit-talent-heading"><label>'+icon+'<strong>'+(talent.limit?'超本能：':'')+escapeHtml(talent.name)+'</strong><select data-talent="'+talent.index+'" aria-label="'+escapeHtml((talent.limit?'超本能：':'')+talent.name)+'のレベル">'+Array.from({length:talentMaximum(talent)+1},(_,level)=>'<option value="'+level+'"'+(level===talentLevels[talent.index]?' selected':'')+'>'+(Number.isInteger(talent.comboUnlock)?(level?'解放':'未解放'):(level?'Lv'+level:'なし'))+'</option>').join('')+'</select></label><span class="db-meta" data-talent-status="'+talent.index+'"></span></div><small data-talent-detail>'+escapeHtml(talent.description)+'</small>'+(Number.isInteger(talent.comboUnlock)?'':'<small data-np-cost>NP ('+talent.costs.join(',')+') / 最大 '+talent.costs.reduce((total,value)=>total+value,0)+' / 設定 <span data-talent-np="'+talent.index+'">0</span></small>')+'</div>';
  }).join('');
}

function updateTalents(){
  const enabled=element('detail-apply-talents').checked;
  const profile=prepared.forms.at(-1);
  let selectedNp=0,appliedNp=0;
  for(const talent of unit.talents){
    if(isUnsupported(talent))continue;
    const level=talentLevels[talent.index],applied=profile.applied.includes(talent.index);
    const cost=talent.costs.slice(0,level).reduce((total,value)=>total+value,0);
    selectedNp+=cost;if(applied)appliedNp+=cost;
    element('unit-calc-talents').querySelector('[data-talent-status="'+talent.index+'"]').textContent=applied?'反映中':enabled&&Number.isInteger(talent.comboUnlock)&&level&&profile.stats.level>=60?'解放済み':!enabled?'反映OFF':!level?'なし':talent.limit&&profile.stats.level<60?'Lv60以上':'第3形態以上';
    const np=element('unit-calc-talents').querySelector('[data-talent-np="'+talent.index+'"]');
    if(np)np.textContent=cost;
    const select=element('unit-calc-talents').querySelector('[data-talent="'+talent.index+'"]');
    select.disabled=!enabled;
    select.title=talent.description;
  }
  element('unit-talent-total').textContent='設定Lvの合計NP：'+selectedNp+'（表に適用中：'+appliedNp+'）';
}

function renderEquipment(){
  if(!equipment||!prepared)return;
  const selection=prepared.calculate(growthForm).equipment;
  orbKinds=equipmentKinds(equipment,selection.allowed);
  element('unit-detail-orbs').innerHTML=equipmentRows(orbs,equipment,selection,orbKinds);
}

async function loadEquipment(){
  const response=await fetch('/api/formation-equipment');
  const data=await response.json();
  if(!response.ok)throw Error(data.error||'本能玉を取得できませんでした。');
  equipment=new Map(data.items.map(item=>[item.id,item]));
  renderEquipment();
}

async function render(){
  const version=++renderVersion;
  settings.level=Math.max(1,Math.min(200,unit.maxLevel+unit.plusLevel||1,Math.trunc(Number(element('detail-level').value)||1)));
  element('detail-level').value=settings.level;
  element('detail-level').dispatchEvent(new Event('kbcs:level-sync'));
  settings.seconds=element('detail-time').value==='seconds';
  try {
    const production=element('detail-production');
    if(!production.checkValidity()||!production.value)throw Error('生産回数を確認してください。');
    const response=await calculator.prepare({
      level:settings.level,talents:element('detail-apply-talents').checked?{...talentLevels}:{},
      orbs:[...orbs.orbs],comboForms:comboBuilder?.state().comboForms??{},
      profile:readSimulationProfile(readGameSettings()),treasureEnabled:element('table-treasure').checked,
      chapter:Number(element('detail-chapter').value),orbStage:Number(element('detail-orb-stage').value),
      production:Number(production.value),
    });
    if(version!==renderVersion)return;
    prepared=response;
    const partial=prepared.forms.some(form=>form.partial)||unit.forms.some(form=>form.abilities.some(isUnsupported))||element('detail-apply-talents').checked&&unit.talents.some(isUnsupported);
    element('unit-detail-status').hidden=!partial;
    if(partial)element('unit-detail-status').textContent=partialCalculation;
  } catch(error) {
    if(version!==renderVersion)return;
    element('unit-detail-status').hidden=false;element('unit-detail-status').textContent=error.message;return;
  }
  element('unit-talent-staging').append(element('unit-talent-controls'));
  element('unit-form-sheets').innerHTML=unit.forms.slice().reverse().map(sheet).join('');
  element('unit-talent-host')?.append(element('unit-talent-controls'));
  element('unit-form-sheets').classList.toggle('is-expanded',element('detail-expanded').checked);
  updateTalents();
  renderEquipment();
  element('unit-form-comparison').innerHTML=comparisonHtml(database,unit.forms.map(form=>({unit,form,stats:prepared.calculate(form).stats})),settings);
  growthPanel?.update();
  damageCalculator?.update();
  const stored=new URLSearchParams({...settings,chapter:element('detail-chapter').value,setup:'1'});
  const team=comboBuilder?.state();
  stored.set('calc',JSON.stringify({talents:element('detail-apply-talents').checked,talentLevels,orbs:orbs.orbs,orbStage:element('detail-orb-stage').value,production:element('detail-production').value,treasureEnabled:element('table-treasure').checked,...(team?{selectedCombos:team.selectedCombos,comboForms:team.comboForms}:{})}));
  writePageParams('unit-detail',stored);
}

function raiseTalentLevel(){
  if(unit.talents.some(talent=>talent.limit&&talentLevels[talent.index]>0))element('detail-level').value=Math.max(60,Number(element('detail-level').value));
}

try{
  database=await loadUnitDatabase();unit=database.units.find(unit=>unit.id===Number(params.get('id')||0));if(!unit)throw Error('キャラが見つかりません');
  const selected=unit.forms.find(form=>form.code===params.get('form'))||unit.forms.at(-1);
  growthForm=selected;
  calculator=createUnitDetailCalculation(database,unit);
  orbs.orbs=Array.isArray(restored.orbs)?restored.orbs.slice(0,unit.orbSlots).map(id=>Number.isInteger(id)&&id>=0?id:null):[];
  element('detail-chapter').value=Math.trunc(settings.chapter);
  if(['0','9','16'].includes(restored.orbStage))element('detail-orb-stage').value=restored.orbStage;
  if(Number.isInteger(Number(restored.production))&&Number(restored.production)>=1&&Number(restored.production)<=1000000)element('detail-production').value=restored.production;
  const equipmentPanel=element('unit-detail-equipment');
  equipmentPanel.hidden=!unit.orbSlots;
  equipmentPanel.addEventListener('toggle',()=>{
    if(equipmentPanel.open&&!equipment)loadEquipment().catch(error=>{element('unit-detail-orbs').textContent=error.message;});
  });
  element('unit-detail-orbs').addEventListener('change',event=>{
    const field=event.target,slot=Number(field.dataset.orbKind??field.dataset.orbGrade);
    if(!Number.isInteger(slot)||!orbKinds)return;
    const previous=equipment.get(orbs.orbs[slot]),grades=orbKinds.get(field.dataset.orbKind!=null?field.value:previous&&equipmentKind(previous));
    const next=field.dataset.orbKind!=null?chooseEquipment(grades,previous?.equipment.gradeID):grades?.find(item=>item.equipment.gradeID===Number(field.value));
    setEquipment(orbs,slot,next?.id??null);render();
  });
  element('unit-detail-orbs').addEventListener('click',event=>{
    const slot=event.target.closest('[data-orb-remove]')?.dataset.orbRemove;
    if(slot!=null){setEquipment(orbs,Number(slot),null);render();}
  });
  element('unit-title').textContent=selected.name;document.title=selected.name+' | KBCS';
  element('unit-detail-version').textContent='JP データv'+database.gameVersion;
  element('detail-level').max=unit.maxLevel+unit.plusLevel||1;element('detail-level').value=settings.level;
  element('detail-time').value=settings.seconds?'seconds':'frames';
  element('table-treasure').checked=restored.treasureEnabled!==false;
  element('detail-apply-talents').checked=restored.talents!==false;
  talentLevels=Object.fromEntries(unit.talents.map(talent=>[talent.index,Math.max(0,Math.min(talentMaximum(talent),Math.trunc(Number(restored.talentLevels?.[talent.index]??talent.maxLevel)||0)))]));
  talentFields();
  element('unit-summary').textContent='上限Lv'+unit.maxLevel+'+'+unit.plusLevel;
  element('unit-form-tabs').innerHTML=unit.forms.map(form=>'<a href="#unit-sheet-'+form.code+'" data-form="'+form.index+'"'+(form.index===selected.index?' aria-current="true"':'')+'>'+imageHtml(database,form,32,25)+'<span>'+escapeHtml(form.name)+'<small>第'+(form.index+1)+'形態</small></span></a>').join('');
  element('unit-form-tabs').addEventListener('click',event=>{const link=event.target.closest('[data-form]');if(link){for(const item of element('unit-form-tabs').children)item.removeAttribute('aria-current');link.setAttribute('aria-current','true');growthForm=unit.forms.find(form=>form.index===Number(link.dataset.form));growthPanel?.update();renderEquipment();}});
  const combos=unit.combos.map(id=>database.combos.find(combo=>combo.id===id)).filter(Boolean);
  element('unit-combo-section').hidden=!combos.length;
  element('unit-combo-summary').textContent='にゃんコンボ（'+combos.length+'）';
  element('unit-combo-list').innerHTML=combos.map(combo=>'<li><strong>'+escapeHtml(combo.name)+'</strong> / '+escapeHtml(combo.effect)+(isUnsupported(combo)?'（未実装）':combo.active===false?'（本能で解放）':'')+(isStatCombo(combo)?' <button type="button" data-build-combo="'+combo.id+'">編成に追加</button>':'')+'<div class="unit-combo-members">'+combo.members.map(member=>{
    const peer=database.units.find(value=>value.id===member.id),form=peer?.forms[member.form];
    return form?'<a href="'+escapeHtml(unitDetailUrl(peer,form,settings))+'" title="'+escapeHtml(form.name)+'">'+imageHtml(database,form,40,31)+'<span>'+escapeHtml(form.name)+'・第'+(member.form+1)+'以上</span></a>':'<span>ID '+member.id+'・第'+(member.form+1)+'以上</span>';
  }).join('')+'</div></li>').join('');
  comboBuilder=createComboBuilder(database,params.get('calc'),()=>{if(comboBuilder)render();},'unit-team');
  element('unit-combo-list').addEventListener('click',event=>{const button=event.target.closest('[data-build-combo]');if(button){comboBuilder.add(Number(button.dataset.buildCombo));element('unit-team-builder').open=true;element('unit-team-builder').scrollIntoView({block:'start'});}});
  growthPanel=createUnitGrowth(()=>prepared&&{
    form:growthForm,level:prepared.calculate(growthForm).stats.level,key:prepared.growthKey,
    buildRows:()=>prepared.growth(growthForm),
  });
  element('unit-detail-status').hidden=true;element('unit-detail-content').hidden=false;await render();
  damageCalculator=createDamageCalculator(database,unit,()=>prepared&&({form:growthForm,...prepared}));
  document.addEventListener('input',event=>{if(event.target.form===element('unit-detail-settings'))render();});
  element('unit-detail-settings').addEventListener('submit',event=>event.preventDefault());
  element('unit-talent-controls').addEventListener('input',event=>{
    if(event.target.id==='unit-show-np'){element('unit-talent-controls').classList.toggle('show-details',event.target.checked);return;}
    if(event.target.dataset.talent!=null){const index=Number(event.target.dataset.talent),level=Number(event.target.value);talentLevels[index]=level;if(level>0&&unit.talents.find(talent=>talent.index===index)?.limit)raiseTalentLevel();}
    if(event.target.id==='detail-apply-talents'&&event.target.checked)raiseTalentLevel();
    const focused=document.activeElement;
    render();focused?.focus({preventScroll:true});
  });
  for(const [id,maximum] of [['unit-calc-talents-max',true],['unit-calc-talents-zero',false]])element(id).addEventListener('click',()=>{
    element('detail-apply-talents').checked=true;
    for(const talent of unit.talents){if(isUnsupported(talent))continue;talentLevels[talent.index]=maximum?talentMaximum(talent):0;element('unit-calc-talents').querySelector('[data-talent="'+talent.index+'"]').value=talentLevels[talent.index];}
    if(maximum)raiseTalentLevel();render();
  });
  element('unit-source-panel').addEventListener('toggle',async()=>{
    if(!element('unit-source-panel').open||element('source-text').textContent)return;
    try{const response=await fetch('/api/source?id='+unit.id);const source=await response.json();if(!response.ok)throw Error(source.error);element('source-metadata').textContent=source.metadata.version+' / '+source.original+' / SHA-256 '+source.sha256;element('source-text').textContent=source.text;}
    catch(error){element('source-text').textContent=error.message;}
  });
}catch(error){element('unit-detail-status').textContent=error.message;}
handleUnitImages();
window.addEventListener('kbcs:simulation-change',event=>{Object.assign(settings,event.detail);if(unit)render();});
bindDetailNavigation('unit-detail','/pages/unit-detail/',()=>new URLSearchParams({...settings,chapter:element('detail-chapter')?.value??settings.chapter,setup:'1'}));
document.addEventListener('click',async event=>{
  const button=event.target.closest('[data-capture]');if(!button||button.disabled)return;
  button.disabled=true;const status=element('unit-capture-status');status.textContent='画像を作成しています。';
  try{await saveElementImage(element(button.dataset.capture),'KBCS-unit-'+unit.id+'-'+button.dataset.capture);status.textContent='画像を保存しました。';}
  catch(error){status.textContent=error.message;}
  finally{button.disabled=false;}
});
