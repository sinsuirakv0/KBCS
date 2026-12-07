import {abilityGroup,abilityIconHtml,escapeHtml,formatNumber,formatTime,propertyIconHtml,imageHtml,rarityIconHtml,abilitiesHtml} from './view.js';
import {statInfo} from '../../shared/browser/stat-help.js';
export const unitStatHelp={
  体力:'合計Lv、お宝、にゃんコンボ、本能などを反映した最大体力です。',
  攻撃力:'各段のダメージを合計した攻撃力です。相手の属性に応じる特性はダメージ計算で反映します。',
  DPS:'攻撃1周期あたりの全段の攻撃力を、1秒あたりに換算した値です。総攻撃力 × 30 ÷ 攻撃頻度（F）で計算します。',
  KB:'最大体力から撃破までのノックバック回数です。撃破時の1回を含みます。',
  速度:'移動速度です。',
  射程:'攻撃を始める相手との距離です。実際にダメージが届く距離は攻撃範囲で確認できます。',
  '射程/城感知':'左が敵を感知する距離、右が城を感知する距離です。攻撃が当たる範囲は連続攻撃または攻撃範囲欄で確認できます。',
  コスト:'現在の章や生産条件で1体を出すのに必要なお金です。',
  攻撃頻度:'攻撃開始から次の攻撃開始までの周期です。最終段の発生＋攻撃待機と、攻撃モーションの長さのうち長い方です。',
  攻撃発生:'攻撃を始めてから最初の一撃が発生するまでの時間です。連続攻撃欄には全段の発生を表示します。',
  再生産:'現在の研究力・お宝・本能などを反映した、生産後に次の1体を出せるまでの時間です。',
  待機時間:'攻撃モーションが終わってから次の攻撃開始までの間です。JDBのWaitに合わせ、攻撃頻度 − モーション長 ＋ 1Fで表示します。',
  攻撃後:'最後の一撃が出てから攻撃モーションが終わるまでの長さです。モーション長 − 最終段の発生で求めます。',
  攻撃待機:'最終段の発生を起点に、再攻撃までの周期の下限を決める値です。bc-eventの待機に合わせ、本能反映後の攻撃間隔から1Fを引きます。',
};
export const unitInformationRow=(label,html,extra=false)=>'<tr'+(extra?' class="unit-extra"':'')+'><th scope="row">'+label+'</th><td colspan="5" class="unit-information">'+html+'</td></tr>';
const information=unitInformationRow;
const attackShare=new Intl.NumberFormat('ja-JP',{style:'percent',maximumFractionDigits:1});
export function attackDetails(form,stats,time,detail){
  const entries=stats.attacks.map((damage,index)=>{
    const range=form.hitRanges?.[index],ability=form.abilityHits?.[index];
    const share=detail&&stats.attack>0?' ('+attackShare.format(damage/stats.attack)+')':'';
    const fields=[formatNumber(damage)+share,'発生 '+time(form.foreswings[index]),...(range?['範囲 '+range.join('〜')]:[]),...(ability==null?[]:['攻撃時の特性 '+(ability?'有効':'無効')])];
    return '<li>'+escapeHtml(fields.join(' / '))+'</li>';
  });
  return '<ol class="unit-hit-details">'+entries.join('')+'</ol>';
}
function abilityRows(database,abilities,seconds){
  const groups={特性:[],耐性:[],無効:[]};
  for(const ability of abilities){
    const {key,label,resistance,probability,duration,level,percent,health,power,range}=ability;
    const group=abilityGroup(ability),resist=group==='耐性';
    const name=resist?label.replace(/無効$/,'耐性'):label;
    const values=[];
    if(resist&&resistance>0)values.push(resistance+'%カット');
    if(probability!=null)values.push('発動'+probability+'%');
    if(duration>0)values.push(formatTime(duration,seconds));
    if(level!=null)values.push('Lv'+level);
    if(percent!=null&&key!=='weaken')values.push(percent+'%');
    if(health!=null)values.push('体力'+health+'%以下');
    if(range?.length)values.push('範囲 '+range.join('〜'));
    if(ability.effectBonus)values.push('距離+'+ability.effectBonus+'%');
    if(ability.support==='unsupported'&&ability.value!=null)values.push('原本値 '+ability.value);
    const factors=traitMultipliers(ability);
    if(factors.length)values.push(factors.join(' / '));
    const text=escapeHtml(name)+(values.length?'<span class="unit-ability-values">（'+escapeHtml(values.join('・'))+'）</span>':'');
    const content=key==='spirit'?'<a href="/pages/unit-detail/?id='+ability.unitId+'">'+text+'</a>':text;
    groups[group].push('<li>'+abilityIconHtml(database,ability,seconds)+'<span>'+content+'</span></li>');
  }
  return Object.entries(groups).map(([label,items])=>items.length?
    information(label,'<ul class="unit-abilities unit-ability-list">'+items.join('')+'</ul>'):'').join('')||
    information('特性','なし');
}

const traitFactors={
  strong:['1.5〜1.8','2〜2.5'],resistant:[null,'4〜5'],'super-resistant':[null,'6〜7'],
  massive:['3〜4'],extreme:['5〜6'],castle:['4'],'witch-killer':['5','10'],'eva-killer':['5','5'],
  colossus:['1.6','約1.43'],behemoth:['2.5','約1.67'],sage:['1.2','2'],critical:['2'],
};
const factorNumber=new Intl.NumberFormat('ja-JP',{maximumFractionDigits:2});
function traitMultipliers({key,power,resistance,percent,support}){
  if(support==='unsupported')return [];
  const [attack,health]=traitFactors[key]??[];
  const factors=[];
  if(attack||power!=null)factors.push('攻撃'+(attack??factorNumber.format(power/100))+'倍');
  if(health)factors.push('体力'+health+'倍');
  if(key==='weaken'&&percent!=null)factors.push('相手の攻撃'+factorNumber.format(percent/100)+'倍');
  if(['wave-immune','surge-immune','blast-immune','toxic-immune'].includes(key)&&resistance>0&&resistance<100)
    factors.push('体力'+factorNumber.format(100/(100-resistance))+'倍');
  return factors;
}
// 表の構造・画像・特性の描画は詳細ページと編成で共用する。
export function unitAttackProfile(portrait,traits){
  return '<table class="data-sheet unit-attack-profile" aria-label="攻撃特性とキャラアイコン"><colgroup><col><col></colgroup><tbody>'+
    '<tr><th scope="col" class="unit-attack-trait-label">攻撃特性</th><td rowspan="2" class="unit-portrait">'+portrait+'</td></tr>'+
    '<tr><td class="unit-attack-traits">'+traits+'</td></tr></tbody></table>';
}

export function unitStatBlock(name,entries,help={}){
  const rows=entries.map(([label,value])=>'<tr><th scope="row">'+label+'</th><td class="unit-value">'+
    '<span class="unit-stat-value">'+escapeHtml(value)+'</span>'+
    (value!=='—'&&help[label]?statInfo(label):'')+'</td></tr>');
  return '<table class="data-sheet unit-stat-block" aria-label="'+name+'"><tbody>'+rows.join('')+'</tbody></table>';
}

export function unitPrimaryRow(profile,base,attack){
  return '<tr><td colspan="6" class="unit-primary-cell"><div class="unit-primary-frame"><div class="unit-primary">'+
    profile+base+attack+'</div></div></td></tr>';
}

export function unitSheetHtml(database,unit,profile,settings,extraRows='',{detail=false,showLevel=false}={}){
  const form=profile.form;
  const stats=profile.stats,time=value=>formatTime(value,settings.seconds);
  const traits=new Set(['omni','long-range','multi-hit']);
  const abilities=form.abilities.filter(ability=>!traits.has(ability.key));
  const attackTraits='<ul class="unit-abilities"><li>'+propertyIconHtml(database,form.attackType==='範囲'?'area':'single',form.attackType)+'</li>'+
    abilitiesHtml(database,form.abilities.filter(ability=>traits.has(ability.key)),settings.seconds)+
    (stats.attacks.length>1?'<li>連続攻撃 '+stats.attacks.length+'回</li>':'')+'</ul>';
  const normalAbilities=detail?'':abilitiesHtml(database,abilities,settings.seconds);
  const rarity=rarityIconHtml(database,unit)+(unit.isSpirit?'・精霊':'');
  const portrait=imageHtml(database,form,56,43);
  const multiple=stats.attacks.length>1;
  const showRanges=form.ranges.length&&!(detail&&multiple&&form.hitRanges?.slice(0,stats.attacks.length).some(Boolean));
  const castle=detail&&Number.isFinite(form.castleRange)&&form.castleRange!==form.range&&form.castleRange!==stats.range;
  const range=formatNumber(stats.range)+(castle?'/'+formatNumber(form.castleRange):'');
  const help=detail?unitStatHelp:undefined;
  const wait=detail?stats.wait:stats.attackCycle==null?null:stats.attackCycle-form.foreswings.at(-1);
  const primary=unitPrimaryRow(unitAttackProfile(portrait,attackTraits),
    unitStatBlock('基本性能',[
      ['体力',formatNumber(stats.hp)],['攻撃力',formatNumber(stats.attack)],['DPS',formatNumber(stats.dps)],
      [castle?'射程/城感知':'射程',range],['KB',formatNumber(stats.knockbacks)],['速度',formatNumber(stats.speed)],
    ],help),
    unitStatBlock('攻撃・生産',[
      ['攻撃頻度',time(stats.attackCycle)],['攻撃発生',time(stats.foreswing)],['攻撃後',time(stats.backswing)],
      ['待機時間',time(wait)],['コスト',formatNumber(stats.cost)],['再生産',time(stats.respawn)],
    ],help));
  return '<table class="unit-sheet unit-detail-sheet" aria-label="'+escapeHtml(form.name)+'のステータス" id="unit-sheet-'+form.code+'"><colgroup><col><col><col><col><col><col></colgroup>'+
    (showLevel?'<thead><tr class="unit-sheet-level-row"><td colspan="6" id="unit-sheet-level"></td></tr></thead>':'')+'<tbody>'+
    '<tr><th class="unit-id">'+String(unit.id).padStart(3,'0')+'-'+(form.index+1)+'</th><th colspan="3" class="unit-form-name"><h2>'+escapeHtml(form.name)+'</h2></th>'+
    '<td colspan="2">'+(detail?'<span class="unit-rarity-label">レアリティ</span> ':'')+rarity+'</td></tr>'+
    primary+
    (form.targets.length?information('対象',form.targets.map(key=>propertyIconHtml(database,key,database.targets.find(target=>target.key===key)?.label||key)).join(' ')):'')+
    (detail?abilityRows(database,abilities,settings.seconds):
      information('特性',normalAbilities?'<ul class="unit-abilities">'+normalAbilities+'</ul>':'なし'))+
    (showRanges?information('攻撃範囲',escapeHtml(form.ranges.map(range=>range.join('〜')).join(' / '))):'')+
    (multiple?information('連続攻撃',attackDetails(form,stats,time,detail)):'')+
    (detail&&stats.attackWait!=null?information('攻撃待機',escapeHtml(time(stats.attackWait))+statInfo('攻撃待機'),true):'')+extraRows+'</tbody></table>';
}
