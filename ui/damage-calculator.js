import {escapeHtml,formatNumber,propertyIconHtml} from './src/features/units/view.js';
import {detailOrbArt} from './unit-detail-equipment.js';
import {damageFormulaHtml,defenseFormulaHtml,damageFactorsHtml} from './unit-damage-formula.js';

const labels={witch:'魔女',eva:'使徒',colossus:'超生命体',behemoth:'超獣',sage:'超賢者',villain:'怪人',
  wave:'波動','mini-wave':'小波動',surge:'烈波','mini-surge':'小烈波',blast:'爆波'};
const orbTraits=['red','floating','black','metal','angel','alien','zombie','relic','white','witch','eva','aku'];
const ratio=new Intl.NumberFormat('ja-JP',{maximumFractionDigits:4});
const sum=values=>values.reduce((total,value)=>total+value,0);
const metric=(label,number,suffix='')=>'<span class="unit-damage-metric">'+label+' <strong>'+formatNumber(number)+'</strong>'+suffix+'</span>';
const hasResistance=effect=>effect.defense.every(step=>step.numerator>0);

// 対象限定の味方だけ、最初の有効な対象でグラフを開く。
// 未指定と「白い敵」は別の条件。手動選択は形態や本能を切り替えても保つ。
export function automaticActionTargets(form){
  if(!form.abilities.some(a=>a.key==='target-only'))return [];
  return form.targets.filter(key=>orbTraits.includes(key)).slice(0,1);
}

export function createActionTargets(database){
  const label=key=>labels[key]??database.targets.find(target=>target.key===key)?.label??key;
  let summary,choices,manual=null,automatic=[];
  function sync(){
    if(!summary)return;
    const selected=manual??automatic;
    const text=selected.slice(0,2).map(label).join('・')||'属性指定なし';
    const caption='試算対象：'+text+(selected.length>2?' ほか'+(selected.length-2)+'件':'')+(manual?'':'（自動）');
    if(summary.textContent===caption)return;
    summary.textContent=caption;
    for(const choice of choices)choice.checked=selected.includes(choice.value);
  }
  return {
    forForm(form){
      automatic=automaticActionTargets(form);
      sync();
      return manual??automatic;
    },
    mount(panel,redraw){
      const group=document.createElement('details');
      summary=document.createElement('summary');
      group.append(summary);
      const row=document.createElement('div');
      row.className='db-toolbar unit-action-controls';
      row.setAttribute('role','group');
      row.setAttribute('aria-label','距離別ダメージの試算対象（複数選択可）');
      choices=[...orbTraits,'colossus','behemoth','sage','villain'].map(key=>{
        const item=document.createElement('label'),input=document.createElement('input');
        input.type='checkbox';
        input.value=key;
        item.append(input,label(key));
        row.append(item);
        return input;
      });
      row.addEventListener('change',()=>{
        manual=choices.filter(choice=>choice.checked).map(choice=>choice.value);
        sync();redraw();
      });
      for(const [text,value] of [['指定なし',[]],['自動に戻す',null]]){
        const button=document.createElement('button');
        button.type='button';button.textContent=text;
        button.addEventListener('click',()=>{manual=value;sync();redraw();});
        row.append(button);
      }
      group.append(row);
      panel.querySelector('[data-action-distance]').before(group);
      sync();
    },
  };
}

export function createDamageCalculator(database,forms,initial,readCurrent,readOrbItems){
  const panels=forms.map(form=>createEstimate(database,form,readCurrent,readOrbItems));
  let selected;
  function select(form){
    for(const entry of panels)entry.root.id='unit-damage-panel-'+entry.form.code;
    selected=panels.find(entry=>entry.form===form);
    selected.root.id='unit-damage-panel';
  }
  select(initial);
  selected.root.open=location.hash==='#unit-damage-panel';
  const outline=document.querySelector('.workspace-outline[aria-label="キャラ詳細の項目"]');
  const link=document.createElement('a');
  link.href='#unit-damage-panel';link.textContent='属性別の攻撃力・体力';
  link.addEventListener('click',()=>{selected.root.open=true;});
  outline?.prepend(link);
  return {select,mount(){
    for(const entry of panels)document.querySelector('[data-estimate-host="'+entry.form.code+'"]').append(entry.root);
  },update(){for(const entry of panels)entry.update();},updateHealth(){for(const entry of panels)entry.updateHealth();}};
}

function createEstimate(database,form,readCurrent,readOrbItems){
  const root=document.createElement('details');root.className='unit-estimate';
  root.innerHTML='<summary>属性別の攻撃力・体力</summary><div class="unit-damage-panel">'+
    '<div class="unit-damage-base"></div><div class="unit-estimate-orbs" hidden></div>'+
    '<details><summary>Lv1からの計算式</summary><div data-base-formulas></div></details>'+
    '<div class="unit-damage-results"></div><p class="unit-damage-status db-meta" role="status"></p></div>';
  const base=root.querySelector('.unit-damage-base'),orbs=root.querySelector('.unit-estimate-orbs');
  const baseFormulas=root.querySelector('[data-base-formulas]');
  const results=root.querySelector('.unit-damage-results'),status=root.querySelector('.unit-damage-status');
  const icon=key=>propertyIconHtml(database,key,labels[key]??database.targets.find(target=>target.key===key)?.label??key,18,false);
  const keyOf=current=>JSON.stringify([current.growthKey,current.calculate(form).stats.level]);
  let active,rendered,raw;

  function showBase(profile){
    const {hp,attack,level}=profile.stats;
    const group=(...metrics)=>'<span class="unit-damage-metric-group">'+metrics.join('')+'</span>';
    base.innerHTML='<div class="unit-damage-metrics"><strong>Lv'+level+'</strong>'+
      (raw?group(metric('Lv1体力',raw.hp),metric('Lv1攻撃力',raw.attack)):'')+
      group(metric('補正後の体力',hp),metric('補正後の攻撃力',attack))+'</div>';
  }

  function showEstimates(profile,{stats,base:ordinary,rows,orbStage},items){
    const {hp,attacks,attack}=profile.stats, hitCount=attacks.length;
    raw={hp:stats[0].base,attack:sum(stats.slice(1,1+hitCount).map(trace=>trace.base))};
    showBase(profile);
    const art=item=>'<span class="unit-estimate-orb-art" role="img" aria-label="'+escapeHtml(item.name)+'" title="'+escapeHtml(item.name)+'">'+detailOrbArt(database,item,19)+'</span>';
    const orbIcon=(keys=[],kind)=>step=>{
      const types={5:[orbStage],8:[18],17:[10],21:[0],24:[1],30:[2,4],23:[{wave:6,surge:23,blast:25}[kind]],37:kind==='death'?[5]:[]}[step.effect];
      return types?items.filter(({equipment})=>types.includes(equipment.content)&&
        (equipment.content>4||keys.includes(orbTraits[equipment.attribute]))).map(art).join(''):'';
    };
    const stageNames={9:'レジェンド',16:'真レジェンド'};
    orbs.hidden=!items.length;
    orbs.innerHTML=items.length?'<strong>本能玉</strong> '+items.map(item=>{
      const {content,value}=item.equipment, stage=stageNames[content];
      const rate=(value,base=100)=>ratio.format(value/base);
      const multiplier=stage?stage+(content===orbStage?'発動':'')+' / 体力＋'+value[0]+'% / 攻撃＋'+value[1]+'%':{
        0:()=> 'Lv1攻撃力×'+rate(value[0])+'を加算',
        1:()=> '被ダメージ×'+rate(100-value[0]),
        2:()=> '攻撃倍率＋'+rate(value[0],1000)+' / 被ダメージ×'+rate(100-value[1]),
        3:()=> '攻撃倍率＋'+rate(value[0],300),
        4:()=> '被ダメージ×'+rate(100-value[0]),
        6:()=> '波動ダメージ×'+rate(100-value[0]),
        10:()=> '超生命体に攻撃×'+rate(value[0])+' / 被ダメージ×'+rate(value[1]),
        18:()=> '撃破後に攻撃×'+rate(100+value[0]),
        23:()=> '烈波ダメージ×'+rate(100-value[0]),
        25:()=> '爆波ダメージ×'+rate(100-value[0]),
      }[content]?.();
      return '<span class="unit-formula-effect">'+art(item)+(multiplier?'（'+multiplier+'）':'')+'</span>';
    }).join(' '):'';
    const hitLabel=index=>hitCount>1?'第'+(index+1)+'撃':'攻撃力';
    const attackMetric=(label,values)=>metric(label,sum(values),
      hitCount>1?' <span class="unit-estimate-hits">('+values.slice(0,hitCount).join(', ')+')</span>':'');
    const attackFormulas=(outgoing,showOrb)=>outgoing.slice(0,hitCount).map((trace,index)=>
      trace.base||trace.steps.length?damageFormulaHtml(database,hitLabel(index),trace,showOrb):'').join('');
    baseFormulas.innerHTML=damageFormulaHtml(database,'体力',stats[0],orbIcon())+attackFormulas(stats.slice(1),orbIcon());
    const open=new Set([...results.querySelectorAll('details[data-keys][open]')].map(detail=>detail.dataset.keys));
    const entries=sum(ordinary.attacks)!==attack||ordinary.defense.length||ordinary.secondary.length||ordinary.resistance.some(hasResistance)?[ordinary,...rows]:rows;
    results.innerHTML=entries.length?'<ul class="unit-estimate-list">'+entries.map(row=>{
      const key=row.keys.join('+'),showOrb=orbIcon(row.keys);
      const target=row.keys.length?row.keys.map(icon).join('<span aria-hidden="true">＋</span>'):'基本';
      const totalAttack=sum(row.attacks),health=effectiveHealth(hp,row.defense);
      const attackFactors=damageFactorsHtml(database,row.outgoing.flatMap(trace=>trace.steps),showOrb);
      const defenseFactors=health==null?'':damageFactorsHtml(database,row.defense,showOrb);
      const totals=(label,factors,total)=>'<span class="unit-estimate-value">'+label+' '+(factors?factors+' → ':'')+'<strong>'+total+'</strong></span>';
      const variants=row.secondary.map(effect=>{
        const extraOrb=orbIcon(row.keys,effect.label==='死亡時'?'death':effect.key);
        return '<section><h4>'+icon(effect.key)+' '+escapeHtml(effect.label)+' '+attackMetric('追加攻撃力',effect.attacks)+
          (effect.probability?' <small>発動 '+effect.probability+'%</small>':'')+
          (effect.hits>1?' <small>1回分 / 最大'+effect.hits+'回</small>':'')+'</h4>'+
          '<div class="unit-estimate-formulas">'+attackFormulas(effect.outgoing,extraOrb)+'</div></section>';
      }).join('')+row.resistance.filter(hasResistance).map(effect=>{
        const resist=effectiveHealth(hp,effect.defense),resistOrb=orbIcon(row.keys,effect.key);
        return '<section><h4>'+icon(effect.key)+' '+metric('体力',resist)+' '+damageFactorsHtml(database,effect.defense,resistOrb)+'</h4>'+
          defenseFormulaHtml(database,hp,effect.defense,resist,resistOrb)+'</section>';
      }).join('');
      return '<li><details data-keys="'+key+'"'+(open.has(key)?' open':'')+'><summary><span class="unit-estimate-target">'+target+'</span>'+
        '<span class="unit-estimate-lines"><span class="unit-estimate-factors">'+
        totals('攻撃',attackFactors,attack?ratio.format(totalAttack/attack)+'倍':'—')+
        totals(defenseFactors?'被ダメージ補正':'体力',defenseFactors,health==null||!hp?'—':ratio.format(health/hp)+'倍')+'</span>'+
        '<span class="unit-estimate-results">'+attackMetric('攻撃力',row.attacks)+metric('体力',health)+'</span></span></summary>'+
        '<div class="unit-estimate-detail"><div class="unit-estimate-formulas">'+attackFormulas(row.outgoing,showOrb)+defenseFormulaHtml(database,hp,row.defense,health,showOrb)+'</div>'+
        (variants?'<div class="unit-estimate-secondary">'+variants+'</div>':'')+'</div></details></li>';
    }).join('')+'</ul>':'<p class="db-meta">属性による攻撃力・体力の補正なし</p>';
  }

  function updateHealth(){
    const current=readCurrent();
    if(root.open&&current)showBase(current.calculate(form));
  }
  async function update(){
    const current=readCurrent();
    if(!root.open||!current)return;
    const key=keyOf(current);
    if((active?.key===key&&!active.controller.signal.aborted)||rendered===key)return;
    active?.controller.abort();
    const controller=new AbortController();
    active={key,controller};
    updateHealth();
    status.textContent='';
    results.setAttribute('aria-busy','true');
    try{
      const estimates=await current.estimates(form,controller.signal);
      const items=(await readOrbItems(estimates.orbs))??[];
      if(controller.signal.aborted||keyOf(readCurrent())!==key)return;
      showEstimates(current.calculate(form),estimates,items);
      rendered=key;
    }catch(error){
      if(!controller.signal.aborted)status.textContent=error.message;
    }finally{
      if(active?.controller===controller){active=null;results.removeAttribute('aria-busy');}
    }
  }
  root.addEventListener('toggle',()=>{if(root.open)update();else active?.controller.abort();});
  return {form,root,update,updateHealth};
}

function effectiveHealth(hp,steps){
  let numerator=BigInt(hp),denominator=1n;
  for(const step of steps){
    numerator*=BigInt(step.denominator);
    denominator*=BigInt(step.numerator);
  }
  return denominator>0n?Number((numerator+denominator/2n)/denominator):null;
}
