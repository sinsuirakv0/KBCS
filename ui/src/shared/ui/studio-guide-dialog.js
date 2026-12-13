// 同梱のガイド本文だけを読む。編集中のDOM・未保存入力・ページ履歴は変更しない。
export function mountStudioGuide(){
  let dialog,body,initiator,loading;
  function setup(){
    dialog=document.createElement('dialog');
    dialog.className='studio-guide-dialog';
    dialog.setAttribute('aria-labelledby','studio-guide-dialog-title');
    dialog.innerHTML=`<div class="studio-toolbar"><h2 id="studio-guide-dialog-title">素材の作り方</h2>
      <button type="button" autofocus>閉じる</button></div><div class="studio-guide-reader" tabindex="0"></div>`;
    body=dialog.lastElementChild;
    dialog.querySelector('button').addEventListener('click',()=>dialog.close());
    dialog.addEventListener('close',()=>{
      if(initiator?.isConnected)initiator.focus({preventScroll:true});
    });
    body.addEventListener('click',event=>{
      const anchor=event.target.closest('a[href^="#"]');
      if(!anchor)return;
      event.preventDefault();jump(anchor.hash);
    });
    document.body.append(dialog);
  }
  function jump(hash){
    const id=hash.slice(1)||'quickstart';
    const target=Array.from(body.querySelectorAll('[id]')).find(element=>element.id===id);
    if(!target){body.scrollTop=0;body.focus();return;}
    target.focus({preventScroll:true});
    target.scrollIntoView({block:'start'});
  }
  async function load(){
    const sheet=document.createElement('link');
    sheet.rel='stylesheet';sheet.href='/studio-guide.css';
    const styled=new Promise((resolve,reject)=>{sheet.onload=resolve;sheet.onerror=reject;});
    document.head.append(sheet);
    try{
      const [response,{initializeGuide}]=await Promise.all([
        fetch('/pages/studio-guide/',{redirect:'error'}),import('/studio-guide.js'),styled,
      ]);
      if(!response.ok)throw Error();
      const page=new DOMParser().parseFromString(await response.text(),'text/html');
      const source=page.querySelector('article#studio-guide-content');
      if(!source)throw Error();
      const article=document.importNode(source,true);
      body.replaceChildren(article);
      initializeGuide(article);
    }catch(error){sheet.remove();throw error;}
  }
  document.addEventListener('click',async event=>{
    const link=event.target.closest('a[data-studio-guide]');
    if(!link||event.defaultPrevented||event.button||event.metaKey||event.ctrlKey||event.altKey||event.shiftKey)return;
    event.preventDefault();
    if(!dialog)setup();
    initiator=link;
    if(!dialog.open)dialog.showModal();
    if(!loading){
      body.textContent='ガイドを開いています…';
      loading=load().catch(()=>{
        loading=null;
        body.textContent='ガイドを開けませんでした。閉じてからもう一度お試しください。';
      });
    }
    await loading;
    if(dialog.open&&initiator===link)jump(link.hash);
  });
}
