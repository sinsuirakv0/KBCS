import {battleScreenLimits} from './battle-settings.js';

// 出撃予約v2とは別。画面更新と入力の境界に、再現性を検証できる状態を残す。
export const replayKind = 'kbcs-battle-replay';
export const replayVersion = 1;
export const replayMaxBytes = 48 * 1024 * 1024;
export const replayMaxCalls = 65000;
const decoder = new TextDecoder('utf-8', {fatal:true});
const encoder = new TextEncoder();
const surfaces = ['desktop','phone-wasm','phone-http'];
const aspects = ['16:9','18:9','20:9','21:9','auto'];
const speeds = [0,.1,.2,.25,.5,.75,...Array.from({length:20},(_,i)=>i+1)];
const frameControls = Array.from({length:11},(_,i)=>i);
const inputControls = [2,4,11,400,401,402,403,404,405,406,1100,1101,1102,1200,1203,1205,1300,1308,...Array.from({length:10},(_,i)=>1000+i)];
const requiredState = 'frame intro rows page page_frame page_direction paused money worker cannon holding hold_frames pointer_down pointer_x pointer_y guard pending_control items_on request_slot request_cannon ui_frame speed_mode wallet_flash description_item description_wait start_x start_y gesture page_step request_action bgm_level se_level vibration_on info_mode info_slot saved_rows hud_frame battle_mode hold_wait'.split(' ');
const requiredConfig = 'worker_level wallet_level attack_level charge_level chapter income_treasure wallet_treasure charge_treasure speed_treasure income_combo wallet_combo charge_combo charge_start_combo items speed fixed_money costs present blocked viewport_width description_lines'.split(' ');
const opSet = ['frame','input','settle','view'];
function issue(where, message) {throw new Error(where+'：'+message);}
function object(value, required, optional, label) {
 if (!value || typeof value!=='object' || Array.isArray(value)) issue(label,'オブジェクトではありません');
 for (const name of required) if (!Object.hasOwn(value,name)) issue(label, name+' がありません');
 for (const name of Object.keys(value)) if (!required.includes(name)&&!optional.includes(name)) issue(label, '未対応の項目があります：'+name);
 return value;
}
function int(value,min,max,label){
 if (!Number.isSafeInteger(value)||value<min||value>max) issue(label,'整数の範囲外です');
}
function number(value,min,max,label){
 if (!Number.isFinite(value)||value<min||value>max) issue(label,'数値の範囲外です');
}
function flag(value,label){if(typeof value!=='boolean')issue(label,'真偽値ではありません');}
function string(value, max, label, pattern){
 if (typeof value!=='string'||!value.length||value.length>max||pattern&&!pattern.test(value)) issue(label,'文字列の形式が不正です');
}
function choice(value, options, label){if(!options.includes(value))issue(label,'未対応の値です');}
function finiteTree(value, where, depth=0) {
 if(depth>24)issue(where,'階層が深すぎます');
 if(typeof value==='string'){if(value.length>65536)issue(where,'文字列が長すぎます');return;}
 if(typeof value==='number'){if(!Number.isFinite(value))issue(where,'有限の数が必要です');return;}
 if(value==null||typeof value==='boolean')return;
 if(typeof value!=='object')issue(where,'JSONに保存できない値です');
 if(Array.isArray(value)){if(value.length>65000)issue(where,'配列が長すぎます');for(const v of value) finiteTree(v,where,depth+1);return;}
 const keys=Object.keys(value);if(keys.length>2048)issue(where,'項目が多すぎます');
 for(const k of keys){
  if(['__proto__','constructor','prototype'].includes(k))issue(where,'予約された項目です');
  finiteTree(value[k],where,depth+1);
 }
}
const asJson = value => JSON.parse(JSON.stringify(value));
const stable = value => value===null||typeof value!=='object'?JSON.stringify(value):
 Array.isArray(value)?'['+value.map(stable).join(',')+']':'{'+Object.keys(value).sort().map(key=>JSON.stringify(key)+':'+stable(value[key])).join(',')+'}';
export const replayEqual = (left,right)=>stable(left)===stable(right);

export function verifyReplayIdentity(id, expected=null){
 object(id,['schemaVersion','engine','dataVersion','buildId','dataRevision','region','surface'],[],'互換情報');
 choice(id.schemaVersion,[replayVersion],'リプレイ形式');
 string(id.engine,64,'戦闘エンジン',/^[0-9a-f]{64}$/);
 string(id.dataVersion,32,'データの版',/^[0-9]+(?:\.[0-9]+){1,4}$/);
 string(id.buildId,160,'DBのビルドID',/^[A-Za-z0-9._-]+$/);
 string(id.dataRevision,128,'DBの原本識別',/^[A-Za-z0-9._-]+$/);
 string(id.region,12,'地域',/^[a-z0-9-]+$/);
 choice(id.surface,surfaces,'戦闘を計算した環境');
 if(expected){
  if(id.engine!==expected.engine)issue('戦闘エンジン','対応する同じKenkou Battle Cats Simulatorのビルドを開いてください');
  if(id.dataVersion!==expected.dataVersion||id.buildId!==expected.buildId||id.dataRevision!==expected.dataRevision||id.region!==expected.region)
   issue('DB','記録時と同じ地域・ビルドのデータが必要です');
  if(id.surface!==expected.surface)issue('戦闘環境','記録した環境（PC版・スマホ版）で開いてください');
 }
 return id;
}
function checkpoint(value,label){
 object(value,['version','frame','displayTick','seed','digest'],['sceneDigest'],label);
 choice(value.version,[1],label+'・状態の版');
 for(const key of ['frame','displayTick'])int(value[key],0,0x7fffffff,label+'・'+key);
 int(value.seed,1,0xffffffff,label+'・シード');
 string(value.digest,64,label+'・状態識別値',/^(?:[0-9a-f]{16}|[0-9a-f]{32}|[0-9a-f]{64})$/);
 if(Object.hasOwn(value,'sceneDigest'))string(value.sceneDigest,64,label+'・描画識別値',/^(?:[0-9a-f]{16}|[0-9a-f]{32}|[0-9a-f]{64})$/);
 return value;
}
function position(c){return [c.frame,c.displayTick];}
function hostView(host,label){
 object(host,['paused','fps','tempo','aspect','large','width','leftInset','rightInset','cheatsOpen'],['tab','height','detail','exFocus'],label);
 for(const field of ['paused','large','cheatsOpen'])flag(host[field],label+'・'+field);
 choice(host.fps,[10,15,20,24,30],label+'・FPS');
 choice(host.tempo,speeds,label+'・進行速度');
 choice(host.aspect,aspects,label+'・画面比');
 int(host.width,960,3840,label+'・戦闘画面幅');
 for(const k of ['leftInset','rightInset'])int(host[k],0,3840,label+'・'+k);
 if(Object.hasOwn(host,'height')){
  int(host.height,battleScreenLimits.minHeight,battleScreenLimits.maxHeight,label+'・固定画面の高さ');
  if(host.leftInset||host.rightInset)issue(label,'固定画面では端末の余白を指定できません');
 }
 if(Object.hasOwn(host,'tab'))string(host.tab,76,label+'・操作盤',/^battle-tools-[a-z-]+$/);
 if(Object.hasOwn(host,'detail')){
  object(host.detail,['tab','open','selected'],[],label+'・戦闘詳細');
  choice(host.detail.tab,['system','phone','stage','actor'],label+'・戦闘詳細タブ');
  flag(host.detail.open,label+'・戦闘詳細を開く');
  if(host.detail.selected!==null)int(host.detail.selected,0,0x7fffffff,label+'・詳細の選択個体');
 }
 if(Object.hasOwn(host,'exFocus'))int(host.exFocus,0,2,label+'・EX確認の選択');
}
function sceneView(scene,label){
 object(scene,['background','width','castle','castleSet','enemyCastle','center','zoom','viewportWidth'],
  ['frame','showEnemy','showPlayer','showEffects','focus','safeLeft','battleRows'],label);
 int(scene.background,-1,100000,label+'・背景');
 number(scene.width,1,200000,label+'・ステージ幅');
 if(scene.castle!==null)int(scene.castle,0,100000,label+'・城');
 if(scene.enemyCastle!==null)int(scene.enemyCastle,0,100000,label+'・敵城');
 int(scene.castleSet,0,1000,label+'・城セット');
 if(scene.center!==null)number(scene.center,-200000,400000,label+'・カメラ位置');
 number(scene.zoom,.01,32,label+'・拡大率');
 int(scene.viewportWidth,960,3840,label+'・ビューポート');
 for(const k of ['showEnemy','showPlayer','showEffects'])if(Object.hasOwn(scene,k))flag(scene[k],label+'・'+k);
 for(const [k,max] of [['frame',0x7fffffff],['focus',0xff],['safeLeft',3840],['battleRows',2]])if(Object.hasOwn(scene,k))int(scene[k],0,max,label+'・'+k);
}
function settlementEvent(value,label) {
 object(value,['request','reply'],[],label);
 object(value.request,['kind'],['outcome','rewards','attempt','power'],label+'・決済要求');
 choice(value.request.kind,['continue','reward','god'],label+'・決済種別');
 if(value.request.kind==='god'){int(value.request.attempt,1,100000,label+'・決済番号');int(value.request.power,0,3,label+'・奇跡の種類');if(value.reply.god!==value.request.power)issue(label,'奇跡の種類が一致しません');}
 else if(value.request.kind==='continue')int(value.request.attempt,1,100000,label+'・決済番号');
 else if(!value.request.outcome||!value.request.rewards)issue(label,'報酬結果がありません');
 object(value.reply,[],['paid','balance','error','receipt','god'],label+'・決済結果');
 finiteTree(value,label);
 if(JSON.stringify(value).length>131072)issue(label,'決済結果が長すぎます');
}
function orders(s,label){
 if(!Object.hasOwn(s,'battleOrders')){
  if(Object.hasOwn(s,'battleOrdersVersion'))issue(label,'出撃予約がありません');
  return;
 }
 choice(s.battleOrdersVersion,[1,2],label+'・出撃予約の版');
 if(!Array.isArray(s.battleOrders)||s.battleOrders.length>4096)issue(label,'出撃予約が不正です');
 let prev=0;
 for(const o of s.battleOrders){
  object(o,['frame'],['slot','action'],label+'・出撃予約');
  int(o.frame,prev,2000000,label+'・予約F');prev=o.frame;
  if(Object.hasOwn(o,'slot')===Object.hasOwn(o,'action'))issue(label,'出撃予約の操作は1つずつです');
  if(Object.hasOwn(o,'slot'))int(o.slot,0,9,label+'・出撃枠');
  else choice(o.action,['cannon','sniper'],label+'・予約操作');
 }
}
function validateStart(boot, identity) {
 const label='開始状態';
 object(boot,['snapshot','config','state','scene','view'],[],label);
 const s=boot.snapshot;
 object(s,['version','buildId','map','stage','crown','formation','items','speed','fixedMoney','cheats','seed'],['battleOrders','battleOrdersVersion','formationMode','omitBackgroundAsset'],label);
 if(Object.hasOwn(s,'formationMode'))choice(s.formationMode,['fixed'],label+'・編成モード');
 if(Object.hasOwn(s,'omitBackgroundAsset'))string(s.omitBackgroundAsset,64,label+'・欠損背景',/^Image\/bg[0-9]{3,}\.png$/);
 if(s.version!==identity.dataVersion||s.buildId!==identity.buildId)issue(label,'データ識別が不一致です');
 object(s.map,['key'],[],label+'・マップ');
 string(s.map.key,21,label+'・マップ',/^[A-Z][A-Z0-9_-]{1,20}$/);
 object(s.stage,['index','source','patternSource'],[],label+'・ステージ');
 int(s.stage.index,0,5000,label+'・ステージ番号');
 const path=/^Data\/[A-Za-z0-9._-]+\.csv$/;
 if(s.stage.source!==null)string(s.stage.source,150,label+'・ステージ元データ',path);
 if(s.stage.patternSource!==null)string(s.stage.patternSource,150,label+'・出現パターン元データ',path);
 int(s.crown,1,4,label+'・冠');
 object(s.items,['speedup','radar','rich','computer','okame','sniper'],[],label+'・アイテム');
 for(const [name,value] of Object.entries(s.items))flag(value,label+'・'+name);
 int(s.speed,1,3,label+'・初期速度');int(s.cheats,0,31,label+'・補助');
 int(s.seed,1,0xffffffff,label+'・初期シード');
 if(s.fixedMoney!==null)int(s.fixedMoney,0,10000000,label+'・固定所持金');
 orders(s,label);
 if(!Array.isArray(s.formation?.slots)||s.formation.slots.length!==10)issue(label,'編成の10枠がありません');
 for(const slot of s.formation.slots)if(slot!==null){
  int(slot.unitId,0,100000,label+'・キャラ番号');int(slot.form,0,3,label+'・形態');int(slot.level,1,10000,label+'・レベル');
 }
 finiteTree(s.formation,label+'・編成');
 if(JSON.stringify(s.formation).length>16384)issue(label,'編成が大きすぎます');
 object(boot.config,requiredConfig,[],label+'・設定');
 for(const [k,v] of Object.entries(boot.config)){
  if(['costs','present','blocked','description_lines'].includes(k)){
   if(!Array.isArray(v)||v.length!==10)issue(label,'設定の枠数が不正です：'+k);
   for(const item of v)int(item,0,10000000,label+'・'+k);
  }else int(v,-1,10000000,label+'・'+k);
 }
 object(boot.state,requiredState,[],label+'・画面');
 for(const [k,v] of Object.entries(boot.state))int(v,-1,0x7fffffff,label+'・'+k);
 if(boot.state.frame||boot.state.ui_frame||boot.state.guard||boot.state.paused||boot.state.pending_control!==-1||boot.state.intro!==12||
    ![1,2].includes(boot.state.rows)||boot.state.rows!==boot.state.saved_rows)issue(label,'戦闘途中の状態から再生を開始できません');
 sceneView(boot.scene,label+'・表示条件');hostView(boot.view,label+'・操作盤');
 if(boot.view.height!==undefined&&boot.scene.safeLeft)issue(label,'固定画面では端末の余白を指定できません');
 if(boot.scene.viewportWidth!==boot.config.viewport_width||boot.scene.viewportWidth!==boot.view.width)issue(label,'画面幅が一致しません');
 return boot;
}
function validateInspection(v,label){
 if(v===null)return;
 if(!Array.isArray(v)||v.length>4)issue(label,'一覧要求が多すぎます');
 for(const q of v){
  object(q,['side','group','offset','revision'],['selected'],label+'・一覧');
  int(q.side,0,1,label+'・陣営');choice(q.group,['present','retired','all'],label+'・一覧種類');
  int(q.offset,0,100000,label+'・一覧位置');int(q.revision,0,0xffffffff,label+'・一覧の版');
  if(q.selected!=null)int(q.selected,0,0x7fffffff,label+'・選択個体');
 }
}
function nativeFrame(value,label){
 object(value,['input','scene','cheats','skipCombos','compact'],['debug','visibleOnly','fastMotion','focusActor','inspection'],label);
 const inpt=value.input;
 object(inpt,['ticks','control','phase','x','y'],[],label+'・入力');
 int(inpt.ticks,0,30,label+'・表示更新数');
 choice(inpt.control,frameControls,label+'・画面操作');
 int(inpt.phase,0,4,label+'・ポインター段階');
 for(const field of ['x','y'])int(inpt[field],-32768,32768,label+'・'+field);
 if(inpt.control===10&&(!inpt.ticks||inpt.phase))issue(label,'コマ送りの指定が不正です');
 int(value.cheats,0,31,label+'・補助');
 for(const field of ['skipCombos','compact','debug','visibleOnly','fastMotion']) if(Object.hasOwn(value,field))flag(value[field],label+'・'+field);
 if(value.focusActor!=null)int(value.focusActor,0,0x7fffffff,label+'・注目個体');
 if(Object.hasOwn(value,'inspection'))validateInspection(value.inspection,label);
 sceneView(value.scene,label+'・表示条件');
}
function validateInput(input,label) {
 object(input,['control','cheats'],['phase','x','y'],label);
 choice(input.control,inputControls,label+'・キー操作');
 int(input.cheats,0,31,label+'・戦闘補助');
 if(input.control===11){
  int(input.phase,1,4,label+'・ポインター段階');
  for(const k of ['x','y'])int(input[k],-32768,32768,label+'・'+k);
 }else if(input.phase||input.x||input.y){issue(label,'キーに座標を指定できません');}
}
function validateCall(entry, previous, index, identity) {
 const label='操作 '+(index+1);
 object(entry,['seq','op','before','after','view'],['value'],label);
 if(entry.seq!==index)issue(label,'受付順が連続していません');
 choice(entry.op,opSet,label+'・操作');
 if(!Array.isArray(entry.before)||entry.before.length!==2||entry.before[0]!==previous.frame||entry.before[1]!==previous.displayTick)
  issue(label,'操作前の論理Fまたは表示更新がつながっていません');
 const next=checkpoint(entry.after,label+'・操作後');
 if(next.displayTick<previous.displayTick)issue(label,'表示更新が逆行しています');
 hostView(entry.view,label+'・操作盤');
 if(entry.op==='frame'){
  if(identity.surface==='phone-wasm'){
   object(entry.value,['request'],['observation'],label);
   nativeFrame(entry.value.request,label);
   if(entry.value.observation!=null){
    object(entry.value.observation,[],['inspection','focusActor'],label+'・スマホでの観測');
    if(entry.value.observation.focusActor!=null)int(entry.value.observation.focusActor,0,0x7fffffff,label+'・注目個体');
    if(Object.hasOwn(entry.value.observation,'inspection'))validateInspection(entry.value.observation.inspection,label);
   }
  }else nativeFrame(entry.value,label);
 }else if(entry.op==='input')validateInput(entry.value,label);
 else if(entry.op==='settle'){
  if(identity.surface!=='phone-wasm')issue(label,'スマホ内部の処理です');
  settlementEvent(entry.value,label);
 }else {
  if(!replayEqual(previous,next))issue(label,'表示操作だけで戦闘状態が変わっています');
  if(Object.hasOwn(entry,'value')){
   if(entry.value.kind==='exit')object(entry.value,['kind'],[],label+'・終了操作');
   else {
    object(entry.value,['kind','x','y'],[],label+'・画面内ポインター');
    choice(entry.value.kind,['move'],label+'・ポインター種類');
    int(entry.value.x,-32768,32768,label+'・X');int(entry.value.y,-32768,32768,label+'・Y');
   }
  }
 }
 return next;
}

// 保存する入力は確定値だけ。セッションID・性能計測・環境時刻はファイルに含めない。
function stripScene(scene){
 const {session,...value}=asJson(scene);
 value.center??=null;value.castle??=null;value.enemyCastle??=null;
 return value;
}
export function replayBoot(start,view){
 const snapshot=start.snapshot, s={};
 for(const key of ['version','buildId','crown','formation','items','speed','fixedMoney','cheats','seed','battleOrders','battleOrdersVersion','formationMode','omitBackgroundAsset'])
  if(Object.hasOwn(snapshot,key))s[key]=snapshot[key];
 s.fixedMoney??=null;
 s.items=Object.fromEntries(['speedup','radar','rich','computer','okame','sniper'].map(key=>[key,!!s.items[key]]));
 s.map={key:snapshot.map.key};
 s.stage={index:snapshot.stage.index,source:snapshot.stage.source??null,patternSource:snapshot.stage.patternSource??null};
 return asJson({snapshot:s,config:{description_lines:Array(10).fill(0),...start.config},state:{battle_mode:0,hold_wait:0,...start.state},scene:stripScene(start.scene),view});
}
function stripRequest(value){
 const {session,scene,packed,compressed,phoneStats,...request}=asJson(value);
 return {...request,scene:stripScene(scene)};
}
function stripInput(value){const {session,...input}=asJson(value);return input;}
export function persistReplayValue(op,payload,identity){
 if(op==='frame'){
  if(identity.surface==='phone-wasm')return asJson({request:stripRequest(payload.request),observation:payload.observation??undefined});
  return stripRequest(payload);
 }
 if(op==='input')return stripInput(payload);
 return asJson(payload);
}
export function replayWireValue(op,payload,session,identity) {
 const native = input=>({...input,session,scene:{...input.scene,session}});
 if(op==='frame'){
  if(identity.surface==='phone-wasm')return {...payload,request:native(payload.request)};
  return native(payload);
 }
 if(op==='input')return {...payload,session};
 return payload;
}

export function parseBattleReplay(input,expected=null) {
 if(typeof input!=='string'&&!(input instanceof Uint8Array))issue('リプレイ','JSONファイルを指定してください');
 if((typeof input==='string'?input.length:input.byteLength)>replayMaxBytes)issue('リプレイ','ファイルが48 MiBを超えています');
 let source;
 try{source=typeof input==='string'?input:decoder.decode(input);}catch{issue('リプレイ','UTF-8のJSONではありません');}
 if(typeof input==='string'&&encoder.encode(input).byteLength>replayMaxBytes)issue('リプレイ','ファイルが48 MiBを超えています');
 let value;
 try{value=JSON.parse(source);}catch{issue('リプレイ','JSONを読めません');}
 if(value?.kind!==replayKind)issue('リプレイ','出撃予約や動画ではなく、完全リプレイJSONを選択してください');
 object(value,['kind','schemaVersion','identity','seedPoint','boot','initial','calls','complete'],[],'リプレイ');
 choice(value.schemaVersion,[replayVersion],'リプレイ形式');
 choice(value.seedPoint,['pre-production-init'],'初期シード採取点');
 verifyReplayIdentity(value.identity,expected);
 validateStart(value.boot,value.identity);
 const initial=checkpoint(value.initial,'初期状態');
 if(initial.frame!==0||initial.displayTick!==0)issue('初期状態','戦闘開始点ではありません');
 flag(value.complete,'終了状態');
 if(!Array.isArray(value.calls)||!value.calls.length||value.calls.length>replayMaxCalls)issue('リプレイ','操作は1〜65,000件までです');
 let previous=initial;
 const sceneKeys=['background','width','castle','castleSet','enemyCastle'];
 for(let i=0;i<value.calls.length;i++){
  const call=value.calls[i];
  previous=validateCall(call,previous,i,value.identity);
  if(call.view.height!==value.boot.view.height||
     (value.boot.view.height!==undefined&&call.view.width!==value.boot.view.width))
   issue('操作 '+(i+1),'戦闘開始後に固定画面の寸法を変更できません');
  if(call.op==='view'&&call.value?.kind==='exit'&&(i!==value.calls.length-1||!value.complete))
   issue('操作 '+(i+1),'終了は最後の操作にしてください');
  if(call.op==='frame'){
   const requested=(call.value.request??call.value).scene;
   if(sceneKeys.some(key=>requested[key]!==value.boot.scene[key]))
    issue('操作 '+(i+1),'戦闘開始後に背景・城・ステージ幅を変更できません');
   if(call.view.height!==undefined&&requested.safeLeft)issue('操作 '+(i+1),'固定画面では端末の余白を指定できません');
   if(requested.viewportWidth!==call.view.width)issue('操作 '+(i+1),'画面幅が一致しません');
  }
 }
 return value;
}

export function assertReplayCheckpoint(actual, expected, context='開始状態') {
 checkpoint(actual,context);
 for(const key of ['version','frame','displayTick','seed','digest','sceneDigest']){
  if(actual[key]!==expected[key]){
   const error=new Error(context+'（論理F '+expected.frame+' / 表示 '+expected.displayTick+'）で相違：'+key+' '+String(expected[key])+' → '+String(actual[key]));
   error.name='BattleReplayMismatch';error.expected=expected;error.actual=actual;throw error;
  }
 }
}

export function createBattleReplayRecorder(identity,boot,initial,notify=()=>{}){
 verifyReplayIdentity(identity);validateStart(boot,identity);
 initial=asJson(checkpoint(initial,'初期状態'));
 const calls=[];let previous=initial,pending=Promise.resolve(),failure,limitError,offered=0,bytes=encoder.encode(JSON.stringify(boot)).byteLength,complete=false;
 const watch=(op,value,respond,view)=>{
  if(failure||limitError||complete)return;
  if(offered>=replayMaxCalls){
   limitError=new Error('リプレイ記録：65,000操作の上限に到達しました。ここまでを保存できます。');
   notify(limitError);return;
  }
  ++offered;
  let next;
  try{
   next={op,view:asJson(view)};
   if(op!=='view'||value!==undefined)next.value=persistReplayValue(op,value,identity);
  }catch(error){failure=error;notify(error);return;}
  // 発行順で登録する。応答が逆順に届いた場合にも操作順は変えない。
  const answer=Promise.resolve(respond);
  answer.catch(()=>{});
  pending=pending.then(async()=>{
   if(failure)return;
   const reply=await answer;
   const entry={seq:calls.length,before:position(previous),...next,
    after:op==='view'?previous:asJson(reply.replayCheckpoint)};
   previous=validateCall(entry,previous,calls.length,identity);
   bytes+=encoder.encode(JSON.stringify(entry)).byteLength+1;
   if(bytes>replayMaxBytes-65536)issue('リプレイ記録','48 MiBの上限に到達しました');
   calls.push(entry);notify(null,calls.length);
  }).catch(error=>{failure=error;notify(error);});
 };
 return {
  watch,
  markFinished(){complete=true;},
  async file(){
   const through=pending;await through;
   if(failure&&calls.length===0)throw failure;
   if(!calls.length)issue('リプレイ記録','まだ記録された入力がありません');
   if((failure||limitError)&&complete)complete=false;
   // 障害後も、その前までの照合済み部分だけを中断記録として保存できる。
   const output=JSON.stringify({kind:replayKind,schemaVersion:replayVersion,identity,seedPoint:'pre-production-init',
    boot,initial,calls,complete});
   parseBattleReplay(output,identity);
   return output;
  },
 };
}
