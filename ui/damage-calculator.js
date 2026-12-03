import {escapeHtml,formatNumber,propertyIconHtml} from './src/features/units/view.js';
import {damageFormulaHtml,defenseFormulaHtml,damageFactorsHtml} from './unit-damage-formula.js';

const specialLabels={witch:'魔女',eva:'使徒',colossus:'超生命体',behemoth:'超獣',sage:'超賢者',villain:'怪人'};
const sum=values=>values.reduce((total,value)=>total+value,0);
const metric=(label,number)=>'<span class="unit-damage-metric">'+label+' <strong>'+formatNumber(number)+'</strong></span>';
const estimateKey=(current,profile)=>JSON.stringify([current.growthKey,profile.form.index,profile.stats.level]);

export function createDamageCalculator(database,readCurrent){
  const panel=document.createElement('details');panel.id='unit-damage-panel';panel.className='unit-related';
  panel.innerHTML='<summary>属性別の攻撃力・実質体力</summary><div class="unit-damage-panel">'+
    '<div class="unit-damage-base"></div><details><summary>Lv1からの計算式</summary><div data-base-formulas></div></details>'+
    '<div class="unit-damage-results"></div><p class="unit-damage-status db-meta" role="status"></p></div>';
  document.getElementById('unit-growth-panel').before(panel);
  const outline=document.querySelector('.workspace-outline[aria-label="キャラ詳細の項目"]');
  const link=document.createElement('a');link.href='#unit-damage-panel';link.textContent='属性別の攻撃力・体力';
  link.addEventListener('click',()=>{panel.open=true;});outline?.prepend(link);
  const base=panel.querySelector('.unit-damage-base'),baseFormulas=panel.querySelector('[data-base-formulas]');
  const results=panel.querySelector('.unit-damage-results'),status=panel.querySelector('.unit-damage-status');
  const labels={...Object.fromEntries(database.targets.map(({key,label})=>[key,label])),...specialLabels};
  let active,rendered,raw;

  function targetIcon(key){
    const label=labels[key]??key;
    if(database.propertyAtlas.icons[key]||database.propertyImages?.[key])
      return '<span class="unit-estimate-icon" title="'+escapeHtml(label)+'">'+propertyIconHtml(database,key,label,18,false)+'</span>';
    return escapeHtml(label);
  }

  function showBase(profile){
    const {hp,attack,level}=profile.stats;
    const complete=raw?.form===profile.effective?raw.values:null;
    base.innerHTML='<p class="unit-damage-form-name">'+escapeHtml(profile.form.name)+' <small>Lv'+level+'</small></p>'+
      '<div class="unit-damage-metrics">'+(complete?metric('Lv1の体力',complete.hp)+metric('Lv1の攻撃力',complete.attack):'')+
      metric('補正後の体力',hp)+metric('補正後の攻撃力',attack)+'</div>';
  }

  function showEstimates(profile,estimates){
    const {hp,attacks}=profile.stats, hitCount=attacks.length;
    const {stats,base:ordinary,rows}=estimates;
    raw={form:profile.effective,values:{hp:stats[0].base,attack:sum(stats.slice(1,1+hitCount).map(trace=>trace.base))}};
    showBase(profile);
    const hitLabel=index=>hitCount>1?'第'+(index+1)+'撃':'攻撃力';
    const formula=(label,trace)=>damageFormulaHtml(database,label,trace);
    baseFormulas.innerHTML=formula('体力',stats[0])+attacks.map((_,index)=>formula(hitLabel(index),stats[index+1])).join('');
    const open=new Set([...results.querySelectorAll('details[open]')].map(detail=>detail.dataset.keys));
    const entries=sum(ordinary.attacks)!==profile.stats.attack||ordinary.defense.length?[{keys:[],...ordinary},...rows]:rows;
    results.innerHTML=entries.length?'<ul class="unit-estimate-list">'+entries.map(row=>{
      const key=row.keys.join('+'), target=row.keys.length?row.keys.map(targetIcon).join('<span aria-hidden="true">＋</span>'):'その他';
      const outgoing=row.outgoing.slice(0,hitCount);
      const effectiveHp=effectiveHealth(hp,row.defense);
      return '<li><details data-keys="'+key+'"'+(open.has(key)?' open':'')+'><summary><span class="unit-estimate-target">'+target+'</span>'+
        '<span class="unit-estimate-value">'+metric('攻撃力',sum(row.attacks))+damageFactorsHtml(database,outgoing.flatMap(trace=>trace.steps))+'</span>'+
        '<span class="unit-estimate-value">'+(effectiveHp==null?'<span class="unit-damage-metric">実質体力 <strong>∞</strong></span>':metric('実質体力',effectiveHp))+
        damageFactorsHtml(database,row.defense)+'</span></summary>'+
        '<div class="unit-estimate-formulas">'+outgoing.map((trace,index)=>formula(hitLabel(index),trace)).join('')+
        defenseFormulaHtml(database,hp,row.defense,effectiveHp)+'</div></details></li>';
    }).join('')+'</ul><p class="db-meta unit-estimate-note">実質体力は通常の直接攻撃に対する換算値です。確率無効・回避と、相手の残り体力に依存する効果は除きます。</p>':
      '<p class="db-meta unit-estimate-note">属性による攻撃力・実質体力の補正なし</p>';
  }

  function updateHealth(){
    const current=readCurrent();
    if(panel.open&&current)showBase(current.calculate(current.form));
  }

  async function update(){
    const current=readCurrent();
    if(!panel.open||!current)return;
    const profile=current.calculate(current.form);
    const key=estimateKey(current,profile);
    if((active?.key===key&&!active.controller.signal.aborted)||rendered===key)return;
    active?.controller.abort();
    const controller=new AbortController();
    active={key,controller};
    showBase(profile);
    status.textContent='';
    results.setAttribute('aria-busy','true');
    try{
      const estimates=await current.estimates(current.form,controller.signal);
      const latest=readCurrent();
      if(controller.signal.aborted||!latest||estimateKey(latest,latest.calculate(latest.form))!==key)return;
      showEstimates(profile,estimates);
      rendered=key;
    }catch(error){
      if(!controller.signal.aborted)status.textContent=error.message;
    }finally{
      if(active?.controller===controller){
        active=null;
        results.removeAttribute('aria-busy');
      }
    }
  }
  panel.addEventListener('toggle',()=>{if(panel.open)update();else active?.controller.abort();});
  panel.open=location.hash==='#unit-damage-panel';
  return {update,updateHealth};
}

function effectiveHealth(hp,steps){
  let numerator=BigInt(hp),denominator=1n;
  for(const step of steps){
    numerator*=BigInt(step.denominator);
    denominator*=BigInt(step.numerator);
  }
  return denominator>0n?Number((numerator+denominator/2n)/denominator):null;
}
