import {loadEnemyDatabase} from '../../shared/game/enemies.js';
import {createStudioStore} from '../../shared/ui/studio-files.js';

const normalized=value=>value.normalize('NFKC').toLowerCase().trim();
const resultLimit=60;

// 選択するまでDBを読み込まない。名前とIDの控えだけをステージへ渡す。
export function mountEnemyPicker(element,choose){
  const dialog=element('picker'),filter=element('filter'),results=element('results'),hits=element('hits');
  const characters=createStudioStore('character');
  let source,items,revision=0;
  function render(){
    if(!items)return;
    const query=normalized(filter.value);
    const matches=items.filter(item=>normalized(item.name).includes(query)||normalized(item.id).includes(query));
    const shown=matches.slice(0,resultLimit);
    hits.textContent=!items.length&&source==='character'?'キャラ作成で敵を保存すると、ここから選べます。':
      matches.length>resultLimit?'先頭'+resultLimit+'件 / '+matches.length+'件。検索で絞り込めます。':matches.length+'件';
    results.replaceChildren(...shown.map(({id,name})=>{
      const button=document.createElement('button');
      button.type='button';
      button.textContent=name+'　'+(source==='catalog'?'#'+id:'ID '+id);
      button.addEventListener('click',()=>{
        choose({id,name,source});
        dialog.close();
      });
      return button;
    }));
    results.scrollTop=0;
  }
  async function refresh(next){
    const token=++revision;
    source=next;
    items=null;
    element('catalog').setAttribute('aria-pressed',String(next==='catalog'));
    element('custom').setAttribute('aria-pressed',String(next==='character'));
    hits.textContent='読み込み中…';
    results.replaceChildren();
    try{
      const entries=next==='character'?characters.list().filter(item=>item.side==='enemy'):
        (await loadEnemyDatabase()).enemies;
      if(token!==revision)return;
      items=entries.filter(item=>typeof item?.name==='string'&&item.name.trim()&&
        (next==='character'||(Number.isInteger(item.id)&&item.id>=0))).map(({id,name})=>({id:String(id),name}));
      render();
    }catch{
      if(token===revision)hits.textContent=next==='catalog'?
        '敵DBを読み込めません。「敵DB」で再試行するか、敵名を手入力してください。':
        '保存データを読み込めません。敵名を手入力できます。';
    }
  }
  element('select').addEventListener('click',()=>{
    filter.value='';
    dialog.showModal();
    filter.focus();
    refresh('character');
  });
  filter.addEventListener('input',render);
  element('close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',()=>{revision++;});
  element('catalog').addEventListener('click',()=>refresh('catalog'));
  element('custom').addEventListener('click',()=>refresh('character'));
}
