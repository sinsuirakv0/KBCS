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
