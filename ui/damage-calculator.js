import {loadEnemyDatabase} from './src/shared/game/enemies.js';
import {escapeHtml,formatNumber,propertyIconHtml} from './src/features/units/view.js';

const traits=['red','floating','black','metal','angel','alien','zombie','relic','white','witch','eva','aku'];
const specialFlags=[['witch-killer','witch','魔女'],['eva-killer','eva','使徒'],['colossus','colossus','超生命体'],['behemoth','behemoth','超獣'],['sage','sage','超賢者'],['villain','villain','怪人']];
const attackTypes=['normal','wave','surge','blast','toxic'];

export function createDamageCalculator(database,unit,readCurrent){
  const panel=document.createElement('details');panel.id='unit-damage-panel';panel.className='unit-related';
  panel.innerHTML='<summary>ダメージ・被ダメージ</summary><div class="unit-damage-results" role="status"></div><details><summary>計算の内訳</summary><div class="unit-damage-stages db-table-wrap"></div></details><details><summary>計算対象</summary><p class="db-meta">直接攻撃は各段を同じ条件で個別に試算します。被ダメージに確率発動がある場合は固定乱数での1回の結果を表示します。バリア・悪魔シールド・生存・再生はステージ戦闘で確認できます。</p></details>';
  document.getElementById('unit-growth-panel').before(panel);
  const host=document.createElement('details');host.className='simulation-section unit-damage-settings';
  host.innerHTML='<summary>ダメージ計算の条件</summary><label>形態<select data-damage-form>'+unit.forms.map(form=>'<option value="'+form.code+'">'+escapeHtml(form.name)+'</option>').join('')+'</select></label><label>相手を検索<input type="search" list="damage-enemy-list" data-enemy-query placeholder="敵名・ID" autocomplete="off"></label><datalist id="damage-enemy-list"></datalist><button type="button" data-apply-enemy>相手の属性を適用</button><div class="unit-damage-targets">'+database.targets.map(target=>'<label title="'+escapeHtml(target.label)+'"><input type="checkbox" data-target="'+target.key+'">'+propertyIconHtml(database,target.key,target.label,18,false)+'<span>'+escapeHtml(target.label)+'</span></label>').join('')+'</div><div class="unit-damage-specials">'+specialFlags.map(([key,target,label])=>'<label><input type="checkbox" data-special="'+target+'">'+(database.propertyAtlas.icons[key]?propertyIconHtml(database,key,label,18,false):'')+escapeHtml(label)+'</label>').join('')+'</div><label><input type="checkbox" data-castle>城</label><label><input type="checkbox" data-cursed>古代の呪い</label><label><input type="checkbox" data-strengthen>攻撃力上昇を発動</label><label><input type="checkbox" data-critical>クリティカルを発動</label><label><input type="checkbox" data-savage>渾身の一撃を発動</label><label>弱体化後の攻撃力（%）<input type="number" data-weaken min="1" max="100" step="1" value="100"></label><label>この個体の撃破数<input type="number" data-kills min="0" max="1000000" step="1" value="0"></label><label data-incoming-label>相手の一撃<input type="number" data-incoming min="0" max="100000000" step="1" value="1000"></label><label data-target-hp-label>相手の現在HP<input type="number" data-target-hp min="1" max="10000000" step="1" value="100000"></label><label><input type="checkbox" data-incoming-critical>相手のクリティカル</label><label>相手の攻撃<select data-incoming-type><option value="normal">直接攻撃</option><option value="wave">波動</option><option value="surge">烈波</option><option value="blast">爆波</option><option value="toxic">毒撃</option></select></label><label data-poison-label hidden>毒撃（最大HPの%）<input type="number" data-poison min="1" max="100" step="1" value="20"></label>';
  document.getElementById('workspace-right').querySelector('.workspace-panel-content').prepend(host);
  const outline=document.querySelector('.workspace-outline[aria-label="キャラ詳細の項目"]');
  const link=document.createElement('a');link.href='#unit-damage-panel';link.textContent='ダメージ計算';link.addEventListener('click',()=>{panel.open=true;});outline?.prepend(link);
  const results=panel.querySelector('.unit-damage-results'),trace=panel.querySelector('.unit-damage-stages');
  let revision=0,enemies,lookup;
  const storageKey='kbcs:damage:'+unit.id;
  const controls=[...host.querySelectorAll('input,select')];
  for(const field of controls){const [key,value]=Object.entries(field.dataset)[0];field.name=key+(value?':'+value:'');}
  let saved={};try{saved=JSON.parse(sessionStorage.getItem(storageKey)||'{}');}catch{}
  for(const field of controls)if(saved[field.name]!=null){if(field.type==='checkbox')field.checked=saved[field.name]===true;else if(field.tagName!=='SELECT'||[...field.options].some(option=>option.value===saved[field.name]))field.value=saved[field.name];}
  const save=()=>{try{sessionStorage.setItem(storageKey,JSON.stringify(Object.fromEntries(controls.map(field=>[field.name,field.type==='checkbox'?field.checked:field.value]))));}catch{}};
  const selected=selector=>host.querySelector(selector).checked;
  const number=selector=>Number(host.querySelector(selector).value);
  const formSelect=host.querySelector('[data-damage-form]');
  if(number('[data-weaken]')===0)host.querySelector('[data-weaken]').value=1;
  if(!saved.damageForm)formSelect.value=(readCurrent()?.form??unit.forms.at(-1)).code;
  async function loadEnemies(){
    if(enemies)return;
    const data=await loadEnemyDatabase();enemies=data.enemies;
    host.querySelector('datalist').innerHTML=enemies.map(enemy=>'<option value="'+escapeHtml(enemy.id+' '+enemy.name)+'"></option>').join('');
  }
  host.addEventListener('toggle',()=>{if(host.open)loadEnemies().catch(error=>{results.textContent=error.message;});});
  host.querySelector('[data-apply-enemy]').addEventListener('click',async()=>{
    try{
      await loadEnemies();const query=host.querySelector('[data-enemy-query]').value.trim();
      const enemy=enemies.find(enemy=>query===String(enemy.id)||query===enemy.name||query===enemy.id+' '+enemy.name);
      if(!enemy){results.textContent='候補から相手を選択してください。';return;}
      for(const input of host.querySelectorAll('[data-target]'))input.checked=enemy.attributes.includes(input.dataset.target);
      for(const input of host.querySelectorAll('[data-special]'))input.checked=enemy.attributes.includes(input.dataset.special)||enemy.species.includes(input.dataset.special)||enemy.abilities.some(ability=>ability.key===input.dataset.special);
      lookup=enemy;save();panel.open=true;update();
    }catch(error){results.textContent=error.message;}
  });
  host.addEventListener('input',event=>{save();if(event.target.matches('[data-enemy-query]'))return;if(event.target.matches('[data-target],[data-special]'))lookup=null;panel.open=true;update();});
  panel.addEventListener('toggle',()=>{if(panel.open){host.open=true;update();}});
  async function update(){
    if(!panel.open)return;
    const version=++revision;
    try{
      const current=readCurrent();
      if(!current)return;
      const form=unit.forms.find(form=>form.code===formSelect.value)||current.form;
      const profile=current.calculate(form),type=host.querySelector('[data-incoming-type]').value;
      const targetKeys=[...host.querySelectorAll('[data-target]:checked,[data-special]:checked')].map(input=>input.dataset.target??input.dataset.special);
      const includes=key=>targetKeys.includes(key);
      const mask=keys=>keys.reduce((value,key,index)=>value+(includes(key)?1<<index:0),0);
      host.querySelector('[data-poison-label]').hidden=type!=='toxic';
      host.querySelector('[data-incoming-label]').hidden=type==='toxic';
      host.querySelector('[data-target-hp-label]').hidden=!includes('metal')||selected('[data-castle]');
      if(controls.some(field=>field.type==='number'&&!field.closest('[hidden]')&&(!field.checkValidity()||field.value===''))){
        results.textContent='入力値を確認してください。';return;
      }
      const damage=await current.damage(form,{
        traits:mask(traits),special:mask(['colossus','behemoth','sage','villain']),
        castle:Number(selected('[data-castle]')),cursed:Number(selected('[data-cursed]')),
        strengthen:Number(selected('[data-strengthen]')),critical:Number(selected('[data-critical]')),savage:Number(selected('[data-savage]')),
        weaken:number('[data-weaken]'),kills:number('[data-kills]'),
        enemyHp:host.querySelector('[data-target-hp-label]').hidden?100000:number('[data-target-hp]'),
        incoming:type==='toxic'?0:number('[data-incoming]'),incomingType:attackTypes.indexOf(type),
        incomingCritical:Number(selected('[data-incoming-critical]')),poison:type==='toxic'?number('[data-poison]'):20,
      });
      if(version!==revision)return;
      const total=key=>damage[key].reduce((sum,value)=>sum+value,0),cycle=profile.stats.attackCycle;
      const row=(label,value)=>'<tr><th>'+label+'</th><td>'+formatNumber(value)+'</td></tr>';
      results.innerHTML='<div class="unit-damage-heading">'+escapeHtml(form.name)+(lookup?' / '+escapeHtml(lookup.name):'')+'</div><table class="db-table"><tbody><tr><th>体力</th><td data-damage-health>'+formatNumber(profile.stats.hp)+'</td></tr>'+row('通常の直接ダメージ',total('normal'))+row('選択条件の直接ダメージ',total('selected'))+row('直接ダメージの期待値',total('expected'))+row('選択条件の直接DPS',cycle>0?total('selected')*30/cycle:null)+row('直接DPSの期待値',cycle>0?total('expected')*30/cycle:null)+row('受ける一撃',damage.received)+'</tbody></table>';
      const count=profile.stats.attacks.length;
      const detailRow=(label,values)=>'<tr><th>'+label+'</th>'+values.slice(0,count).map(value=>'<td>'+formatNumber(value)+'</td>').join('')+'</tr>';
      trace.innerHTML='<table class="db-table"><thead><tr><th>条件</th>'+profile.stats.attacks.map((_,index)=>'<th>第'+(index+1)+'撃</th>').join('')+'</tr></thead><tbody>'+detailRow('基礎攻撃力',profile.stats.attacks)+detailRow('通常',damage.normal)+detailRow('選択条件',damage.selected)+detailRow('期待値',damage.expected)+(total('metal')?detailRow('メタルキラーの追加ダメージ',damage.metal):'')+'</tbody></table>';
    }catch(error){if(version===revision)results.textContent=error.message;}
  }
  return {update,updateHealth(){
    revision++;
    const field=results.querySelector('[data-damage-health]'),current=readCurrent();
    const form=unit.forms.find(form=>form.code===formSelect.value);
    if(panel.open&&field&&current&&form)field.textContent=formatNumber(current.calculate(form).stats.hp);
  }};
}
