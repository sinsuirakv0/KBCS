import {filterProfiles,loadPortrait} from './assets.js';

const pageSize=18;
const get=name=>document.getElementById('club-'+name);
export const portraitName=row=>row.form==null?row.name:
  String(row.id).padStart(3,'0')+'｜'+row.name+'（第'+(row.form+1)+'形態）';

// 一覧は現在ページ分だけ。共有アイコンは同じ画像を使うが、選んだ形態は別に保持する。
export function mountPicker({state,art,onSelect}){
  const dialog=get('picker'),search=get('keyword'),form=get('form');
  const results=get('results'),count=get('count'),prev=get('prev'),next=get('next');
  let page=0,active;
  function render(){
    active?.abort();
    active=new AbortController();
    const {signal}=active;
    get('pick-error').textContent='';
    const source=art();
    const rows=filterProfiles(source.catalog.rows,search.value,form.value);
    const pages=Math.max(1,Math.ceil(rows.length/pageSize));
    page=Math.min(pages-1,Math.max(0,page));
    const first=page*pageSize,visible=rows.slice(first,first+pageSize);
    prev.disabled=page===0;
    next.disabled=page>=pages-1;
    count.textContent=rows.length?rows.length+'件・'+(page+1)+' / '+pages+'ページ':'一致するキャラがありません。';
    const loads=new Map();
    const cards=visible.map(row=>{
      const button=document.createElement('button');
      button.type='button';
      button.setAttribute('aria-pressed',String(state().portrait===row.key));
      button.setAttribute('aria-label',portraitName(row));
      const title=document.createElement('span');
      title.textContent=portraitName(row);
      const icon=document.createElement('canvas');
      icon.width=source.crop.width;icon.height=source.crop.height;
      icon.setAttribute('aria-hidden','true');
      button.append(icon,title);
      if(!loads.has(row.icon)){
        loads.set(row.icon,row.key==='default'?Promise.resolve(source.defaultPortrait):loadPortrait(source,row,signal));
      }
      const ready=loads.get(row.icon);
      ready.then(({image,cut})=>{
        if(signal.aborted)return;
        icon.getContext('2d').drawImage(image,cut.x,cut.y,cut.width,cut.height,0,0,cut.width,cut.height);
      }).catch(()=>{
        if(signal.aborted)return;
        icon.hidden=true;
        title.textContent+='・画像なし';
      });
      button.addEventListener('click',async ()=>{
        get('pick-error').textContent='';
        try{
          const selected=await ready;
          if(signal.aborted||!dialog.open)return;
          onSelect({...selected,entry:row});
          dialog.close();
        }catch(error){
          if(!signal.aborted)get('pick-error').textContent='アイコンを読み込めません。別の形態を選ぶか、素材を再読込してください。';
        }
      });
      return button;
    });
    results.replaceChildren(...cards);
    results.scrollTop=0;
  }
  function filter(){
    state().query=search.value;
    state().form=form.value;
    page=0;
    render();
  }
  search.addEventListener('input',filter);
  form.addEventListener('change',filter);
  prev.addEventListener('click',()=>{page--;render();});
  next.addEventListener('click',()=>{page++;render();});
  dialog.addEventListener('close',()=>active?.abort());
  for(const button of document.querySelectorAll('[data-pick]'))button.addEventListener('click',()=>{
    if(!art())return;
    search.value=state().query;form.value=state().form;
    page=0;render();
    dialog.showModal();
  });
}
