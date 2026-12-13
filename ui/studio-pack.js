import {
  listPackDrafts, previewPack, exportPack, inspectPackFile, importPack, studioPackLimit, studioPackCount,
  studioPngLimit, readPackPng, packImage,
} from './studio-pack-data.js';
import {confirmReferences,referenceHint,referenceLabel} from './src/shared/ui/studio-transfer.js';

const node=id=>document.getElementById('pack-'+id);
const selected=new Set(), rows=new Map(), images=new Map(), imageNames=new Map();
const filename='KBCS-works.kbczip', limit=studioPackLimit/2**20;
const label={ally:'味方',enemy:'敵',stage:'ステージ',unknown:'不明'};
const type=item=>item.kind==='stage'?'stage':item.side==='ally'||item.side==='enemy'?item.side:'unknown';
const key=item=>item.kind+':'+item.id;
const number=value=>value.toLocaleString('ja-JP');
const time=new Intl.DateTimeFormat('ja-JP',{year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'});
let drafts=[],needed=[],incoming,pending;

function element(tag,text){
  const value=document.createElement(tag);
  value.textContent=text;
  return value;
}
function status(text='',error=false){
  node('status').dataset.error=String(error);
  node('status').textContent=text;
}
function addRow(table,title,...cells){
  const row=table.insertRow(),heading=element('th',title);
  heading.scope='row';row.append(heading);
  for(const text of cells)row.insertCell().textContent=text;
  return heading;
}

function download(bytes,name,type){
  const link=document.createElement('a'),url=URL.createObjectURL(new Blob([bytes],{type}));
  link.href=url;link.download=name;
  try{link.click();}finally{setTimeout(()=>URL.revokeObjectURL(url),1000);}
}
function fileLabel(path){
  const value=document.createElement('code'),split=path.indexOf('/')+1;
  value.append(path.slice(0,split),document.createElement('wbr'),path.slice(split));
  return value;
}
function forgetImage(id){
  images.delete(id);imageNames.delete(id);
}
function imageControls(cell,item,source){
  const {id,name,pngPath}=item;
  const tools=document.createElement('div');
  tools.className='studio-toolbar pack-image';
  function action(text,run){
    const button=element('button',text);
    button.type='button';button.setAttribute('aria-label',name+'の'+text);
    button.onclick=run;tools.append(button);
    return button;
  }
  if(pngPath)cell.append(fileLabel(pngPath));
  else if(!source&&images.has(id))tools.append(element('span','PNG選択済み'));
  else tools.append(element('span','PNGなし'));
  if(source){
    if(pngPath)action('PNGを保存',()=>{
      try{download(packImage(source,id),'KBCS-'+pngPath.split('/').at(-1),'image/png');}
      catch(error){node('import-error').textContent=error.message;}
    });
  }else{
    const chooser=document.createElement('input');
    chooser.type='file';chooser.accept='.png,image/png';chooser.hidden=true;
    chooser.setAttribute('aria-label',name+'のPNG');tools.append(chooser);
    if(images.has(id))cell.append(element('small','選択元：'+imageNames.get(id)));
    const pick=action(images.has(id)?'PNGを変更':'PNGを追加',()=>chooser.click());
    pick.dataset.pngChoose=id;
    if(images.has(id))action('PNGを外す',()=>{forgetImage(id);refresh();focusImage(id);});
    chooser.onchange=async()=>{
      const file=chooser.files[0];chooser.value='';
      if(!file||!pick.isConnected||pending||load.disabled||dialog.open)return;
      const task={id};pending=task;
      node('load').disabled=true;node('export').disabled=true;
      node('preview').querySelectorAll('button').forEach(button=>button.disabled=true);
      status('「'+name+'」のPNGを確認しています…');
      try{
        if(file.size>studioPngLimit)throw Error('PNGは1枚 '+(studioPngLimit/2**20)+' MiB以下にしてください。');
        let size=file.size;
        for(const [other,bytes] of images)if(other!==id)size+=bytes.length;
        if(size>studioPackLimit)throw Error('PNGの合計が '+limit+' MiBを超えます。画像を減らしてください。');
        const bytes=await readPackPng(file);
        if(task!==pending)return;
        images.set(id,bytes);imageNames.set(id,file.name);status();
      }catch(error){if(task===pending)status(error.message,true);}
      finally{
        // 選択解除や別画面での変更後に戻った結果は、新しい選択に適用しない。
        if(task===pending){pending=null;node('load').disabled=false;refresh();focusImage(id);}
      }
    };
    if(pending)tools.querySelectorAll('button').forEach(button=>button.disabled=true);
  }
  cell.append(tools);
}
function focusImage(id){
  const controls=node('preview').querySelectorAll('[data-png-choose]');
  [...controls].find(button=>button.dataset.pngChoose===id)?.focus();
}

// 出現表は同じ敵を使う複数行をまとめる。必要な範囲だけをDOMへ渡す。
function references(details,items){
  details.hidden=!items.length;
  if(!items.length)return;
  const body=details.querySelector('tbody'),pages=details.querySelector('select');
  details.querySelector('summary').textContent='参照する敵を確認（'+number(items.length)+'件）';
  const count=30;
  pages.parentElement.hidden=items.length<=count;
  function draw(){
    body.replaceChildren();
    const start=Number(pages.value);
    for(const item of items.slice(start,start+count)){
      const info=item.source==='manual'?'手入力':(item.source==='character'?'自作':'DB')+' ID '+item.id;
      addRow(body,item.stageName,item.name,number(item.count));
      body.rows[body.rows.length-1].cells[1].append(element('small',info));
    }
  }
  details.addEventListener('toggle',()=>{
    if(!details.open||pages.length)return;
    for(let i=0;i<items.length;i+=count){
      pages.add(new Option(number(i+1)+'～'+number(Math.min(i+count,items.length))+'件目',String(i)));
    }
    pages.addEventListener('change',draw);draw();
  });
}

// 書出・読込で同じ表を使用。名前、ID、パスはすべて文字列として表示する。
function contents(root,preview,reading=false){
  const panel=node('table').content.cloneNode(true),body=panel.querySelector('tbody');
  addRow(body,'パック情報','manifest.json');
  for(const item of preview.entries){
    const hint=[label[type(item)]];
    if(item.referenceCount)hint.push((item.kind==='stage'?'自作の敵 ':'参照元 ')+number(item.referenceCount)+'行');
    if(item.hasAssets)hint.push('素材テキスト');
    const title=addRow(body,item.name,'');
    title.append(element('small',hint.join('・')));
    if(item.catalogSource)title.append(element('small','既存素材は参照のみ：'+referenceLabel(item.catalogSource)));
    const cell=title.nextElementSibling;
    cell.append(fileLabel(item.path));
    if(item.kind==='character')imageControls(cell,item,reading?preview:null);
  }
  panel.querySelector('[data-pack-summary]').textContent='敵の出現行：自作 '+number(preview.referenceCount)+
    ' ／ DB '+number(preview.catalogCount)+' ／ 手入力 '+number(preview.manualCount)+
    '　素材テキスト '+number(preview.assetsCount)+'件 ／ PNG '+number(preview.pngCount)+'枚';
  references(panel.querySelector('details'),preview.references);
  if(preview.entries.some(item=>item.catalogSource))panel.append(element('p',referenceHint));
  root.replaceChildren(panel);
}

function filter(){
  const mode=node('type').value,query=node('query').value.trim().toLocaleLowerCase('ja-JP');
  let hits=0;
  for(const [id,{item,row}] of rows){
    const matches=mode==='selected'?selected.has(id):!mode||mode===type(item);
    row.hidden=!matches||!item.name.toLocaleLowerCase('ja-JP').includes(query);
    if(!row.hidden)hits++;
  }
  node('hits').textContent=number(hits)+' / '+number(rows.size)+'件';
  node('list').hidden=!hits;
  node('no-match').hidden=!rows.size||!!hits;
  node('empty').hidden=!!rows.size;
}

function refresh(){
  for(const id of images.keys())if(!selected.has('character:'+id))forgetImage(id);
  if(pending&&!selected.has('character:'+pending.id)){
    pending=null;node('load').disabled=false;status();
  }
  const expanded=node('preview').querySelector('details')?.open;
  node('preview').replaceChildren();
  node('error').textContent=node('size').textContent='';
  node('hint').hidden=!!selected.size;
  node('count').textContent='選択中 '+number(selected.size)+'件';
  node('clear').disabled=!selected.size;
  node('export').disabled=true;
  node('dependency').hidden=true;
  needed=[];
  if(!selected.size)return;
  try{
    const result=previewPack(drafts,selected,images);
    if(result.entries.length){
      contents(node('preview'),result);
      if(expanded&&result.references.length)node('preview').querySelector('details').open=true;
    }
    if(result.missing.length){
      const missing=node('missing');missing.replaceChildren();
      for(const item of result.missing){
        const detail=item.available?'未選択':'見つかりません。ステージ作成で選び直してください';
        missing.append(element('li',item.name+'（'+number(item.count)+'行）'+detail));
        if(item.available)needed.push('character:'+item.id);
      }
      node('dependency').hidden=false;
      node('add').hidden=!needed.length;
      node('add').disabled=needed.length+selected.size>studioPackCount;
      if(node('add').disabled){node('error').textContent='必要な敵を含めて '+studioPackCount+'作品まで選択できます。';return;}
    }
    node('error').textContent=result.error;
    if(result.error||result.missing.length)return;
    node('size').textContent=number(result.size)+' B';
    node('export').disabled=!!pending;
  }catch(error){node('error').textContent=error.message;}
}
function choose(){
  for(const [id,{check}] of rows)check.checked=selected.has(id);
  status();filter();refresh();
}
function reload(){
  const prior=selected.size;
  try{drafts=listPackDrafts();}
  catch(error){drafts=[];status(error.message,true);}
  // 他の画面で変更された作品は、以前の選択だけで書き出さない。
  const keep=drafts.filter(item=>{
    const previous=rows.get(key(item))?.item;
    return selected.has(key(item))&&previous?.updatedAt===item.updatedAt&&JSON.stringify(previous.data)===JSON.stringify(item.data);
  });
  selected.clear();for(const item of keep)selected.add(key(item));
  if(drafts.length&&prior!==selected.size)status('別の画面で変更された作品の選択を解除しました。内容を確認してください。');
  const body=node('drafts');
  rows.clear();body.replaceChildren();
  for(const item of drafts){
    const id=key(item),row=body.insertRow(),heading=document.createElement('th');
    const choice=document.createElement('label'),check=document.createElement('input');
    check.type='checkbox';check.checked=selected.has(id);
    choice.append(check,document.createTextNode(item.name));
    heading.scope='row';heading.append(choice);row.append(heading);
    row.insertCell().textContent=label[type(item)];
    const date=new Date(item.updatedAt);
    row.insertCell().append(element('time',Number.isFinite(date.valueOf())?time.format(date):'不明'));
    rows.set(id,{item,row,check});
    check.addEventListener('change',()=>{
      if(check.checked&&selected.size>=studioPackCount){
        check.checked=false;status('選択できる作品は '+studioPackCount+'件までです。ほかの作品のチェックを外してください。',true);return;
      }
      if(check.checked)selected.add(id);else selected.delete(id);
      status();filter();refresh();
      if(row.hidden)node('type').focus();
    });
  }
  filter();refresh();
}

node('name').textContent=filename;
node('limit').textContent='上限 '+number(studioPackCount)+'作品・'+limit+' MiB。PNGは1キャラ1枚、各 '+(studioPngLimit/2**20)+' MiBまで。';
node('type').addEventListener('change',filter);
node('query').addEventListener('input',filter);
node('reset').onclick=()=>{node('type').value=node('query').value='';filter();node('query').focus();};
node('clear').onclick=()=>{selected.clear();choose();node('type').focus();};
node('add').onclick=()=>{
  for(const id of needed)selected.add(id);
  choose();
  if(!node('export').disabled)node('export').focus();
  else node('type').focus();
};
node('export').onclick=async()=>{
  try{
    const chosen=new Set(selected),snapshot=drafts,png=new Map(images);
    const affected=snapshot.filter(item=>item.kind==='character'&&chosen.has(key(item))&&item.data.catalogSource);
    if(affected.length&&!await confirmReferences(affected.map(item=>item.data)))return;
    download(exportPack(snapshot,chosen,png),filename,'application/zip');
    status(number(chosen.size)+'件をまとめた '+filename+' のダウンロードを開始しました。');
  }catch(error){reload();status(error.message,true);}
};

const dialog=node('import'),load=node('load'),file=node('file');
load.onclick=()=>file.click();
file.onchange=async()=>{
  const source=file.files[0];file.value='';
  if(!source||load.disabled||dialog.open)return;
  load.disabled=true;node('preview').inert=true;status('作品パックを確認しています…');
  try{
    if(!/\.kbczip$/i.test(source.name)||source.size>studioPackLimit)
      throw Error(limit+' MiB以下の .kbczip ファイルを選択してください。');
    const preview=await inspectPackFile(source);
    if(preview.error||preview.missing.length)throw Error(preview.error||'必要な自作の敵が含まれていません。');
    contents(node('incoming'),preview,true);
    node('source').textContent=source.name+'（'+number(preview.entries.length)+'件）';
    node('image-hint').hidden=!preview.pngCount;
    node('import-error').textContent='';status();
    incoming=preview;dialog.showModal();
  }catch(error){incoming=undefined;status(error.message,true);}
  finally{node('preview').inert=false;load.disabled=false;if(!dialog.open)load.focus();}
};
node('cancel').onclick=()=>dialog.close();
dialog.addEventListener('close',()=>{incoming=undefined;node('incoming').replaceChildren();load.focus();});
node('save').onclick=()=>{
  if(!incoming||!dialog.open)return;
  try{
    const count=importPack(incoming);
    dialog.close();status(number(count)+'件を新しい作品として追加しました。');
    node('type').value=node('query').value='';reload();
  }catch(error){node('import-error').textContent=error.message;}
};
window.addEventListener('storage',event=>{
  if(!event.key||event.key.startsWith('kbcs:studio:v1:'))reload();
});
window.addEventListener('pageshow',event=>{if(event.persisted)reload();});
reload();
