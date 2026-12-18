// 描画時計と更新処理は独立。全ての通知は同じ表示へ合流し、07は先頭から一度だけ再生する。
import {createStartupWordmark} from './startup-wordmark.js';

const jobs={data:'統合データを更新しています',repair:'原本を再取得・修復しています',app:'本体をダウンロードしています'};
const steps={download:['このファイルの受信','bytes'],extract:['このZIPの展開','files'],source:['原本の準備','files'],unit:['キャラの取り込み','units']};
const counts=new Intl.NumberFormat('ja-JP');
const nextFrame=()=>new Promise(resolve=>requestAnimationFrame(resolve));
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const clamp=n=>Math.max(0,Math.min(1,n));
let screen,initialized=false,battle=false,background='';

// 1つの段階内の実測値だけを使う。ZIPの順番・概算容量・メッセージは進捗率ではない。
export function measuredProgress(value){
  if(!value||!Object.hasOwn(steps,value.phase))return null;
  const {phase,completed,total,unit}=value;
  const [label,expected]=steps[phase];
  if(unit!==expected||!Number.isSafeInteger(completed)||!Number.isSafeInteger(total)||completed<0||total<=0||completed>total)return null;
  const amount=unit==='bytes'?' B':unit==='units'?' 体':' ファイル';
  const fraction=counts.format(completed)+' / '+counts.format(total)+amount;
  return {label,completed,total,name:typeof value.name==='string'?value.name:'',text:label+'　'+fraction+'（'+BigInt(completed)*100n/BigInt(total)+'%）'};
}

export function startupPending(){return screen?.released;}
function phase(view,name){view.node.dataset.phase=name;}
function setText(node,value){if(node.textContent!==value)node.textContent=value;}
function rememberBackground(job=''){
  background=job;
  try{
    if(job)sessionStorage.setItem('kbcs:startup-background',document.documentElement.dataset.kbcsLaunch+':'+job);
    else sessionStorage.removeItem('kbcs:startup-background');
  }catch{}
}

function release(view,notify=true){
  if(screen!==view)return;
  screen=null;
  clearTimeout(view.timer);
  view.restore?.();
  view.wordmark.destroy();
  view.node.close();
  view.node.remove();
  // WebKitでは末尾のdialogを消した後のTab開始位置が末尾に残る。手動時の復帰先は奪わない。
  if(notify&&view.home&&document.activeElement===document.body){
    const shell=document.querySelector('.site-shell');
    if(shell&&!shell.hasAttribute('tabindex')){
      shell.setAttribute('tabindex','-1');
      shell.focus({preventScroll:true});
      shell.removeAttribute('tabindex');
    }
  }
  view.resolve();
  if(notify)document.dispatchEvent(new Event('kbcs:startup-idle'));
}

// レイアウトが確定した実寸の矩形を使う。表示倍率はDOMRectに反映済み。
// ウィンドウの大きさが移動中に変わっても、毎フレーム最新の着地点へ補正する。
function landing(view,brand){
  const start=view.art.getBoundingClientRect();
  const pieces=[view.wordmark.logo,view.wordmark.title].map((node,i)=>{
    const rect=node.getBoundingClientRect();
    return {node,target:brand.querySelector(i?'span':'img'),
      x:(rect.x-start.x)/start.width,y:(rect.y-start.y)/start.height,
      w:rect.width/start.width,h:rect.height/start.height};
  });
  if(!start.width||!start.height||pieces.some(part=>!part.target?.getBoundingClientRect().width))return null;
  const opacity=brand.style.opacity;
  view.restore=()=>{brand.style.opacity=opacity;};
  view.art.classList.add('is-landing');
  return p=>{
    const box=view.art.getBoundingClientRect();
    const targets=pieces.map(part=>part.target.getBoundingClientRect());
    const weight=1-(1-p)**3,blend=(from,to)=>from+(to-from)*weight;
    const swap=clamp((p-.8)/.2);
    brand.style.opacity=String(swap);
    view.veil.style.opacity=String(1-clamp((p-.08)/.7));
    pieces.forEach(({node,x,y,w,h},i)=>{
      const to=targets[i];
      // object-fit:containで、正方形のアイコン枠へ猫を押しつぶさず引き渡す。
      Object.assign(node.style,{
        left:blend(box.width*x,to.left-box.left)+'px',top:blend(box.height*y,to.top-box.top)+'px',
        width:blend(box.width*w,to.width)+'px',height:blend(box.height*h,to.height)+'px',
        opacity:String(1-swap),
      });
    });
  };
}

async function leave(view){
  if(screen!==view||view.leaving)return;
  view.leaving=true;
  const brand=view.home&&document.querySelector('.site-header .brand');
  if(brand&&!view.reduced&&!view.wordmark.error){
    const logo=brand.querySelector('img');
    await Promise.race([Promise.allSettled([document.fonts?.ready,logo?.decode?.()]),wait(1600)]);
    await nextFrame();
    if(screen!==view)return;
  }
  const move=brand&&!view.reduced&&!view.wordmark.error&&landing(view,brand);
  phase(view,move?'landing':'closing');
  view.panel.inert=true;
  const duration=move?500:140;
  if(!view.reduced){
    let start;
    do{
      const at=await nextFrame();
      if(screen!==view)return;
      start??=at;
      const p=clamp((at-start)/duration);
      if(move)move(p);else view.node.style.opacity=String(1-p);
      if(p===1)break;
    }while(true);
    await nextFrame();
  }
  release(view);
}

function latest(view){
  if(screen!==view||view.leaving)return;
  const {state,job}=view;
  // 表示の準備中でも、実データの取得結果は失わない。
  if(!state||view.node.dataset.phase==='intro'||view.node.dataset.phase==='raising')return;
  if(state.ready){void leave(view);return;}
  if(view.node.dataset.phase!=='progress'){
    phase(view,'raising');
    view.node.classList.add('startup-raised');
    const animations=view.art.getAnimations().map(animation=>animation.finished);
    Promise.allSettled(animations).then(()=>{
      if(screen!==view)return;
      phase(view,'progress');
      view.panel.inert=false;
      latest(view);
    });
    return;
  }
  const {error,title,message,done}=state;
  const measured=!done&&!error&&measuredProgress(state.progress);
  view.node.classList.toggle('is-error',!!error);
  setText(view.heading,title);
  // 本体の互換用messageには一つ前の工程の文言が残る場合がある。
  setText(view.text,error||(measured?measured.name:message)||'');
  view.meter.hidden=!!error||!!done;
  view.counts.hidden=!measured;
  if(measured){
    view.meter.max=measured.total;
    view.meter.value=measured.completed;
    view.meter.setAttribute('aria-valuetext',measured.text);
    setText(view.counts,measured.text);
  }else{
    view.meter.removeAttribute('value');
    view.meter.removeAttribute('max');
    view.meter.removeAttribute('aria-valuetext');
    setText(view.counts,'');
  }
  view.actions.hidden=!!done;
  const settings=location.pathname.startsWith('/pages/settings/')&&location.hash==='#data';
  view.link.hidden=!error||settings;
  setText(view.close,error?(settings?'データ管理に戻る':view.home?'ホームへ進む':'閉じる'):job?'進捗を閉じる（処理は続きます）':'閉じる');
  if(done&&!view.timer)view.timer=setTimeout(()=>void leave(view),650);
}

function create(home,from=0,job=''){
  const node=document.createElement('dialog');
  node.className='startup-screen';
  node.setAttribute('aria-label',home?'Kenkou Battle Cats Simulatorを起動しています':'Kenkou Battle Cats Simulatorの更新');
  node.innerHTML='<div class="startup-veil"></div><div class="startup-art" aria-hidden="true"></div>'+
    '<div class="startup-progress" inert><h1 role="status"></h1><p></p>'+
    '<progress aria-label="現在の処理の進み具合"></progress><output aria-live="off"></output>'+
    '<div class="startup-actions"><a href="/pages/settings/#data" hidden>データ管理を開く</a><button type="button">閉じる</button></div></div>';
  const find=selector=>node.querySelector(selector);
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const art=find('.startup-art');
  const view={node,art,home,job,reduced,wordmark:createStartupWordmark(art,{reducedMotion:reduced}),
    panel:find('.startup-progress'),veil:find('.startup-veil'),heading:find('h1'),text:find('p'),
    meter:find('progress'),counts:find('output'),link:find('a'),close:find('button'),actions:find('.startup-actions'),
    state:{title:jobs[job]||'起動の準備をしています',message:'データを確認しています…'}};
  view.released=new Promise(resolve=>{view.resolve=resolve;});
  screen=view;
  phase(view,'intro');
  function dismiss(){
    if(node.dataset.phase!=='progress'||view.state.done||view.leaving)return;
    if(view.job&&!view.state.error)rememberBackground(view.job);
    void leave(view);
  }
  view.close.addEventListener('click',dismiss);
  view.link.addEventListener('click',()=>{if(location.pathname===view.link.pathname)void leave(view);});
  node.addEventListener('cancel',event=>{event.preventDefault();dismiss();});
  document.body.append(node);
  node.showModal();
  document.documentElement.removeAttribute('data-kbcs-starting');
  void view.wordmark.play(from).then(()=>{
    if(screen!==view)return;
    phase(view,'played');
    latest(view);
  });
  return view;
}

function failure(view,message){
  view.state={error:message,title:view.job==='app'?'本体の更新に失敗しました':view.job==='repair'?'原本の修復に失敗しました':'データの取得に失敗しました'};
  latest(view);
}

// POSTの前に描画を始める。応答前のステータスや旧ジョブの完了で今回の表示を閉じない。
export function beginUpdate(kind){
  if(!initialized||battle||!Object.hasOwn(jobs,kind))return;
  rememberBackground();
  const view=screen||create(false);
  view.job=kind;
  view.pending=true;
  view.state={title:jobs[kind],message:'配布情報を確認しています…'};
  latest(view);
  return {
    accepted(){view.pending=false;},
    failed(error){view.pending=false;view.rejected=true;failure(view,error.message);},
  };
}

export function startupStatusError(error){
  if(!screen||screen.pending||screen.leaving||screen.state.error)return;
  screen.state={title:'更新状態を確認できませんでした',message:error.message+'　再確認しています…'};
  latest(screen);
}

function observe(value){
  if(battle||screen?.pending||screen?.leaving)return;
  const active=Object.hasOwn(jobs,value.job);
  if(value.busy&&active){
    if(background===value.job&&!screen)return;
    const view=screen||create(false);
    view.job=value.job;
    view.unconfirmed=false;
    view.state={title:value.job==='data'&&value.data?.missing?'初回データを準備しています':jobs[value.job],
      message:value.message||'処理中…',progress:value.progress};
    latest(view);
    return;
  }
  if(!value.busy)rememberBackground();
  const view=screen;
  if(!view||view.state.error||view.state.done)return;
  // 自動処理が描画より早く終わっても、同じ07の下で完了か失敗を知らせる。
  if(!view.job&&view.home&&value.startupPending&&active)view.job=value.job;
  if(view.job){
    if(value.busy)return;
    if(view.unconfirmed||value.job!==view.job){
      view.state={title:'更新結果を確認できませんでした',error:'再読み込み前の処理結果をデータ管理でご確認ください。'};
      latest(view);
      return;
    }
    if(value.error){failure(view,value.error);return;}
    view.state={title:view.job==='app'?'本体のダウンロードが完了しました':view.job==='repair'?'原本を修復しました':'統合データを更新しました',message:value.message||'',done:true};
  }else if(value.localDataPresent===false&&value.dataError){
    failure(view,value.dataError);
    return;
  }else if(value.localDataPresent||value.checked||!value.checking){
    view.state={ready:true};
  }else{
    view.state={title:'起動の準備をしています',message:'データを確認しています…'};
  }
  latest(view);
}

export function initializeStartup(observeUpdates){
  if(initialized)return;
  initialized=true;
  const root=document.documentElement;
  try{
    const [launch,job]=sessionStorage.getItem('kbcs:startup-background')?.split(':')||[];
    if(launch===root.dataset.kbcsLaunch&&Object.hasOwn(jobs,job))background=job;
  }catch{}
  if(root.hasAttribute('data-kbcs-starting')){
    const {kbcsStarting,kbcsResumeJob:job,kbcsResumeHome}=root.dataset;
    const view=create(!job||!!kbcsResumeHome,clamp(Number(kbcsStarting)||0),Object.hasOwn(jobs,job)?job:'');
    view.unconfirmed=!!root.dataset.kbcsResumePending;
  }
  document.addEventListener('kbcs:battle-mode',event=>{
    battle=event.detail;
    if(battle&&screen)release(screen,false);
  });
  const unsubscribe=observeUpdates(observe);
  window.addEventListener('pagehide',event=>{
    if(!event.persisted)unsubscribe();
    if(!screen)return;
    if(!screen.leaving){
      try{
        sessionStorage.setItem('kbcs:startup-resume',JSON.stringify({launch:root.dataset.kbcsLaunch,path:location.pathname,
          home:screen.home,job:screen.job,progress:screen.wordmark.progress,
          pending:screen.pending||screen.unconfirmed||screen.rejected}));
      }catch{}
    }
    release(screen,false);
  });
}
