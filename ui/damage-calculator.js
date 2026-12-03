import {loadEnemyDatabase} from './src/shared/game/enemies.js';
import {escapeHtml,formatNumber,propertyIconHtml} from './src/features/units/view.js';
import {damageFormulaHtml} from './unit-damage-formula.js';

const traits=['red','floating','black','metal','angel','alien','zombie','relic','white','witch','eva','aku'];
const specialFlags=[['witch-killer','witch','魔女'],['eva-killer','eva','使徒'],['colossus','colossus','超生命体'],['behemoth','behemoth','超獣'],['sage','sage','超賢者'],['villain','villain','怪人']];
const attackTypes=[['normal','直接攻撃'],['wave','波動'],['surge','烈波'],['blast','爆波'],['toxic','毒撃']];
const metric=(label,number,attrs='')=>'<div class="unit-damage-metric"><span>'+label+'</span><strong '+attrs+'>'+formatNumber(number)+'</strong></div>';

export function createDamageCalculator(database,unit,readCurrent){
  const panel=document.createElement('details');panel.id='unit-damage-panel';panel.className='unit-related';
  panel.innerHTML='<summary>ダメージ・被ダメージ</summary><div class="unit-damage-panel">'+
    '<section class="unit-damage-section"><h3>計算に使う値</h3><div class="unit-damage-base"></div><details><summary>Lv1からの計算式</summary><div class="unit-damage-base-formulas"></div></details></section>'+
    '<div class="unit-damage-settings"></div><p class="unit-damage-status db-meta" role="status"></p><div class="unit-damage-results"></div></div>';
  document.getElementById('unit-growth-panel').before(panel);
  const host=panel.querySelector('.unit-damage-settings');
  const targetLabel=(key,label,iconKey=key,type='target')=>'<label><input type="checkbox" data-'+type+'="'+escapeHtml(key)+'">'+
    (database.propertyAtlas.icons[iconKey]?propertyIconHtml(database,iconKey,label,18,false):'')+'<span>'+escapeHtml(label)+'</span></label>';
  host.innerHTML='<fieldset><legend>相手と形態</legend><label>形態<select data-damage-form>'+unit.forms.map(form=>'<option value="'+form.code+'">'+escapeHtml(form.name)+'</option>').join('')+'</select></label>'+
    '<label>相手を検索<input type="search" list="damage-enemy-list" data-enemy-query placeholder="敵名・ID" autocomplete="off"></label><datalist id="damage-enemy-list"></datalist><button type="button" data-apply-enemy>相手の属性を適用</button>'+
    '<div class="unit-damage-targets">'+database.targets.map(target=>targetLabel(target.key,target.label)).join('')+'</div><div class="unit-damage-specials">'+specialFlags.map(([key,target,label])=>targetLabel(target,label,key,'special')).join('')+'</div>'+
    '<label><input type="checkbox" data-castle>城</label><label data-target-hp-label>相手の現在HP<input type="number" data-target-hp min="1" max="10000000" step="1" value="100000"></label></fieldset>'+
    '<fieldset><legend>攻撃するとき</legend><div class="unit-damage-targets"><label><input type="checkbox" data-cursed>古代の呪い</label><label><input type="checkbox" data-strengthen>攻撃力上昇を発動</label><label><input type="checkbox" data-critical>クリティカルを発動</label><label><input type="checkbox" data-savage>渾身の一撃を発動</label></div>'+
    '<label>弱体化後の攻撃力（%）<input type="number" data-weaken min="1" max="100" step="1" value="100"></label><label>この個体の撃破数<input type="number" data-kills min="0" max="1000000" step="1" value="0"></label></fieldset>'+
    '<fieldset><legend>攻撃を受けるとき</legend><label>相手の攻撃<select data-incoming-type>'+attackTypes.map(([key,label])=>'<option value="'+key+'">'+label+'</option>').join('')+'</select></label>'+
    '<label data-incoming-label>相手の一撃<input type="number" data-incoming min="0" max="100000000" step="1" value="1000"></label><label><input type="checkbox" data-incoming-critical>相手のクリティカル</label><label data-poison-label hidden>毒撃（最大HPの%）<input type="number" data-poison min="1" max="100" step="1" value="20"></label></fieldset>';
  const outline=document.querySelector('.workspace-outline[aria-label="キャラ詳細の項目"]');
  const link=document.createElement('a');link.href='#unit-damage-panel';link.textContent='ダメージ計算';link.addEventListener('click',()=>{panel.open=true;});outline?.prepend(link);
  const results=panel.querySelector('.unit-damage-results'),status=panel.querySelector('.unit-damage-status');
  const base=panel.querySelector('.unit-damage-base'),baseFormulas=panel.querySelector('.unit-damage-base-formulas');
  let revision=0,enemyRequest,lookup;
  const storageKey='kbcs:damage:'+unit.id;
  const controls=[...host.querySelectorAll('input,select')];
  for(const field of controls){const [key,value]=Object.entries(field.dataset)[0];field.name=key+(value?':'+value:'');}
  let saved={};try{saved=JSON.parse(sessionStorage.getItem(storageKey)||'{}');}catch{}
  for(const field of controls)if(saved[field.name]!=null){if(field.type==='checkbox')field.checked=saved[field.name]===true;else if(field.tagName!=='SELECT'||[...field.options].some(option=>option.value===saved[field.name]))field.value=saved[field.name];}
  const save=()=>{try{sessionStorage.setItem(storageKey,JSON.stringify(Object.fromEntries(controls.map(field=>[field.name,field.type==='checkbox'?field.checked:field.value]))));}catch{}};
  const field=selector=>host.querySelector(selector);
  const selected=selector=>field(selector).checked;
  const number=selector=>Number(field(selector).value);
  const formSelect=field('[data-damage-form]');
  if(number('[data-weaken]')===0)field('[data-weaken]').value=1;
  if(!saved.damageForm)formSelect.value=(readCurrent()?.form??unit.forms.at(-1)).code;
  const activeForm=current=>unit.forms.find(form=>form.code===formSelect.value)||current.form;
  const formula=(label,trace,options)=>damageFormulaHtml(database,label,trace,options);
  const loadEnemies=()=>enemyRequest??=loadEnemyDatabase().then(({enemies})=>{
    field('datalist').innerHTML=enemies.map(enemy=>'<option value="'+escapeHtml(enemy.id+' '+enemy.name)+'"></option>').join('');
    return enemies;
  }).catch(error=>{enemyRequest=null;throw error;});
  field('[data-enemy-query]').addEventListener('focus',()=>loadEnemies().catch(error=>{status.textContent=error.message;}));
  field('[data-apply-enemy]').addEventListener('click',async()=>{
    try{
      const enemies=await loadEnemies(),query=field('[data-enemy-query]').value.trim();
      const enemy=enemies.find(enemy=>query===String(enemy.id)||query===enemy.name||query===enemy.id+' '+enemy.name);
      if(!enemy){status.textContent='候補から相手を選択してください。';return;}
      for(const input of host.querySelectorAll('[data-target]'))input.checked=enemy.attributes.includes(input.dataset.target);
      for(const input of host.querySelectorAll('[data-special]'))input.checked=enemy.attributes.includes(input.dataset.special)||enemy.species.includes(input.dataset.special)||enemy.abilities.some(ability=>ability.key===input.dataset.special);
      lookup=enemy;save();update();
    }catch(error){status.textContent=error.message;}
  });
  host.addEventListener('input',event=>{save();if(event.target.matches('[data-enemy-query]'))return;if(event.target.matches('[data-target],[data-special]'))lookup=null;update();});
  panel.addEventListener('toggle',()=>{if(panel.open)update();});
  panel.open=location.hash==='#unit-damage-panel';
  function showBase(profile,explanation){
    const {hp,attack,level}=profile.stats;
    const raw=explanation?.stats;
    base.innerHTML='<p class="unit-damage-form-name">'+escapeHtml(profile.form.name)+' <span class="db-meta">Lv'+level+'</span></p>'+
      '<div class="unit-damage-metrics">'+(raw?metric('Lv1の体力',raw[0].base)+metric('Lv1の攻撃力',raw.slice(1,1+profile.stats.attacks.length).reduce((sum,row)=>sum+row.base,0)):'')+
      metric('補正後の体力',hp,'data-damage-health')+metric('補正後の攻撃力',attack)+'</div>';
  }
  async function update(){
    if(!panel.open)return;
    const version=++revision,current=readCurrent();
    if(!current)return;
    const form=activeForm(current),profile=current.calculate(form),type=field('[data-incoming-type]').value;
    const keys=[...host.querySelectorAll('[data-target]:checked,[data-special]:checked')].map(input=>input.dataset.target??input.dataset.special);
    const mask=order=>order.reduce((value,key,index)=>value+(keys.includes(key)?1<<index:0),0);
    field('[data-poison-label]').hidden=type!=='toxic';
    field('[data-incoming-label]').hidden=type==='toxic';
    field('[data-incoming-critical]').closest('label').hidden=type==='toxic';
    field('[data-target-hp-label]').hidden=!keys.includes('metal')||selected('[data-castle]');
    if(controls.some(input=>input.type==='number'&&!input.closest('[hidden]')&&(!input.checkValidity()||input.value===''))){
      results.removeAttribute('aria-busy');status.textContent='入力値を確認してください。';return;
    }
    status.textContent='';results.setAttribute('aria-busy','true');
    try{
      const damage=await current.damage(form,{
        traits:mask(traits),special:mask(['colossus','behemoth','sage','villain']),
        castle:Number(selected('[data-castle]')),cursed:Number(selected('[data-cursed]')),
        strengthen:Number(selected('[data-strengthen]')),critical:Number(selected('[data-critical]')),savage:Number(selected('[data-savage]')),
        weaken:number('[data-weaken]'),kills:number('[data-kills]'),
        enemyHp:field('[data-target-hp-label]').hidden?100000:number('[data-target-hp]'),
        incoming:type==='toxic'?0:number('[data-incoming]'),incomingType:attackTypes.findIndex(([key])=>key===type),
        incomingCritical:Number(selected('[data-incoming-critical]')),poison:type==='toxic'?number('[data-poison]'):20,
      });
      if(version!==revision)return;
      const {explanation}=damage,total=key=>damage[key].reduce((sum,value)=>sum+value,0),cycle=profile.stats.attackCycle;
      const hitLabel=index=>profile.stats.attacks.length>1?'第'+(index+1)+'撃':'攻撃力';
      showBase(profile,explanation);
      baseFormulas.innerHTML=formula('体力',explanation.stats[0],{baseLabel:'Lv1'})+profile.stats.attacks.map((_,index)=>formula(hitLabel(index),explanation.stats[index+1],{baseLabel:'Lv1'})).join('');
      const attacks=profile.stats.attacks.map((_,index)=>formula(hitLabel(index),explanation.outgoing[index],{baseLabel:'補正後の攻撃力'})+
        (profile.stats.attacks.length>1?'<div class="unit-damage-metrics unit-damage-hit-metrics">'+metric('通常',damage.normal[index])+metric('選択条件',damage.selected[index])+metric('期待値',damage.expected[index])+'</div>':'')+
        (damage.metal[index]?formula('メタルキラーの追加ダメージ',explanation.metal[index],{baseLabel:'相手の現在HP'}):'')).join('');
      results.innerHTML='<section class="unit-damage-section"><h3>与ダメージ'+(lookup?' <small>'+escapeHtml(lookup.name)+'</small>':'')+'</h3><div class="unit-damage-metrics">'+
        metric('選択条件',total('selected'))+metric('通常',total('normal'))+metric('期待値',total('expected'))+
        (cycle?metric('選択条件のDPS',total('selected')*30/cycle)+metric('期待DPS',total('expected')*30/cycle):'')+(total('metal')?metric('メタルキラー追加分',total('metal')):'')+'</div>'+
        attacks+'</section><section class="unit-damage-section"><h3>被ダメージ</h3><div class="unit-damage-metrics">'+metric('受ける一撃',damage.received)+'</div>'+
        (explanation.poison.steps.length?formula('毒撃のダメージ',explanation.poison,{baseLabel:'最大体力'}):'')+
        formula('被ダメージの計算式',explanation.incoming,{baseLabel:'相手の一撃'})+'</section>'+
        '<details><summary>計算対象</summary><p class="db-meta">式は選択条件の1回を表示します。与ダメージの期待値はクリティカルと渾身の確率で重み付けします。被ダメージの確率効果は固定乱数で試算します。バリア・悪魔シールド・生存・再生はステージ戦闘で確認できます。</p></details>';
    }catch(error){if(version===revision)status.textContent=error.message;}
    finally{if(version===revision)results.removeAttribute('aria-busy');}
  }
  return {update,updateHealth(){
    revision++;
    const current=readCurrent();
    if(panel.open&&current){
      const profile=current.calculate(activeForm(current));
      const health=base.querySelector('[data-damage-health]');
      if(health)health.textContent=formatNumber(profile.stats.hp);
    }
  }};
}
