import {calculateNative} from './native-calculation.js';
import {calculateEnemyStats as presentation,defaultEnemySettings,enemyDetailUrl,readEnemySettings as readSettings,writeEnemySettings as writeSettings} from './src/shared/game/enemy-stats.js';
const cache=new Map(),definitionIds=new WeakMap();
let nextId=0;
// ステージから渡した日本編（通常）の倍率を手動変更したら、行倍率で再計算する。
const chapterRates=[0,5,30];
const chapterRate=s=>chapterRates.includes(s.nativeChapterRate)&&s.health===(s.nativeChapterRate+10)*10?s.nativeChapterRate:-1;
// ステージ経由では謎のお面の一致しない章を無効にする。
// 個別の敵詳細で直接設定したお宝やゲーム設定自体は書き換えない。
const options=settings=>{
  const s={...defaultEnemySettings,...settings};
  if(Number.isInteger(s.nativeMode)){
    for(let i=1;i<=3;i++)if(i+6!==s.nativeMode)s['god'+i]=100;
  }
  return s;
};
export function enemyCrystals(settings){
  const s=options(settings);
  return [s.alien,s.starred,s.god1*10,s.god2*10,s.god3*10].map(Math.trunc);
}
const key=(enemy,settings)=>{
  const s=options(settings);
  // データを切り替えた後で同じIDの古いHP・攻撃・盾を返さない。
  if(!definitionIds.has(enemy))definitionIds.set(enemy,++nextId);
  return JSON.stringify([definitionIds.get(enemy),chapterRate(s),...['health','attack','nativeCrown','alien','starred','god1','god2','god3','strengthen','critical','savage'].map(k=>s[k])]);
};
export function stageEnemySettings(spawn,map,crown,settings){
  const nativeCrown=map.nativeMode==null||map.nativeMode===3?map.stars[crown-1]??100:100;
  const result={...settings,health:spawn.health,attack:spawn.attack,nativeCrown};
  if(Number.isInteger(map.nativeMode))result.nativeMode=map.nativeMode;
  else delete result.nativeMode;
  if(map.series==='EOC'&&chapterRates[map.number]!=null)result.nativeChapterRate=chapterRates[map.number];
  else delete result.nativeChapterRate;
  return result;
}
export function stageEnemyDetailUrl(enemy,spawn,map,crown){
  if(!spawn)return enemyDetailUrl(enemy);
  const rates=stageEnemySettings(spawn,map,crown);
  if(!(enemy.star>=2&&enemy.star<=4))delete rates.nativeMode;
  if(!enemy.abilities?.some(a=>a.key==='aku-shield'))delete rates.nativeChapterRate;
  return enemyDetailUrl(enemy)+'&'+new URLSearchParams(rates);
}
export async function prepareEnemyStatistics(entries){
  const missing=new Map();
  for(const entry of entries){
    if(!entry.enemy)continue;
    const id=key(entry.enemy,entry.settings);
    if(!cache.has(id))missing.set(id,entry);
  }
  const inputs=[],rows=[];
  for(const [id,{enemy,settings}]of missing){
    const s=options(settings),maximum=enemy.star===1?1500:enemy.star>1?1000:enemy.attributes.includes('alien')?600:0;
    const treasure=maximum===1500?s.starred:enemy.star>1?s['god'+(enemy.star-1)]*10:maximum?s.alien:0;
    const append=(base,rate,castleAttack=0)=>{const index=inputs.length;inputs.push({base,rowPercent:Math.trunc(rate),crownPercent:Math.trunc(s.nativeCrown??100),crystalMax:maximum,crystalTreasure:Math.trunc(treasure),castleAttack});return index;};
    const hp=append(enemy.hp,s.health),attacks=enemy.attacks.map(value=>append(value,s.attack,Number(enemy.attributes.includes('base'))));
    const shield=enemy.abilities.find(a=>a.key==='aku-shield');
    // JP 16.1.0 00b0b288: 体力倍率と冠を個別に渡す。シールドにはお宝を掛けない。
    const shieldIndex=shield?inputs.push({shieldBase:shield.hp,rowPercent:Math.trunc(s.health),
      crownPercent:Math.trunc(s.nativeCrown??100),chapterRate:chapterRate(s)})-1:null;
    rows.push({id,enemy,s,hp,attacks,shieldIndex});
  }
  const values=[];
  for(let offset=0;offset<inputs.length;offset+=4000)values.push(...(await calculateNative({enemyStats:inputs.slice(offset,offset+4000)})).enemyStats);
  const hits=[],targets=[];
  for(const row of rows){
    row.result={hp:values[row.hp].stages[2],attacks:row.attacks.map(index=>values[index].stages[2]),nativeStages:{hp:values[row.hp].stages,attacks:row.attacks.map(index=>values[index].stages)}};
    row.result.shield=row.shieldIndex==null?0:values[row.shieldIndex].stages[2];
    const strengthen=row.s.strengthen?row.enemy.abilities.find(a=>a.key==='strengthen'):null;
    for(const [index,attack]of row.result.attacks.entries()){
      const savage=row.s.savage&&row.enemy.abilityHits[index]?row.enemy.abilities.find(a=>a.key==='savage'):null;
      const critical=row.s.critical&&row.enemy.abilityHits[index]&&row.enemy.abilities.some(a=>a.key==='critical');
      if(!strengthen&&!savage&&!critical)continue;
      targets.push([row,index]);hits.push({hit:{attack,rawAttack:attack,strengthen:strengthen?strengthen.power-100:0,savage:savage?savage.power-100:0},criticalChance:critical?100:0,savageChance:savage?100:0,forceCritical:!!critical,forceSavage:!!savage});
    }
  }
  for(let offset=0;offset<hits.length;offset+=64){const result=await calculateNative({enemyDamage:hits.slice(offset,offset+64)});for(const [i,value]of result.enemyDamage.entries()){const [row,index]=targets[offset+i];row.result.attacks[index]=value.selected.damage;}}
  if(cache.size>20000)cache.clear();
  for(const row of rows)cache.set(row.id,row.result);
}
export function calculateEnemyStats(enemy,settings=defaultEnemySettings){
  const native=cache.get(key(enemy,settings));if(!native)throw Error('ネイティブの敵ステータスを準備中です。');
  // 元JSは表示用の時間・コスト等だけに使用。HP/攻撃/シールドはC++応答以外を採用しない。
  const display=presentation(enemy,options(settings)),attack=native.attacks.reduce((sum,n)=>sum+n,0);
  return {...display,...native,attack,dps:enemy.attackCycle>0?Math.floor(attack*30/enemy.attackCycle):null};
}

export function readEnemySettings(params,defaults){
  const settings={...readSettings(params,defaults),nativeCrown:Math.max(0,Math.min(1000000,Number(params.get('nativeCrown')??defaults?.nativeCrown??100)))};
  const mode=params.has('nativeMode')?Number(params.get('nativeMode')):defaults?.nativeMode;
  if(Number.isInteger(mode)&&mode>=0&&mode<=99)settings.nativeMode=mode;
  if(params.has('nativeChapterRate')){
    const rate=Number(params.get('nativeChapterRate'));
    if(chapterRates.includes(rate))settings.nativeChapterRate=rate;
  }
  return settings;
}
export function writeEnemySettings(params,settings){
  writeSettings(params,settings);
  if(settings.nativeCrown!=null&&settings.nativeCrown!==100)params.set('nativeCrown',settings.nativeCrown);
  if(Number.isInteger(settings.nativeMode))params.set('nativeMode',settings.nativeMode);
  if(chapterRate(settings)>=0)params.set('nativeChapterRate',settings.nativeChapterRate);
  return params;
}
