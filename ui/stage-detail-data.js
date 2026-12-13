import {loadStageMapCatalog,loadStageVariant} from './src/shared/game/stages.js';
import {loadEnemyDatabase} from './src/shared/game/enemies.js';
import {resolveStageRoute} from './src/features/stages/model.js';

export async function loadStageDetailPage(params,loadIndex,loadUnits){
  const key=params.get('map');
  const legacyIndex=!key&&params.has('id')?loadIndex():null;
  const detailRequest=legacyIndex
    ?legacyIndex.then(index=>loadStageMapCatalog(resolveStageRoute(index,params).map.key))
    :loadStageMapCatalog(key||'N000');
  // 索引・編成・出現パターンの要否はマップだけで判定できる。敵一覧の完了を待たない。
  const [page,enemies]=await Promise.all([
    detailRequest.then(detail=>loadMapDependencies(detail,params,legacyIndex,loadIndex,loadUnits)),
    loadEnemyDatabase(),
  ]);
  return {...page,enemies};
}

async function loadMapDependencies(detail,params,legacyIndex,loadIndex,loadUnits){
  const {map,selected}=resolveStageRoute(detail,params),{stages}=detail;
  const pattern=params.get('pattern'),target=pattern&&stages.find(stage=>stage.id===selected);
  if(target&&!target.variants?.some(variant=>variant.source===pattern))throw Error('指定した出現パターンがありません。');
  // 他マップへの条件・EXリンクや旧形式の報酬がある場合だけ全体索引を使う。
  const needsIndex=!detail.navigation||
    map.conditions?.length||stages.some(stage=>stage.ex||stage.exLottery?.length);
  const needsUnits=!detail.navigation||map.limits?.some(limit=>limit.group?.units?.length)||
    stages.some(stage=>stage.formation)||Object.values(detail.rewards).some(reward=>reward.unit!=null);
  const [index,units,variant]=await Promise.all([
    legacyIndex??(needsIndex?loadIndex():null),
    needsUnits?loadUnits():{units:[]},
    target?loadStageVariant(map.key,target.index,pattern):null,
  ]);
  if(index&&(detail.buildId!==index.buildId||detail.revision!==index.revision))
    throw Error('DBが更新されています。ページを再読み込みしてください。');
  const database=index?{...index,musicCatalog:detail.musicCatalog,
    rewards:detail.navigation?{...index.rewards,...detail.rewards}:index.rewards}:detail;
  const position=index?.maps.findIndex(candidate=>candidate.key===map.key);
  const navigation=detail.navigation??{previous:index.maps[position-1]?.key,next:index.maps[position+1]?.key};
  return {database,map,stages:variant?stages.map(stage=>stage===target?{...stage,...variant}:stage):stages,units,selected,navigation};
}
