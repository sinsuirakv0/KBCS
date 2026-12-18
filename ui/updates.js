import {beginUpdate,startupPending,startupStatusError} from './startup.js';
let posting=false,initialData=false,delayedNotice,claiming=false;
let state=null,timer,started=false,pendingStartup=false,presenting=false,restarting=false;
let battleActive=false,visitPending=true,currentPrompt,refreshVersion=0;
const listeners=new Set();
async function request(path,body){
  const response=await fetch('/api/updates'+path,body===undefined?{}:{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
  const value=await response.json();if(!response.ok)throw Error(value.error||'更新処理に失敗しました');return value;
}
export function observeUpdates(listener){listeners.add(listener);if(state)listener(state);return()=>listeners.delete(listener);}
export async function downloadUpdate(kind){
  if(posting||state?.busy)return;
  posting=true;
  const presentation=beginUpdate(kind);
  try{
    await request('/download',{kind});
    state={...state,busy:true,job:kind,error:null};
    presentation?.accepted();
    await refresh();
  }catch(error){
    presentation?.failed(error);
    throw error;
  }finally{posting=false;}
}
export async function checkUpdates(){await request('/check',{});await refresh();}
export async function applyUpdate(){
  if(!window.ipc?.postMessage)throw Error('再起動して更新はKenkou Battle Cats Simulatorアプリで実行してください');
  if(restarting)return;
  restarting=true;
  try{await request('/apply',{});window.ipc.postMessage('kbcs:restart-for-update');}
  catch(error){restarting=false;throw error;}
}
function notice(message){
  if(battleActive)return;
  if(startupPending()){delayedNotice=message;return;}
  let node=document.getElementById('update-notice');
  if(!node){
    node=document.createElement('div');node.id='update-notice';node.className='update-notice';node.setAttribute('role','status');
    // 出撃準備では、固定通知が「いざ出陣!!」や他の操作を覆わないようにする。
    const sortieStatus=document.getElementById('sortie-status');
    if(sortieStatus){node.classList.add('update-notice-inline');sortieStatus.after(node);}
    else document.body.append(node);
  }
  node.replaceChildren(document.createTextNode(message+' '));
  const link=document.createElement('a');link.href='/pages/settings/#data';link.textContent='データ管理';node.append(link);
  const close=document.createElement('button');close.type='button';close.textContent='×';close.setAttribute('aria-label','閉じる');close.onclick=()=>node.remove();node.append(close);
}
function ask(title,message,positive='ダウンロード',negative='いいえ'){
  if(battleActive)return Promise.resolve(null);
  const gate=startupPending();
  if(gate)return gate.then(()=>ask(title,message,positive,negative));
  return new Promise(resolve=>{
    const dialog=document.createElement('dialog');dialog.className='update-dialog';
    const heading=document.createElement('h2');heading.textContent=title;
    const text=document.createElement('p');text.textContent=message;
    const actions=document.createElement('div');actions.className='update-actions';
    const no=document.createElement('button');no.type='button';no.textContent=negative;
    const yes=document.createElement('button');yes.type='button';yes.textContent=positive;
    const finish=value=>{currentPrompt=undefined;dialog.close();dialog.remove();resolve(value);};
    currentPrompt=finish;
    no.onclick=()=>finish(false);yes.onclick=()=>finish(true);
    dialog.addEventListener('cancel',event=>{event.preventDefault();finish(false);});
    actions.append(no,yes);dialog.append(heading,text,actions);document.body.append(dialog);dialog.showModal();
  });
}
// 取得・修復中に前の検査結果を今回の結果として表示しない。
export function dataTaskStatus(status,updates,manual){
  return updates?.job&&!manual?updates:status;
}
export function dataDownloadLabel(data){
  if(data.size===0)return 'ダウンロード不要';
  if(!Number.isFinite(data.size))return '容量不明';
  const [scale,unit]=data.size>=2**20?[2**20,'MB']:data.size>=2**10?[2**10,'KB']:[1,'B'];
  const size=new Intl.NumberFormat('ja',{maximumFractionDigits:1}).format(data.size/scale);
  return (data.usesDelta?'差分更新':'ダウンロード')+' 約'+size+' '+unit;
}

// 配布情報の取得に失敗しても、前回取得した候補と今回のエラーを同じ欄に残す。
export function updateCheckLabels(value,now=Date.now()){
  const {data,app,dataError,appError,githubRetryAt}=value;
  const wait=Math.max(0,(githubRetryAt||0)*1000-now);
  let summary='確認済み';
  if(value.checking)summary='確認中…';
  else if(wait){
    const time=new Date(githubRetryAt*1000).toLocaleString('ja-JP',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',second:'2-digit'});
    summary='GitHub APIの再確認は'+time+'以降にできます';
  }else if(githubRetryAt&&(dataError||appError))summary='待機時間が終了しました。「更新を確認」で再試行できます';
  else if(dataError&&appError)summary='統合データと本体の更新確認に失敗しました';
  else if(dataError)summary='統合データの更新確認に失敗しました';
  else if(appError)summary='本体の更新確認に失敗しました';
  const dataInfo=data?'統合データ v'+data.version+' / '+(data.available?(data.rebuildRequired?'DBの再生成が必要 / ':'')+dataDownloadLabel(data):'導入済み'):'';
  const appInfo=app?.available?'v'+app.version+' が利用可能':'';
  const result=(info,error)=>error?error+(info?' / 前回確認：'+info:''):info;
  return {
    summary,wait,
    data:result(dataInfo,dataError)||'配布情報を確認しています',
    app:['現在 v'+value.currentVersion,result(appInfo,appError)].filter(Boolean).join(' / '),
  };
}

async function offerAppUpdate(){
  // 初回データ取得中は本体のダウンロードを開始できるまで待つ。
  while(state.busy&&!battleActive)await new Promise(resolve=>setTimeout(resolve,1000));
  const app=state.app;
  if(!app?.available||battleActive)return false;
  const accepted=await ask('Kenkou Battle Cats Simulator v'+app.version+' が利用可能です！','ダウンロードしますか？ 現在のバージョンは v'+state.currentVersion+' です。');
  if(accepted===null)return false;
  if(!accepted){
    if(app.tag)await request('/acknowledge-app',{tag:app.tag});
    notice('Kenkou Battle Cats Simulator本体はホームの「設定 → データ管理」から更新できます。');
    return false;
  }
  await downloadUpdate('app');
  if(state.busy&&!startupPending())notice('Kenkou Battle Cats Simulator本体をダウンロードしています。完了後に再起動を案内します。');
  while(state.busy&&!battleActive)await new Promise(resolve=>setTimeout(resolve,1000));
  if(state.job==='app'&&state.error)throw Error(state.error);
  return offerRestart();
}
function restartPending(){return state?.desktop&&state.app?.ready&&state.app.restartPending&&!state.busy;}
async function offerRestart(){
  if(battleActive||!restartPending())return false;
  document.getElementById('update-notice')?.remove();
  const accepted=await ask('Kenkou Battle Cats Simulatorのダウンロードが完了しました','今すぐ再起動して更新しますか？','再起動して更新','後で');
  if(accepted===null)return false;
  if(!accepted){
    await request('/dismiss-restart',{});
    if(state.app)state.app.restartPending=false;
    notice('ホームの「設定 → データ管理」から再起動して更新できます。');
    return false;
  }
  await applyUpdate();
  return true;
}
async function presentUpdates(){
  if(battleActive||presenting||restarting||startupPending()||!state?.checked||state.checking||state.busy)return;
  // 起動途中の再読み込みで通知を消費しない。実際に案内できる時だけ1度取得する。
  if(claiming)return;
  if(visitPending&&state.startupPending){
    claiming=true;
    try{
      const claim=await request('/startup',{});
      pendingStartup||=claim.claimed;
      state.startupPending=false;
    }catch(error){
      notice('更新状態を取得できませんでした: '+error.message);
      return;
    }finally{claiming=false;}
    if(battleActive||restarting||startupPending()||state.checking||state.busy)return;
  }
  const visit=visitPending;
  if(!visit&&!restartPending())return;
  const startup=pendingStartup;presenting=true;pendingStartup=false;visitPending=false;
  try{
    const initialDataDownload=startup&&initialData;
    try{
      if(restartPending()){if(await offerRestart())return;}
      else if(visit&&state.app?.available&&state.app.noticePending!==false&&!state.app.ready&&await offerAppUpdate())return;
    }catch(error){notice(error.message+'。ホームの「設定 → データ管理」から再試行できます。');}
    if(battleActive||!startup||initialDataDownload)return;
    if(state.data?.available&&!state.busy){
      const local=state.data.size===0;
      const message='データ v'+state.data.version+' が利用可能です（'+dataDownloadLabel(state.data)+'）。';
      const accepted=await ask(local?'データベースの更新が必要です':'最新のデータをダウンロードする必要があります！',message+(local?'保存済みの原本を使って更新しますか？':'ダウンロードしますか？'),local?'更新する':'ダウンロード');
      if(accepted)await downloadUpdate('data');
      else if(accepted===false)notice('データはホームの「設定 → データ管理」からダウンロードできます。');
    }else if(state.dataError)notice('データの更新確認ができませんでした。ホームの「設定 → データ管理」から再試行できます。');
  }catch(error){notice(error.message+'。ホームの「設定 → データ管理」から再試行できます。');}
  finally{presenting=false;if(visitPending)void presentUpdates();}
}
async function refresh(){
  const version=++refreshVersion;
  clearTimeout(timer);
  try{
    const latest=await request('');
    // 手動確認やページ復帰と重なっても、古い状態でダウンロード監視を止めない。
    if(version!==refreshVersion)return;
    const completed=state?.busy&&!latest.busy;
    state=latest;
    if((state.startupPending||pendingStartup)&&state.job==='data'&&state.data?.missing)initialData=true;
    for(const listener of listeners)listener(state);
    if(completed&&!startupPending()&&state.error)notice(state.error);
    void presentUpdates();
  }catch(error){
    if(version!==refreshVersion)return;
    if(startupPending())startupStatusError(error);
    else if(visitPending)notice('更新状態を取得できませんでした: '+error.message);
    // 状態の再読込だけ。失敗した取得・確認リクエスト自体は再送しない。
    timer=setTimeout(refresh,2000);
    return;
  }
  if(version===refreshVersion&&(!state||state.checking||state.busy))timer=setTimeout(refresh,1000);
}
export function initializeUpdates(){
  if(started)return;started=true;
  const visit=()=>{visitPending=true;void refresh();};
  document.addEventListener('kbcs:startup-idle',()=>{
    if(delayedNotice){notice(delayedNotice);delayedNotice=undefined;}
    void presentUpdates();
  });
  document.addEventListener('kbcs:battle-mode',event=>{
    battleActive=event.detail;
    if(battleActive){delayedNotice=undefined;currentPrompt?.(null);document.getElementById('update-notice')?.remove();}
    else visit();
  });
  window.addEventListener('pageshow',event=>{if(event.persisted)visit();});
  void refresh();
}
