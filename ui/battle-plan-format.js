import {battleItems,battleItemsAllowed} from './battle-support.js';
import {formationDisplayName} from './formation-model.js';

// 初期条件の照合票と入力列。JSON側の設定で編成・DB・ステージを置き換えない。
export const battlePlanLimit=1024*1024;
export const battlePlanMaxEntries=4096;
export const battlePlanMaxFrame=1000000;
const maxU32=0xffffffff;
const kind='kbcs-battle-plan';
const actions=['cannon','sniper'];
const itemKeys=battleItems.map(item=>item.key);
const planKeys=['schemaVersion','kind','version','buildId','initialSeed','stage','formation','items','speed','fixedMoney','commands','events','history'];
const counters=['planned','processed','rejected','cheats'];

function fields(value,label,keys){
  if(!value||typeof value!=='object'||Array.isArray(value))throw Error(label+'の形式を確認してください。');
  if(Object.keys(value).some(key=>!keys.includes(key)))throw Error(label+'に未対応の項目があります。');
}
function number(value,label,min=0,max=Number.MAX_SAFE_INTEGER){
  if(!Number.isSafeInteger(value)||value<min||value>max)throw Error(label+'は'+min+'〜'+max+'の整数で指定してください。');
  return value;
}
function text(value,label){
  if(typeof value!=='string'||!value.trim()||value.length>1024)throw Error(label+'を確認してください。');
  return value;
}
function boolean(value,label){
  if(typeof value!=='boolean')throw Error(label+'はtrueまたはfalseで指定してください。');
  return value;
}
function checkSize(raw){
  if(typeof raw!=='string'||raw.length>battlePlanLimit||new TextEncoder().encode(raw).length>battlePlanLimit)
    throw Error('戦闘JSONはUTF-8で1 MiB以下にしてください。');
}

// キーの挿入順は比較に使わず、編成枠・本能玉などの配列順はそのまま保持する。
function stableJson(value,depth=0){
  if(depth>32)throw Error('編成の階層が深すぎます。');
  if(value===null||typeof value==='string'||typeof value==='boolean'||Number.isFinite(value))return JSON.stringify(value);
  const encode=item=>stableJson(item,depth+1);
  if(Array.isArray(value))return '['+Array.from(value,encode).join(',')+']';
  if(typeof value!=='object')throw Error('編成の値をJSONに変換できません。');
  return '{'+Object.keys(value).sort().map(key=>JSON.stringify(key)+':'+encode(value[key])).join(',')+'}';
}
function fingerprint(formation){
  // 端末間の取り違えを調べる FNV-1a 64。改ざん検知用の署名ではない。
  let hash=0xcbf29ce484222325n;
  for(const byte of new TextEncoder().encode(stableJson(formation))){
    hash=BigInt.asUintN(64,(hash^BigInt(byte))*0x100000001b3n);
  }
  return 'fnv1a64:'+hash.toString(16).padStart(16,'0');
}

function conditions({version,buildId,stage,formation,items,speed,fixedMoney,schemaVersion}){
  fields(stage,'ステージ',['mapKey','mapName','index','name','crown','patternSource']);
  const formationKeys=['id','revision','name','slots','fingerprint'];
  if(schemaVersion===2)formationKeys.push('match');
  fields(formation,'編成',formationKeys);
  if(Object.hasOwn(formation,'match')&&formation.match!=='content')throw Error('未対応の編成照合方法です。');
  if(typeof formation.fingerprint!=='string'||!/^fnv1a64:[0-9a-f]{16}$/.test(formation.fingerprint))
    throw Error('編成の識別値を確認してください。');
  fields(items,'アイテム',itemKeys);
  if(!Array.isArray(formation.slots)||formation.slots.length!==10)throw Error('編成は空き枠を含む10枠で指定してください。');
  const slots=Array.from(formation.slots,(member,i)=>{
    if(member===null)return null;
    const label='編成の枠'+(i+1);
    fields(member,label,['unitId','form']);
    return {unitId:number(member.unitId,label+'のキャラID',0,maxU32),form:number(member.form,label+'の形態',0,3)};
  });
  const flags=Object.fromEntries(itemKeys.map(key=>[key,boolean(items[key],key)]));
  // 禁止アイテムを黙って外すと旧プランの再現条件が変わるため、読み込み時点で知らせる。
  if(!battleItemsAllowed({key:stage.mapKey})&&Object.values(flags).some(Boolean))
    throw Error('チャレンジバトルではアイテムを使えません。アイテムなしで記録した戦闘JSONを選択してください。');
  return {
    version:text(version,'DBバージョン'),buildId:text(buildId,'DBビルドID'),
    stage:{mapKey:text(stage.mapKey,'マップキー'),mapName:text(stage.mapName,'マップ名'),
      index:number(stage.index,'ステージ番号'),name:text(stage.name,'ステージ名'),crown:number(stage.crown,'冠',1),
      patternSource:stage.patternSource===null?null:text(stage.patternSource,'出現パターン')},
    formation:{id:number(formation.id,'編成ID',1),revision:number(formation.revision,'編成の保存版',1),
      name:text(formation.name,'編成名'),slots,fingerprint:formation.fingerprint,
      ...(formation.match==='content'?{match:'content'}:{})},
    items:flags,speed:number(speed,'速度',flags.speedup?2:1,flags.speedup?3:1),
    fixedMoney:fixedMoney===null?null:number(fixedMoney,'固定所持金',0,10000000),
  };
}

function snapshotConditions(snapshot){
  if(snapshot?.schemaVersion!==1)throw Error('出撃データのバージョンが違います。');
  const {version,buildId,map,stage,crown,formationId,formationRevision,formation,items,speed,fixedMoney}=snapshot;
  if(!map||!stage||!Array.isArray(formation?.slots))throw Error('出撃準備でステージと編成を選択してください。');
  if(formation.format!=='kbcs-formation'||formation.schemaVersion!==1)throw Error('出撃編成の形式またはバージョンが違います。');
  if(stage.map!==map.key)throw Error('ステージのマップキーが出撃準備と一致しません。');
  if(stage.variants?.length&&!stage.patternSource)throw Error('ステージの出現パターンを選択してください。');
  return conditions({
    version,buildId,
    stage:{mapKey:map.key,mapName:map.name||map.key,index:stage.index,name:stage.name||map.key,crown,patternSource:stage.patternSource??null},
    formation:{id:formationId,revision:formationRevision,name:formationDisplayName(formation),fingerprint:fingerprint(formation),
      slots:formation.slots.map(member=>member===null?null:{unitId:member.unitId,form:member.form})},
    items:Object.fromEntries(itemKeys.map(key=>[key,items?.[key]??false])),speed,fixedMoney:fixedMoney??null,
  });
}

function entries(values,required,schemaVersion,isEvent){
  const label=isEvent?'操作履歴':'出撃命令';
  if(!Array.isArray(values)||values.length>battlePlanMaxEntries)throw Error(label+'は'+battlePlanMaxEntries+'件以内の配列で指定してください。');
  let previous=-1;
  return Array.from(values,(entry,i)=>{
    const row=label+(i+1)+'件目';
    const control=isEvent?actions.includes(entry?.kind):Object.hasOwn(entry??{},'action');
    const keys=isEvent?['frame','source','kind','count']:['frame'];
    if(!control)keys.push('slot');
    else if(!isEvent)keys.push('action');
    fields(entry,row,keys);
    const frame=number(entry.frame,row+' frame',0,battlePlanMaxFrame);
    if(frame<previous)throw Error(row+'：frameは昇順で指定してください。同じフレームは配列順になります。');
    previous=frame;
    if(isEvent&&!['manual','computer','plan'].includes(entry.source))throw Error(row+'：操作元が不正です。');
    if(control){
      const action=isEvent?entry.kind:entry.action;
      if(schemaVersion!==2)throw Error(row+'：砲・スニャイパーの操作にはv2が必要です。');
      if(!actions.includes(action))throw Error(row+'：未対応の操作です。');
      if(action==='sniper'&&!required.items.sniper)throw Error(row+'：スニャイパーを選択してください。');
      if(!isEvent)return {frame,action};
      if(action==='sniper'&&entry.source==='computer')throw Error(row+'：スニャイパーの操作元が不正です。');
      return {frame,source:entry.source,kind:action,count:number(entry.count,row+' count',1,1)};
    }
    const slot=number(entry.slot,row+' slot',0,9);
    if(!required.formation.slots[slot])throw Error(row+'：slot '+slot+' は空き枠です。');
    if(!isEvent)return {frame,slot};
    if(!['deploy','summon'].includes(entry.kind))throw Error(row+'：操作の種類が不正です。');
    return {frame,slot,source:entry.source,kind:entry.kind,count:number(entry.count,row+' count',1,maxU32)};
  });
}
function summary(history){
  if(history===undefined)return {truncated:false,planned:0,processed:0,rejected:0,cheats:0};
  fields(history,'操作履歴の集計',['truncated',...counters]);
  const result={truncated:boolean(history.truncated,'履歴の打ち切り')};
  for(const key of counters)result[key]=number(history[key],key,0,key==='cheats'?31:battlePlanMaxEntries);
  if(result.rejected>result.processed||result.processed>result.planned)
    throw Error('操作履歴の予定・処理・失敗件数が一致しません。');
  return result;
}
function normalize(plan){
  fields(plan,'戦闘JSON',planKeys);
  const {schemaVersion}=plan;
  if(![1,2].includes(schemaVersion)||plan.kind!==kind)throw Error('戦闘JSONの種類またはバージョンが違います。');
  const required=conditions(plan);
  return {schemaVersion,kind,...required,initialSeed:number(plan.initialSeed,'初期シード',1,maxU32),
    commands:entries(plan.commands,required,schemaVersion,false),
    events:entries(plan.events===undefined?[]:plan.events,required,schemaVersion,true),
    history:summary(plan.history)};
}

export function parseBattlePlan(raw){
  checkSize(raw);
  let value;
  try{value=JSON.parse(raw.replace(/^\uFEFF/,''));}
  catch{throw Error('戦闘JSONの構文を確認してください。');}
  return normalize(value);
}

export function makeBattlePlan(snapshot,history){
  const required=snapshotConditions(snapshot);
  const initialSeed=number(history?.initialSeed,'初期シード',1,maxU32);
  const events=entries(history.events,required,2,true);
  // 旧形式で表せる記録はv1を維持。ニャンピュータの生産・発射は二重投入しない。
  const schemaVersion=snapshot.battleOrdersVersion===2||events.some(event=>actions.includes(event.kind))?2:1;
  const commands=events.filter(event=>event.source!=='computer').map(({frame,slot,kind})=>
    actions.includes(kind)?{frame,action:kind}:{frame,slot});
  const {truncated,planned,processed,rejected,cheats}=history;
  const plan={schemaVersion,kind,...required,initialSeed,commands,events,
    history:summary({truncated,planned,processed,rejected,cheats})};
  checkSize(JSON.stringify(plan));
  return plan;
}

export function applyBattlePlan(snapshot,value){
  const plan=normalize(value),current=snapshotConditions(snapshot);
  const match=(ok,label)=>{if(!ok)throw Error('戦闘JSONと現在の'+label+'が一致しません。出撃準備を確認してください。');};
  match(current.version===plan.version&&current.buildId===plan.buildId,'DBバージョン・ビルドID');
  match(current.stage.mapKey===plan.stage.mapKey&&current.stage.index===plan.stage.index,'マップ・ステージ');
  match(current.stage.crown===plan.stage.crown,'冠');
  match(current.stage.patternSource===plan.stage.patternSource,'出現パターン');
  // 別の端末で同じ編成を保存した場合。明示指定時も全枠・編成全体は必ず照合する。
  if(plan.formation.match!=='content')
    match(current.formation.id===plan.formation.id&&current.formation.revision===plan.formation.revision,'編成ID・保存版');
  current.formation.slots.forEach((member,i)=>{
    const other=plan.formation.slots[i];
    match(member?.unitId===other?.unitId&&member?.form===other?.form,'編成の枠'+(i+1));
  });
  match(current.formation.fingerprint===plan.formation.fingerprint,'編成内容（レベル・本能・本能玉・城砲・施設・お宝など）');
  match(itemKeys.every(key=>current.items[key]===plan.items[key]),'アイテム');
  match(current.speed===plan.speed,'速度');
  match(current.fixedMoney===plan.fixedMoney,'固定所持金');
  return {...snapshot,seed:plan.initialSeed,battleOrders:plan.commands,...(plan.schemaVersion===2?{battleOrdersVersion:2}:{})};
}
