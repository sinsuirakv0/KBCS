import {loadStageMapCatalog,loadStageVariant} from './src/shared/game/stages.js';
import {loadEnemyDatabase} from './src/shared/game/enemies.js';
import {resolveStageRoute} from './src/features/stages/model.js';

export function checkStageSnapshot(detail,catalog){
  if(detail.buildId!==catalog.buildId||detail.revision!==catalog.revision)
    throw Error('DBが更新されています。ページを再読み込みしてください。');
}

export async function loadStageRouteCatalog(params,loadIndex){
  const key=params.get('map');
  if(key||!params.has('id'))return loadStageMapCatalog(key||'N000');
  const index=await loadIndex();
  const detail=await loadStageMapCatalog(resolveStageRoute(index,params).map.key);
  // 旧URLは出撃準備で付随索引が不要な場合も、経路解決に使った版と照合する。
  checkStageSnapshot(detail,index);
  return detail;
}

export function needsStageIndex(detail,map){
  return !detail.navigation||!!map.conditions?.length||detail.stages.some(stage=>stage.ex||stage.exLottery?.length);
}

export function stageDisplayDatabase(detail,index){
  if(!index)return detail;
  checkStageSnapshot(detail,index);
  return {...index,musicCatalog:detail.musicCatalog,
    rewards:detail.navigation?{...index.rewards,...detail.rewards}:index.rewards};
}

export async function loadStageDetailPage(params,loadIndex,loadUnits){
  const legacyIndex=!params.get('map')&&params.has('id')?loadIndex():null;
  const detailRequest=loadStageRouteCatalog(params,()=>legacyIndex??loadIndex());
  // 索引・編成・出現パターンの要否はマップだけで判定できる。敵一覧の完了を待たない。
  const [page,enemies]=await Promise.all([
    detailRequest.then(detail=>loadMapDependencies(detail,params,legacyIndex,loadIndex,loadUnits)),
    loadEnemyDatabase(),
  ]);
  // 版を返さない旧プレビューと、味方の取得が不要なマップには追加取得を行わない。
  for(const catalog of [enemies,page.units]){
    if(catalog.buildId!=null||catalog.revision!=null)checkStageSnapshot(page.database,catalog);
  }
  return {...page,enemies};
}

async function loadMapDependencies(detail,params,legacyIndex,loadIndex,loadUnits){
  const {map,selected}=resolveStageRoute(detail,params),{stages}=detail;
  const pattern=params.get('pattern'),target=pattern&&stages.find(stage=>stage.id===selected);
  if(target&&!target.variants?.some(variant=>variant.source===pattern))throw Error('指定した出現パターンがありません。');
  // 他マップへの条件・EXリンクや旧形式の報酬がある場合だけ全体索引を使う。
  const needsUnits=!detail.navigation||map.limits?.some(limit=>limit.group?.units?.length)||
    stages.some(stage=>stage.formation)||Object.values(detail.rewards).some(reward=>reward.unit!=null);
  const [index,units,variant]=await Promise.all([
    legacyIndex??(needsStageIndex(detail,map)?loadIndex():null),
    needsUnits?loadUnits():{units:[]},
    target?loadStageVariant(map.key,target.index,pattern):null,
  ]);
  const database=stageDisplayDatabase(detail,index);
  const position=index?.maps.findIndex(candidate=>candidate.key===map.key);
  const navigation=detail.navigation??{previous:index.maps[position-1]?.key,next:index.maps[position+1]?.key};
  return {database,map,stages:variant?stages.map(stage=>stage===target?{...stage,...variant}:stage):stages,units,selected,navigation};
}
