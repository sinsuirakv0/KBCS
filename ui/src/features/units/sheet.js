import {abilityIconHtml,escapeHtml,formatNumber,formatTime,propertyIconHtml,imageHtml,rarityIconHtml,abilitiesHtml} from './view.js';
const cells=(label,value)=>'<th scope="row">'+label+'</th><td class="unit-value">'+escapeHtml(value)+'</td>';
export const unitInformationRow=(label,html,extra=false)=>'<tr'+(extra?' class="unit-extra"':'')+'><th scope="row">'+label+'</th><td colspan="5" class="unit-information">'+html+'</td></tr>';
const information=unitInformationRow;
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
  return '<table class="unit-sheet" id="unit-sheet-'+form.code+'"><colgroup><col><col><col><col><col><col></colgroup><tbody>'+
    (showLevel?'<tr class="unit-sheet-level-row"><td colspan="6" id="unit-sheet-level"></td></tr>':'')+
    '<tr><th class="unit-id">'+String(unit.id).padStart(3,'0')+'-'+(form.index+1)+'</th><th colspan="3" class="unit-form-name"><h2>'+escapeHtml(form.name)+'</h2></th>'+
    (detail?'<td colspan="2"><div class="unit-rarity"><button type="button" data-capture="unit-sheet-'+form.code+'">画像保存</button>'+
      '<div><span class="unit-rarity-label">レアリティ</span> '+rarity+'</div></div></td>':'<td colspan="2">'+rarity+'</td>')+'</tr>'+
    '<tr>'+(detail?'<th scope="row" class="unit-attack-trait-label">攻撃特性</th>':'')+
    '<td '+(detail?'':'colspan="2" ')+'rowspan="3" class="unit-portrait">'+portrait+'</td>'+
    cells('体力',formatNumber(stats.hp))+cells('KB',formatNumber(stats.knockbacks))+'</tr>'+
    '<tr>'+(detail?'<td rowspan="2" class="unit-attack-traits">'+attackTraits+'</td>':'')+
    cells('攻撃力',formatNumber(stats.attack))+cells('速度',formatNumber(stats.speed))+'</tr>'+
    '<tr>'+cells('DPS',formatNumber(stats.dps))+cells('射程',formatNumber(stats.range))+'</tr>'+
    '<tr>'+cells('コスト',formatNumber(stats.cost))+cells('攻撃頻度',time(stats.attackCycle))+cells('攻撃発生',time(stats.foreswing))+'</tr>'+
    '<tr>'+cells('再生産',time(stats.respawn))+cells('待機時間',time(stats.attackCycle==null?null:stats.attackCycle-form.foreswings.at(-1)))+cells('攻撃後',time(stats.backswing))+'</tr>'+
    (form.targets.length?information('対象',form.targets.map(key=>propertyIconHtml(database,key,database.targets.find(target=>target.key===key)?.label||key)).join(' ')):'')+
    (detail?abilityRows(database,abilities,settings.seconds):
      information('攻撃特性',attackTraits)+information('特性',normalAbilities?'<ul class="unit-abilities">'+normalAbilities+'</ul>':'なし'))+
    (form.ranges.length?information('攻撃範囲',escapeHtml(form.ranges.map(range=>range.join('〜')).join(' / '))):'')+
    (stats.attacks.length>1?information('連続攻撃',stats.attacks.map((attack,index)=>escapeHtml(formatNumber(attack)+'（発生 '+time(form.foreswings[index])+'）')).join(' / ')):'')+extraRows+'</tbody></table>';
}
