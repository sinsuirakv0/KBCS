// 詳細表の初期表示では、閉じた解析パネル用の描画・再生モジュールを読まない。
export function deferActionPreview(panel,read,{kind='unit',onMount,load=()=>import('./unit-action-preview.js')}={}){
  let preview,loading=false,status;
  async function mount(){
    if(!panel.open||loading||preview)return;
    loading=true;
    status??=document.createElement('p');
    status.setAttribute('role','status');
    status.textContent='キャラクター解析を読み込んでいます…';
    panel.append(status);
    try{
      const {createUnitActionPreview}=await load();
      status.remove();
      // 読込中に閉じたときは再生を始めない。再度開けば同じモジュールを使える。
      if(!panel.open)return;
      preview=createUnitActionPreview(panel,read,kind);
      panel.removeEventListener('toggle',mount);
      onMount?.();
    }catch(error){
      status.textContent='キャラクター解析を読み込めませんでした。'+error.message;
      panel.append(status);
    }finally{loading=false;}
  }
  panel.addEventListener('toggle',mount);
  if(location.hash==='#'+panel.id)panel.open=true;
  if(panel.open)mount();
  return {update:()=>preview?.update()};
}

// 味方・敵の出典は初回展開まで取得せず、読込中に開き直しても要求を重ねない。
export function deferDetailSource(panel,body,metadata,path){
  async function load(){
    if(!panel.open||body.dataset.ready||body.dataset.loading)return;
    body.dataset.loading='1';
    body.setAttribute('aria-busy','true');
    body.textContent='元データを読み込んでいます…';
    try{
      const response=await fetch(path),source=await response.json();
      if(!response.ok)throw Error(source.error||'元データを取得できませんでした。');
      metadata.textContent=source.metadata.version+' / '+source.original+' / SHA-256 '+source.sha256;
      body.textContent=source.text;
      body.dataset.ready='1';
      panel.removeEventListener('toggle',load);
    }catch(error){body.textContent=error.message+' 閉じて開くと再試行できます。';}
    finally{delete body.dataset.loading;body.removeAttribute('aria-busy');}
  }
  panel.addEventListener('toggle',load);
  if(location.hash==='#'+panel.id)panel.open=true;
  if(panel.open)load();
}
