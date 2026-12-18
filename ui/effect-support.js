import {pictureBookTalentHtml,isUnknownColumn,unknownColumnsHtml} from './picture-book.js';
import {escapeHtml,abilityIconHtml,abilityText} from './src/shared/game/database-view.js';

export const isUnsupported = effect => effect?.support === 'unsupported';
export const unsupportedEffect = 'この効果は現在のKenkou Battle Cats Simulatorでは未実装です。今後のKenkou Battle Cats Simulatorのアップデートをお待ちください。';
export const partialCalculation = '未実装または未検証の効果が含まれるため、計算結果が本家と異なる可能性があります。';
export const talentMaximum = talent => Number.isInteger(talent.comboUnlock) ? 1 : talent.maxLevel;
export const comboAvailable = (combo, slots = []) => !isUnsupported(combo) && (combo.active !== false ||
  (combo.unlock || []).some(unlock => slots.some(member => member?.unitId === unlock.unitId &&
    member.level + member.plus >= unlock.minimumLevel && member.talents[unlock.talentIndex] > 0)));

export function battlePrecisionReasons(issues,{dataVersion,calculationVersion,rules,combos}){
  const subjects={talent:'本能ID',equipment:'本能玉の効果ID',equipmentSlot:'本能玉スロットの解放条件ID',unitColumn:'味方キャラデータの列',enemyColumn:'敵キャラデータの列'};
  return issues.map(({domain,id})=>{
    if(domain==='ruleset')return `JPデータ v${dataVersion} と戦闘計算の参照版 v${calculationVersion} が異なります（ルールセットID ${id}）`;
    if(domain==='fixedFormation')return '固定編成のステージですが、選んだ編成で計算します。指定の砲・施設の自動設定には未対応です。';
    if(domain==='roguelike')return '特殊マップでは取得済みの一部の戦闘補正のみ反映します。補正の自動獲得には未対応です。';
    if(domain==='stageRule'||domain==='combo'){
      const stageRule=domain==='stageRule',label=stageRule?'特殊ルール':'にゃんコンボ';
      const name=(stageRule?rules:combos)?.find(value=>value.id===id)?.[stageRule?'label':'name'];
      return `${label}${name?'「'+name+'」':''}（ID ${id}）は未実装または未検証です`;
    }
    return `${subjects[domain]??domain+' ID'} ${id} は未実装または未検証です`;
  });
}

export function unsupportedTalentHtml(talent,catalog) {
  const raw = talent.raw;
  const id = `本能ID ${talent.id}`;
  const parameters = raw ? `枠 ${raw.slot + 1} ／ 原本最大Lv ${raw.cells[1]} ／ パラメータ ${raw.cells.slice(2,10).join(', ')}` : '';
  return `<div class="unit-talent-entry"><strong>${pictureBookTalentHtml(catalog,talent)}（未実装）</strong><div>${escapeHtml(id)}</div><div>${escapeHtml(talent.description)}</div><small>${escapeHtml(parameters)}</small><p>詳細仕様は未確認。シミュレーターには未反映です。</p></div>`;
}

// 計算条件が一致しなくても、確認できる原本と未確認の列は失わない。
// キャラ名・既存特性・列の値だけを示し、別版のステータスは算出しない。
export function rawTraitsHtml(catalog,records,talents=[]) {
  const rows=records.map(record=>{
    const abilities=record.abilities??[];
    const known=abilities.filter(item=>!isUnknownColumn(item)).map(ability=>{
      const icon=catalog.propertyAtlas?.icons?.[ability.key]||catalog.propertyImages?.[ability.key]
        ?abilityIconHtml(catalog,ability,false):'';
      return '<li>'+icon+escapeHtml(isUnsupported(ability)?abilityText(ability,false):ability.label)+'</li>';
    }).join('');
    const extra=unknownColumnsHtml(abilities);
    return '<tr><th scope="row">'+escapeHtml(record.name)+'</th><td>'+
      (known?'<ul class="unit-abilities">'+known+'</ul>':'確認済みの特性なし')+
      (extra?'<div>追加データ ／ '+extra+'</div>':'')+'</td></tr>';
  }).join('');
  const unknown=talents.filter(isUnsupported).map(item=>unsupportedTalentHtml(item,catalog)).join('');
  return '<table class="data-sheet" data-raw-traits><caption>計算前の特性（原本）</caption>'+
    '<colgroup><col class="data-sheet-label"><col></colgroup><tbody>'+rows+
    (unknown?'<tr><th scope="row">未対応の本能</th><td>'+unknown+'</td></tr>':'')+'</tbody></table>';
}
