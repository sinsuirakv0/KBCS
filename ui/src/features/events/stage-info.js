import {dropChances} from '../stages/drop-chances.js';

const keyPattern=/^[A-Z][A-Z0-9-]{1,12}$/;
const revision=value=>typeof value==='string'&&value.length>0&&value.length<=128;
const positive=value=>Number.isSafeInteger(value)&&value>0;
const short=value=>typeof value==='string'?value.trim().slice(0,250):'';
const percent=new Intl.NumberFormat('ja-JP',{maximumFractionDigits:3});

// Index metadata is only attached to a known, strictly matched local map link.
export function stageEventIndexFacts(map,database){
  if(typeof map?.key!=='string'||!keyPattern.test(map.key)||!Number.isSafeInteger(map.nativeId)||
    !revision(database?.revision)||!revision(database.buildId)||!revision(database.gameVersion))return null;
  return {
    key:map.key,nativeId:map.nativeId,buildId:database.buildId,revision:database.revision,gameVersion:database.gameVersion,
    count:Array.isArray(map.stages)?map.stages.length:null,
    stars:Array.isArray(map.stars)?map.stars.slice(0,5).filter(positive):[],
  };
}

export function stageEventDetails(identity,data){
  // 取得途中でDBが更新されても別版の条件・報酬をイベントへ混ぜない。
  if(!identity||data?.schemaVersion!==2||identity.buildId!==data.buildId||identity.revision!==data.revision||
    identity.gameVersion!==data.gameVersion||!Array.isArray(data.maps)||data.maps.length!==1||!Array.isArray(data.stages))return null;
  const match=data.maps.filter(map=>map.key===identity.key&&map.nativeId===identity.nativeId);
  if(match.length!==1)return null;
  const [map]=match;
  const stages=data.stages.filter(row=>row.map===map.key&&!row.missing&&row.listed===true);
  const rows=[];
  if(positive(map.clearLimit))rows.push(['クリア上限',map.clearLimit+'回']);
  if(positive(map.interval))rows.push(['インターバル',map.interval+'分（適用条件あり）']);
  if(Number.isSafeInteger(map.rewardResetType)&&map.rewardResetType>=0)rows.push(['報酬リセット',
    ['なし','報酬のみ','報酬とクリア状況'][map.rewardResetType]??'方式 '+map.rewardResetType+'（詳細未確認）']);
  if(typeof map.hiddenAfterClear==='boolean')rows.push(['クリア後',map.hiddenAfterClear?'非表示':'表示']);
  const difficulties=stages.map(s=>s.difficulty).filter(v=>Number.isFinite(v)&&v>0);
  if(difficulties.length){
    const min=Math.min(...difficulties),max=Math.max(...difficulties);
    rows.push(['難易度',min===max?String(min):min+'～'+max]);
  }
  const conditions=(Array.isArray(map.conditions)?map.conditions:[]).slice(0,6)
    .filter(value=>['表示','挑戦'].includes(value?.kind)&&value.minStage==null&&short(value.message))
    .map(value=>[value.kind+'条件',short(value.message)]);
  if(short(map.ruleDescription))conditions.push(['特殊ルール',short(map.ruleDescription)]);
  const rewards=[];
  const truncated=stages.length>12;
  for(const stage of stages.slice(0,12)){
    const drops=Array.isArray(stage.drops)?stage.drops:[];
    const chances=drops.length?dropChances(stage,map):null;
    const rewardLine=(reward,condition)=>{
      const name=short(data.rewards?.[reward.id]?.name);
      return name&&positive(reward.count)?name+' ×'+reward.count+'（'+condition+'）':null;
    };
    const entries=drops.slice(0,12).map((reward,i)=>{
      const chance=chances?.[i];
      if(!chance||!(chance.chance>0||chance.repeatChance>0))return null;
      // 一覧は簡潔に。冠・所持で変わる確率は固定値として書かない。
      const condition=chance.limit||chance.repeatChance!=null?'条件付き':percent.format(chance.chance)+'%';
      return rewardLine(reward,condition);
    }).concat(
      (Array.isArray(stage.clearRewards)?stage.clearRewards:[]).slice(0,6)
        .map(reward=>positive(reward.clear)?rewardLine(reward,reward.clear+'回目クリア'):null),
      (Array.isArray(stage.scoreRewards)?stage.scoreRewards:[]).slice(0,6)
        .map(reward=>positive(reward.score)?rewardLine(reward,reward.score+'点以上'):null),
    ).filter(Boolean);
    if(entries.length)rewards.push([short(stage.name)||stage.id,entries.join('、')]);
  }
  return {rows,conditions,rewards,truncated};
}
