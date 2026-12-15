import {escapeHtml,formatNumber,formatTime,orbIconHtml,atlasImageHtml,propertyIconHtml,iconChoiceHtml,propertyIconSvgHtml,bindIconHints,abilityIconHtml,abilityText,interferenceText} from "../../shared/game/database-view.js";
export {escapeHtml,formatNumber,formatTime,orbIconHtml,atlasImageHtml,propertyIconHtml,iconChoiceHtml,propertyIconSvgHtml,bindIconHints,abilityIconHtml,abilityText,interferenceText};
import { calculateUnitStats, rarityNames, unitDetailUrl } from "../../shared/game/unit-stats.js";

import {unitImageUrl,imageHtml,handleUnitImages} from '../../shared/game/unit-view.js';
export {unitImageUrl,imageHtml,handleUnitImages};

export function rarityIconHtml(database,unit,size=42) {return propertyIconHtml(database,'rarity-'+unit.rarity,rarityName(unit),size);}

export function abilityGroup({key,resistance}){
  if(resistance>=100||(resistance==null&&key.endsWith('-immune')))return '無効';
  return resistance>0||key.endsWith('-resist')?'耐性':'特性';
}

export function abilitiesHtml(database, abilities, seconds) {
  return abilities.filter(ability => ability.key !== "multi-hit").map(ability => {
    if(ability.support==='unsupported'){
      const icon=database.propertyAtlas?.icons?.[ability.key]||database.propertyImages?.[ability.key]?abilityIconHtml(database,ability,seconds):'';
      return '<li>'+icon+'<span>'+escapeHtml(abilityText(ability,seconds))+'</span></li>';
    }
    const values = [];
    if (ability.key === "interference-up") values.push(interferenceText(ability));
    if (ability.probability > 0) values.push(ability.probability + "%");
    if (ability.duration > 0) values.push(formatTime(ability.duration, seconds));
    if (ability.level != null) values.push("Lv" + ability.level);
    if (ability.health != null) values.push(ability.health + "%↓ 倍率×" + (ability.power / 100));
    else if (ability.power != null) values.push("倍率×" + (ability.power / 100));
    if (ability.percent != null) values.push(ability.percent + "%");
    if (ability.effectBonus) values.push("距離+" + ability.effectBonus + "%");
    if (ability.resistance > 0 && ability.resistance < 100) values.push(ability.resistance + "%");
    const icon = abilityIconHtml(database, ability, seconds);
    const content = ability.key === "spirit" ? '<a href="/pages/unit-detail/?id=' + ability.unitId + '" aria-label="精霊召喚：ID ' + ability.unitId + 'の詳細">' + icon + '<span>ID ' + ability.unitId + '</span></a>' : icon;
    return '<li>' + content + (values.length ? '<span>' + escapeHtml(values.join(" / ")) + '</span>' : '') + '</li>';
  }).join("");
}

export function comparisonHtml(database, entries, settings, {formChanges=false}={}) {
  const rows = entries.map(({ unit, form, stats,detailUrl }) => ({ unit, form,detailUrl, stats: stats || calculateUnitStats(unit, form, database.growth[unit.growth], settings) }));
  const labels = [["体力", "hp"], ["攻撃力", "attack"], ["DPS", "dps"], ["射程", "range"], ["コスト", "cost"], ["KB", "knockbacks"], ["速度", "speed"], ["再生産", "respawn"], ["攻撃頻度", "attackCycle"], ["攻撃発生", "foreswing"]];
  if(formChanges)labels.push(['攻撃後','backswing'],['待機時間','wait']);
  return '<table class="db-table"><thead><tr><th scope="col">項目</th>' + rows.map(row => '<th scope="col" class="db-name"><a href="' + escapeHtml(row.detailUrl||unitDetailUrl(row.unit, row.form, settings)) + '">' + (formChanges?imageHtml(database,row.form,46,35):'') + escapeHtml(row.form.name) + '</a><span class="db-meta"> Lv' + row.stats.level + '</span></th>').join("") + '</tr></thead><tbody>' + labels.map(([label, key]) => '<tr><th scope="row">' + label + '</th>' + rows.map(row => '<td>' + (["respawn", "attackCycle", "foreswing", "backswing", "wait"].includes(key) ? formatTime(row.stats[key], settings.seconds) : formatNumber(row.stats[key])) + '</td>').join("") + '</tr>').join("") + (formChanges?comparisonAbilities(database,rows,settings.seconds):'') + '</tbody></table>';
}

function comparisonAbilities(database,rows,seconds){
  const traits=rows.map(({form})=>new Map(form.abilities.map(ability=>[ability.key,ability])));
  const targets=rows.map(({form})=>form.targets.join(','));
  const tag=(kind,label)=>' <span class="unit-comparison-tag" data-change="'+kind+'">'+label+'</span>';
  const targetsRow='<tr><th scope="row">対象</th>'+rows.map(({form},index)=>'<td class="unit-comparison-ability">'+
    (form.targets.map(key=>propertyIconHtml(database,key,database.targets.find(target=>target.key===key)?.label??key,17,false)).join('')||'—')+
    (index>0&&targets[index]!==targets[index-1]?tag('changed','変更'):'')+'</td>').join('')+'</tr>';
  const columns=traits.map((current,index)=>{
    const previous=traits[index-1], groups={特性:[],耐性:[],無効:[]};
    const entry=(ability,change)=>{
      const {key}=ability,group=abilityGroup(ability);
      const iconKey=group==='耐性'?key.replace(/-immune$/,'-resist'):key;
      const artwork=database.propertyAtlas?.icons?.[iconKey]||database.propertyImages?.[iconKey]?abilityIconHtml(database,ability,seconds,17):'';
      groups[group].push('<li>'+artwork+'<span>'+escapeHtml(abilityText(ability,seconds))+change+'</span></li>');
    };
    for(const [key,ability] of current){
      const prev=previous?.get(key);
      const change=!previous?'':!prev?tag('added','追加'):
        abilityText(ability,false)!==abilityText(prev,false)?tag('changed','変更'):'';
      entry(ability,change);
    }
    for(const [key,ability] of previous??[])if(!current.has(key))entry(ability,tag('removed','削除'));
    return groups;
  });
  return targetsRow+['特性','耐性','無効'].map(label=>{
    if(!columns.some(column=>column[label].length))return '';
    return '<tr><th scope="row">'+label+'</th>'+columns.map(column=>'<td class="unit-comparison-ability">'+
      (column[label].length?'<ul class="unit-comparison-abilities">'+column[label].join('')+'</ul>':'—')+'</td>').join('')+'</tr>';
  }).join('');
}

export function rarityName(unit) { return rarityNames[unit.rarity] || "分類未登録"; }
