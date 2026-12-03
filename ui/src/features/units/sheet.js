import {abilityIconHtml,escapeHtml,formatNumber,formatTime,propertyIconHtml,imageHtml,rarityIconHtml,abilitiesHtml} from './view.js';
const cells=(label,value)=>'<th scope="row">'+label+'</th><td class="unit-value">'+escapeHtml(value)+'</td>';
export const unitInformationRow=(label,html,extra=false)=>'<tr'+(extra?' class="unit-extra"':'')+'><th scope="row">'+label+'</th><td colspan="5" class="unit-information">'+html+'</td></tr>';
const information=unitInformationRow;
const attackShare=new Intl.NumberFormat('ja-JP',{style:'percent',maximumFractionDigits:1});
function attackDetails(form,stats,time,detail){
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
    const immune=resistance>=100||(resistance==null&&key.endsWith('-immune'));
    const resist=!immune&&(resistance>0||key.endsWith('-resist'));
    const name=resist?label.replace(/無効$/,'耐性'):label;
    const values=[];
    if(resist&&resistance>0)values.push(resistance+'%カット');
    if(probability!=null)values.push('発動'+probability+'%');
    if(duration>0)values.push(formatTime(duration,seconds));
    if(level!=null)values.push('Lv'+level);
    if(percent!=null)values.push(percent+'%');
    if(health!=null)values.push('体力'+health+'%以下');
    if(power!=null)values.push('攻撃力×'+power/100);
    if(range?.length)values.push('範囲 '+range.join('〜'));
    if(ability.effectBonus)values.push('距離+'+ability.effectBonus+'%');
    if(ability.support==='unsupported'&&ability.value!=null)values.push('原本値 '+ability.value);
    const text=escapeHtml(name)+(values.length?'<span class="unit-ability-values">（'+escapeHtml(values.join('・'))+'）</span>':'');
    const content=key==='spirit'?'<a href="/pages/unit-detail/?id='+ability.unitId+'">'+text+'</a>':text;
    groups[immune?'無効':resist?'耐性':'特性'].push('<li>'+abilityIconHtml(database,ability,seconds)+'<span>'+content+'</span></li>');
  }
  return Object.entries(groups).map(([label,items])=>items.length?
    information(label,'<ul class="unit-abilities unit-ability-list">'+items.join('')+'</ul>'):'').join('')||
    information('特性','なし');
}
// 表の構造・画像・特性の描画は詳細ページと編成で共用する。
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
  return '<table class="unit-sheet" id="unit-sheet-'+form.code+'"><colgroup><col><col><col><col><col><col></colgroup>'+
    (showLevel?'<thead><tr class="unit-sheet-level-row"><td colspan="6" id="unit-sheet-level"></td></tr></thead>':'')+'<tbody>'+
    '<tr><th class="unit-id">'+String(unit.id).padStart(3,'0')+'-'+(form.index+1)+'</th><th colspan="3" class="unit-form-name"><h2>'+escapeHtml(form.name)+'</h2></th>'+
    '<td colspan="2">'+(detail?'<span class="unit-rarity-label">レアリティ</span> ':'')+rarity+'</td></tr>'+
    '<tr>'+(detail?'<th scope="row" class="unit-attack-trait-label">攻撃特性</th>':'')+
    '<td '+(detail?'':'colspan="2" ')+'rowspan="3" class="unit-portrait">'+portrait+'</td>'+
    cells('体力',formatNumber(stats.hp))+cells('KB',formatNumber(stats.knockbacks))+'</tr>'+
    '<tr>'+(detail?'<td rowspan="2" class="unit-attack-traits">'+attackTraits+'</td>':'')+
    cells('攻撃力',formatNumber(stats.attack))+cells('速度',formatNumber(stats.speed))+'</tr>'+
    '<tr>'+cells('DPS',formatNumber(stats.dps))+cells(castle?'射程/城感知':'射程',range)+'</tr>'+
    '<tr>'+cells('コスト',formatNumber(stats.cost))+cells('攻撃頻度',time(stats.attackCycle))+cells('攻撃発生',time(stats.foreswing))+'</tr>'+
    '<tr>'+cells('再生産',time(stats.respawn))+cells('待機時間',time(detail?stats.wait:stats.attackCycle==null?null:stats.attackCycle-form.foreswings.at(-1)))+cells('攻撃後',time(stats.backswing))+'</tr>'+
    (form.targets.length?information('対象',form.targets.map(key=>propertyIconHtml(database,key,database.targets.find(target=>target.key===key)?.label||key)).join(' ')):'')+
    (detail?abilityRows(database,abilities,settings.seconds):
      information('攻撃特性',attackTraits)+information('特性',normalAbilities?'<ul class="unit-abilities">'+normalAbilities+'</ul>':'なし'))+
    (showRanges?information('攻撃範囲',escapeHtml(form.ranges.map(range=>range.join('〜')).join(' / '))):'')+
    (multiple?information('連続攻撃',attackDetails(form,stats,time,detail)):'')+
    (detail&&stats.attackWait!=null?information('攻撃待機',escapeHtml(time(stats.attackWait)),true):'')+extraRows+'</tbody></table>';
}
