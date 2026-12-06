import {escapeHtml,formatNumber,formatTime,propertyIconHtml} from '../../shared/game/database-view.js';
import {statInfo} from '../../shared/browser/stat-help.js';
import {attackDetails,unitInformationRow,unitStatHelp} from '../units/sheet.js';
import {abilityGroup} from '../units/view.js';
import {enemyDetailUrl} from '../../shared/game/enemy-stats.js';

import {enemyImageHtml,enemyAttributesHtml,enemyAbilitiesHtml} from '../../shared/game/enemy-view.js';
export {enemyImageHtml,enemyAttributesHtml,enemyAbilitiesHtml};


export const enemyStatHelp={
  ...unitStatHelp,
  体力:'原本の体力に体力倍率・冠倍率・クリスタルの不足分を適用した最大体力です。',
  攻撃力:'各撃のダメージの合計です。攻撃倍率・冠倍率・クリスタルと、選んだ発動条件を反映します。',
  DPS:'通常攻撃の合計 × 30 ÷ 攻撃頻度（F）です。波動などの追加攻撃は距離別ダメージで確認できます。',
  待機時間:'攻撃頻度から攻撃モーションの長さを引いて1F足した値です。',
  '射程/城感知':'左が味方キャラを感知する距離、右が味方の城を感知する距離です。',
  お金:'敵を倒したときに得るお金です。会計力のレベルとお宝を反映します。',
  回数制限:'その個体が攻撃を出せる回数です。',
  攻撃待機:'最終段の発生を起点に、再攻撃までの周期の下限を決める値です。攻撃間隔の原本値から1Fを引きます。',
};
const crystalRate=new Intl.NumberFormat('ja-JP',{maximumFractionDigits:4});

function enemyCalculation(enemy,stats,settings){
  const stage=(base,rates,selected,scale,castle=false)=>{
    const crown=castle?100:settings.nativeCrown;
    const deficit=Math.round((stats.crystal-1)*100);
    const parts=[
      'round('+formatNumber(base)+' × '+scale+'%) = '+formatNumber(rates[0]),
      ...(crown===100?[]:['trunc('+formatNumber(rates[0])+' × '+crown+'%) = '+formatNumber(rates[1])]),
      ...(deficit===0?[]:[formatNumber(rates[1])+' + trunc('+formatNumber(rates[1])+' × '+deficit+'%) = '+formatNumber(rates[2])]),
      ...(selected===rates[2]?[]:['発動条件を適用 = '+formatNumber(selected)]),
    ];
    return parts.join(' / ');
  };
  const traces=[['体力',stage(enemy.hp,stats.nativeStages.hp,stats.hp,Math.trunc(settings.health))],
    ...enemy.attacks.map((base,index)=>[enemy.attacks.length>1?'第'+(index+1)+'撃':'攻撃力',stage(
      base,stats.nativeStages.attacks[index],stats.attacks[index],Math.trunc(settings.attack),enemy.attributes.includes('base'),
    )])];
  return '<details><summary>体力・攻撃力の計算式</summary><dl class="enemy-calculation">'+traces.map(([label,line])=>
    '<div><dt>'+label+'</dt><dd>'+escapeHtml(line)+'</dd></div>').join('')+'</dl></details>';
}

export function enemySheetHtml(database,enemy,stats,settings) {
  const value=(label,text)=>'<tr><th scope="row">'+label+'</th><td class="unit-value">'+escapeHtml(text)+
    (text!=='—'&&enemyStatHelp[label]?statInfo(label):'')+'</td></tr>';
  const time=key=>formatTime(stats[key],settings.seconds);
  const attackTraits=new Set(['omni','long-range','multi-hit']);
  const multiple=stats.attacks.length>1;
  const abilityList=abilities=>enemyAbilitiesHtml(database,{...enemy,abilities},settings,stats);
  const formatGroup=items=>'<ul class="unit-abilities unit-ability-list">'+items+'</ul>';
  const properties=['特性','耐性','無効'].map(label=>{
    const group=enemy.abilities.filter(ability=>!attackTraits.has(ability.key)&&abilityGroup(ability)===label);
    return group.length?unitInformationRow(label,formatGroup(abilityList(group))):'';
  }).join('')||unitInformationRow('特性','なし');
  const traits=formatGroup('<li>'+propertyIconHtml(database,enemy.attackType==='範囲'?'area':'single',enemy.attackType)+
    '</li>'+abilityList(enemy.abilities.filter(ability=>attackTraits.has(ability.key)))+
    (multiple?'<li>連続攻撃 '+stats.attacks.length+'回</li>':''));
  const castle=enemy.castleRange!==stats.range;
  const animation=enemy.backswing==null?null:Math.max(...enemy.foreswings)+enemy.backswing;
  const wait=stats.attackCycle!=null&&animation!=null?Math.max(0,stats.attackCycle-animation+1):null;
  const block=(label,rows)=>'<table class="data-sheet enemy-stat-block" aria-label="'+label+'"><tbody>'+rows.join('')+'</tbody></table>';
  return '<table class="unit-sheet enemy-sheet" aria-label="'+escapeHtml(enemy.name)+'のステータス"><tbody>'+
    '<tr><th scope="row">ID '+enemy.id+'</th><td colspan="5" class="unit-form-name"><h2>'+escapeHtml(enemy.name)+'</h2></td></tr>'+
    '<tr><td colspan="6" class="enemy-primary-cell"><div class="enemy-primary">'+
    '<table class="enemy-attack-profile" aria-label="攻撃特性とキャラアイコン"><colgroup><col><col class="enemy-portrait-column"></colgroup><tbody>'+
    '<tr><th scope="col" class="unit-attack-trait-label">攻撃特性</th><td rowspan="2" class="unit-portrait">'+enemyImageHtml(database,enemy,54)+'</td></tr>'+
    '<tr><td class="unit-attack-traits">'+traits+'</td></tr></tbody></table>'+
    block('基本性能',[value('体力',formatNumber(stats.hp)),value('攻撃力',formatNumber(stats.attack)),value('DPS',formatNumber(stats.dps)),
      value(castle?'射程/城感知':'射程',formatNumber(stats.range)+(castle?'/'+formatNumber(enemy.castleRange):'')),
      value('KB',formatNumber(stats.knockbacks)),value('速度',formatNumber(stats.speed))])+
    block('攻撃・ドロップ',[value('攻撃頻度',time('attackCycle')),value('攻撃発生',time('foreswing')),value('攻撃後',time('backswing')),
      value('待機時間',formatTime(wait,settings.seconds)),value('お金',formatNumber(stats.drop)),value('回数制限',enemy.attackLimit<0?'無制限':formatNumber(enemy.attackLimit))])+
    '</div></td></tr>'+
    unitInformationRow('倍率','体力 '+formatNumber(Math.trunc(settings.health))+'% / 攻撃 '+formatNumber(Math.trunc(settings.attack))+'%'+
      (settings.nativeCrown!==100?' / 冠 '+formatNumber(Math.trunc(settings.nativeCrown))+'%':'')+(stats.crystal!==1?' / クリスタル補正 ×'+crystalRate.format(stats.crystal):''))+
    unitInformationRow('属性・種族',enemyAttributesHtml(database,enemy)||'なし')+properties+
    (multiple?unitInformationRow('連続攻撃',attackDetails({...enemy,hitRanges:enemy.hitRanges??enemy.ranges},stats,value=>formatTime(value,settings.seconds),true)):
      enemy.ranges.length?unitInformationRow('攻撃範囲',escapeHtml(enemy.ranges[0].join('〜'))):'')+
    unitInformationRow('攻撃待機',formatTime(Math.max(0,enemy.attackInterval-1),settings.seconds)+statInfo('攻撃待機'))+
    unitInformationRow('計算内訳',enemyCalculation(enemy,stats,settings))+
    (enemy.description?unitInformationRow('説明','<span class="unit-description">'+escapeHtml(enemy.description)+'</span>'):'')+
    unitInformationRow('リンク','<a href="/pages/enemy-motion/?id='+enemy.id+'">モーション</a>')+'</tbody></table>'+
    '<p class="db-meta enemy-settings-note">お金は会計力Lv'+settings.accountingLevel+'・お宝'+settings.accountingTreasure+
    '%を反映。お宝未補正 '+formatNumber(stats.dropWithoutTreasure)+'（基本値 '+formatNumber(enemy.drop)+'）。'+
    (enemy.attackCycle==null?'攻撃頻度・DPSの算出に必要な攻撃モーションは未収録です。':'')+'</p>';
}
export function enemyConditionControls(enemy,settings,prefix) {
  let html='';
  for(const [key,label] of [['strengthen','攻撃力アップ発動'],['critical','クリティカル発動'],['savage','渾身の一撃発動']])if(enemy.abilities.some(ability=>ability.key===key))html+='<label><input type="checkbox" id="'+prefix+key+'" data-enemy-condition="'+key+'"'+(settings[key]?' checked':'')+'>'+label+'</label>';
  return html?'<div class="db-toolbar">'+html+'</div><p class="db-meta">発動時の値を表示します。発動率による期待値ではありません。</p>':'';
}
export function enemyComparisonHtml(database,entries,seconds) {
  const metrics=[['体力','hp'],['総攻撃力','attack'],['DPS','dps'],['射程','range'],['速度','speed'],['KB','knockbacks'],['お金','drop'],['攻撃頻度','attackCycle'],['攻撃発生','foreswing'],['悪魔シールド','shield'],['バリア','barrier']];
  const abilities=['特性','耐性','無効'].map(label=>'<tr><th scope="row">'+label+'</th>'+entries.map(({enemy,settings,stats})=>{
    const group=enemy.abilities.filter(ability=>abilityGroup(ability)===label);
    return '<td>'+ (group.length?'<ul class="unit-abilities unit-ability-list">'+enemyAbilitiesHtml(database,{...enemy,abilities:group},settings,stats)+'</ul>':'—')+'</td>';
  }).join('')+'</tr>').join('');
  return '<div class="db-table-wrap enemy-comparison-scroll" role="region" aria-label="敵の比較表" tabindex="0"><table class="db-table enemy-compare-table"><thead><tr><th scope="col">項目</th>'+entries.map(({enemy,settings,stats})=>'<th scope="col"><a href="'+escapeHtml(enemyDetailUrl(enemy,settings))+'">'+enemyImageHtml(database,enemy)+escapeHtml(enemy.name)+'</a><div class="db-meta">ID '+enemy.id+' / 体力'+settings.health+'%・攻撃'+settings.attack+'%'+(stats.crystal!==1?' / お宝補正×'+crystalRate.format(stats.crystal):'')+'</div><div class="db-meta">'+[['strengthen','攻撃力アップ発動'],['critical','クリティカル発動'],['savage','渾身の一撃発動']].filter(([key])=>settings[key]&&enemy.abilities.some(ability=>ability.key===key)).map(([,label])=>label).join(' / ')+'</div></th>').join('')+'</tr></thead><tbody>'+metrics.map(([label,key])=>'<tr><th scope="row">'+label+'</th>'+entries.map(({stats})=>'<td>'+(['attackCycle','foreswing'].includes(key)?formatTime(stats[key],seconds):formatNumber(stats[key]))+'</td>').join('')+'</tr>').join('')+abilities+'</tbody></table></div>';
}
export function enemyRadarHtml(entries) {
  const metrics=[['体力','hp'],['攻撃力','attack'],['DPS','dps'],['射程','range'],['速度','speed'],['KB','knockbacks']],point=(index,value)=>{
    const angle=index*Math.PI/3-Math.PI/2;return [160+Math.cos(angle)*value,145+Math.sin(angle)*value];
  };
  const maxima=metrics.map(([,key])=>Math.max(1,...entries.map(entry=>entry.stats[key]||0)));
  const polygon=radius=>metrics.map((_,index)=>point(index,radius).join(',')).join(' ');
  return '<svg class="enemy-chart" viewBox="0 0 320 290" role="img" aria-label="敵のステータス比較。各軸は比較中の最大値を100%として表示。"><title>敵のステータス比較</title>'+[.25,.5,.75,1].map(rate=>'<polygon class="grid" points="'+polygon(100*rate)+'"/>').join('')+
    metrics.map(([label],index)=>{const [x,y]=point(index,123);return '<text x="'+x+'" y="'+y+'" text-anchor="middle" dominant-baseline="middle">'+label+'</text>';}).join('')+
    entries.map(({stats},series)=>'<polygon class="series-'+series+'" points="'+metrics.map(([,key],index)=>point(index,100*(stats[key]||0)/maxima[index]).join(',')).join(' ')+'"/>').join('')+'</svg>'+
    '<p class="db-meta">各軸は比較中の最大値を100%として表示。実数値は表で確認できます。</p>';
}
