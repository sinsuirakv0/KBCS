// 右側パネルへ移動した入力も所属フォームで拾い、入力と再検索の頻度を分ける。
export function bindSearchFilters(form,read,render){
  let pending=false;
  function update(event){
    if(event.type==='submit')event.preventDefault();
    else if(event.target.form!==form||event.isComposing)return;
    if(form.inert)return;
    read();
    if(pending)return;
    pending=true;
    requestAnimationFrame(()=>{
      pending=false;
      render();
    });
  }
  form.addEventListener('submit',update);
  for(const type of ['input','change','compositionend'])document.addEventListener(type,update);
}
