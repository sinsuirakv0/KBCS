// 同期scriptで最初の描画を覆う。完成ロゴの静止画を07より先に描かない。
(()=>{
  if(globalThis.window&&window.top!==window)return;
  const root=document.documentElement,launch=document.currentScript?.dataset.kbcsLaunch||'1';
  const home=!globalThis.location||['/','/index.html'].includes(location.pathname);
  const reload=globalThis.performance?.getEntriesByType?.('navigation')[0]?.type==='reload';
  const key='kbcs:startup-seen';
  let first=true,resume=null;
  try{
    first=sessionStorage.getItem(key)!==launch;
    sessionStorage.setItem?.(key,launch);
    const saved=sessionStorage.getItem('kbcs:startup-resume');
    sessionStorage.removeItem?.('kbcs:startup-resume');
    if(!first&&reload&&saved){
      const entry=JSON.parse(saved);
      if(entry.launch===launch&&entry.path===location.pathname)resume=entry;
    }
  }catch{
    // 保存を拒否された環境でも普通のページ遷移では再生しない。
    first=!reload&&!document.referrer;
  }
  if(root.dataset)root.dataset.kbcsLaunch=launch;
  if(!(first&&home)&&!resume)return;
  root.setAttribute('data-kbcs-starting',String(resume?.progress||0));
  if(resume?.job)root.dataset.kbcsResumeJob=resume.job;
  if(resume?.home)root.dataset.kbcsResumeHome='1';
  if(resume?.pending)root.dataset.kbcsResumePending='1';
  const style=document.createElement('style');
  style.textContent='html[data-kbcs-starting]{background:#0b1c3f!important}html[data-kbcs-starting] body{visibility:hidden}';
  document.head.append(style);
  // 入口moduleそのものが読めない場合に青一色のままにしない。
  globalThis.addEventListener?.('load',()=>{
    if(!root.hasAttribute('data-kbcs-starting'))return;
    root.removeAttribute('data-kbcs-starting');
    const warning=document.createElement('p');
    warning.setAttribute('role','alert');
    warning.textContent='起動画面を読み込めませんでした。ページを再読み込みしてください。';
    (document.getElementById('main')||document.body).prepend(warning);
  },{once:true});
})();
