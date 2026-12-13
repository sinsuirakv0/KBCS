import {escapeHtml,formatNumber as number,formatTime} from '../../shared/game/database-view.js';
import {columnTable,displayValue,sheetRow,sheetRows,sheetTable} from '../../shared/ui/data-sheet.js';

export function sourceLabel(row){
  if(row.source==='character')return '自作';
  if(row.source==='catalog')return 'DB #'+row.id;
  return '手入力';
}

const timeRange=(min,max,seconds)=>formatTime(min,seconds)+(max===min?'':'〜'+formatTime(max,seconds));
const field=(label,get,width='half')=>({
  label,width,visibility:'always',align:'left',emphasis:'normal',
  field:{id:label,get:(item,context)=>displayValue(get(item,context))},
});
const columns=[
  field('順',row=>row.order),
  field('敵名',row=>row.name),
  field('参照',sourceLabel),
  field('体力 / 攻撃',row=>number(row.health)+'% / '+number(row.attack)+'%'),
  field('出現数',row=>row.count===0?'無制限':number(row.count)),
  field('敵城体力',row=>row.castle+'%以下'),
  field('初登場',(row,seconds)=>formatTime(row.first,seconds)),
  field('再出現',(row,seconds)=>row.count===1?'対象外':timeRange(row.intervalMin,row.intervalMax,seconds)),
  field('ボス',row=>row.boss?'ボス '+row.boss:'通常'),
];
const basics=[
  field('城体力',s=>number(s.castleHealth)),
  field('ステージ幅',s=>number(s.width)),
  field('敵出現上限',s=>s.maxEnemies+'体'),
  field('敵生産間隔',s=>timeRange(s.spawnMin,s.spawnMax,s.seconds)),
  field('コンティニュー',s=>s.noContinue?'不可':'可'),
  field('城バリア',s=>s.bossGuard?'ボス生存中':'なし'),
  field('味方出撃上限',s=>s.deployLimit?s.deployLimit+'体':'指定なし'),
  field('出撃コスト',s=>!s.costMin&&!s.costMax?'指定なし':number(s.costMin)+'〜'+(s.costMax?number(s.costMax):'上限なし')),
  field('敵出現行数',s=>s.spawns.length+'行'),
  field('出現数の合計',s=>s.spawns.some(row=>row.count===0)?'無制限':number(s.spawns.reduce((sum,row)=>sum+row.count,0))+'体'),
];

// 既存の詳細表と同じ罫線・値の書式を使い、出現時計や乱数を仮計算しない。
export function stagePreview(stage,{seconds=false,singlePair=false}={}){
  const rows=stage.spawns.map((row,index)=>({...row,order:index+1}));
  const table=columnTable('敵の出現条件',columns,rows,seconds)||'敵の出現設定なし';
  return sheetTable('自作ステージの詳細',
    sheetRows(basics,{...stage,seconds},{singlePair})+sheetRow(table),
    {heading:'<tr><th colspan="4">'+escapeHtml(stage.name)+'</th></tr>'});
}
