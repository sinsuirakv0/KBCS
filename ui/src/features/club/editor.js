import {records,goldFields,fields,ratios,layers,initialState,restoreState,readInteger,readCounter,counterKeys,playTime,
  layerDefaults,resolveCard,canvasSize,displayExpiry} from './model.js';
import {loadClubArt,loadPortrait,readPhoto} from './assets.js';
import {drawCard} from './draw.js';
import {crowdedLabels} from './layout.js';
import {mountPicker,portraitName} from './picker.js';
import {mountGestures} from './gestures.js';
import {savePng} from './png.js';

const get=name=>document.getElementById('club-'+name);
const all=selector=>Array.from(document.querySelectorAll(selector));
const preview=get('preview'),large=get('large'),note=get('result'),source=get('source');
const storageKey='kbcs:club:editor:v1';
let state;
try{state=restoreState(sessionStorage.getItem(storageKey));}catch{state=initialState();}
function remember(){
  const saved={...state};
  for(const [key,value] of Object.entries(initialState())){
    if(counterKeys.has(key)){
      // A hidden gold field may still hold an incomplete edit.
      try{saved[key]=readCounter(saved[key],key,key,key==='memberNumber'?-1:0);}catch{saved[key]=value;}
    }else if(typeof value==='number')saved[key]=saved[key]===''?value:Number(saved[key]);
  }
  try{sessionStorage.setItem(storageKey,JSON.stringify(saved));}catch{}
}

const photos=Object.fromEntries(Object.keys(layers).map(key=>[key,layerDefaults()]));
const currentLayer=()=>photos[state.layer];
let art,portrait,geometry,model,loading,saving;
let loadToken,photoToken=0,photoPending=false;

function makeFields(id,rows){
  for(const [key,text,min,max] of rows){
    const label=document.createElement('label');
    const field=document.createElement('input');
    label.className='club-field';
    field.type=max===null?'text':'number';field.name=key;field.required=true;
    if(max!==null){field.min=min;field.max=max;field.step='1';}
    field.inputMode='numeric';
    label.append(text,field);
    get(id).append(label);
  }
}
makeFields('fields',records);
makeFields('gold-fields',goldFields);
makeFields('medals',fields.filter(([key])=>key.startsWith('abyss')));
for(const [name,[w,h]] of Object.entries(ratios))get('ratio').add(new Option(name+'  '+w+'×'+h,name));
get('ratio').add(new Option('端末サイズを指定','custom'));
for(let i=1;i<=4;i++)get('scale').add(new Option(i+' 倍',i));
const inputs=new Map(all('.club-pane [name]').map(input=>[input.name,input]));
const transforms=all('[data-transform]');
function valuesToForm(){
  for(const [key,input] of inputs){
    if(input.type==='checkbox')input.checked=!!state[key];else input.value=state[key];
  }
}
function setVisible(selector,visible){
  for(const el of all(selector))el.hidden=!visible;
}
function visibility(){
  const gold=state.mode==='gold';
  for(const button of all('[data-mode]'))button.setAttribute('aria-pressed',String(button.dataset.mode===state.mode));
  setVisible('[data-gold]',gold);setVisible('[data-normal]',!gold);
  setVisible('[data-periods]',state.fromPeriods);setVisible('[data-manual]',!state.fromPeriods);
  inputs.get('time').disabled=!state.unlock;
  inputs.get('continueButton').disabled=state.nextPurchased;
  setVisible('[data-insets]',state.safeMode==='manual');
  setVisible('[data-pixel-size]',state.ratio==='custom');
  get('paper').hidden=state.layer!=='card';
  get('paper-label').value=state.cardOpacity+'%';
}
function reflectLayer(){
  const layer=currentLayer();
  get('photo-name').textContent=layer.name||'差し替えなし';
  get('transform').hidden=!layer.image;
  preview.classList.toggle('club-editable',!!layer.image);
  if(layer.image)preview.tabIndex=0;else preview.removeAttribute('tabindex');
  for(const input of transforms)input.value=layer[input.dataset.transform];
  get('zoom-label').value=layer.scale+'%';
  get('alpha-label').value=layer.opacity+'%';
  get('hint').textContent=layer.image?'「'+layers[state.layer]+'」をドラッグ・矢印キーで移動、ホイール・ピンチ・＋／−キーで拡大縮小。':
    '会員情報や画像を変更すると、ここに反映されます。';
}
function activePortrait(){
  return photos.character.image&&!photos.character.profile?'差し替え画像':portrait?portraitName(portrait.entry):'簡易表示';
}
function syncActions(){
  for(const button of all('[data-save]'))button.disabled=!model||!!loading||!!saving||photoPending;
  for(const button of all('[data-pick]'))button.disabled=!art||!!loading||photoPending;
  get('reload').disabled=!!loading;
  for(const name of ['choose','remove','recenter'])get(name).disabled=photoPending;
  get('expand').disabled=!model;
  get('board').setAttribute('aria-busy',String(!!loading||photoPending));
}
function describe(){
  const {screen:s,scale}=model;
  const {width,height}=canvasSize(s,scale);
  const extra=model.gold?[
    displayExpiry(model.expires)+'まで',model.nextPurchased?'追加購入済':'',
    model.stampMatches?'スタンプ '+model.stampDays+' / 20':'スタンプ対象外',
  ].filter(Boolean):[];
  get('membership').textContent=[model.gold?'ゴールド':'通常',...extra].join(' ・ ');
  get('values').textContent='ランク '+model.userRank+' ・ メダル '+model.medalCount+' ・ '+model.playHours+'時間'+model.playMinutes+'分';
  get('character').textContent=activePortrait();
  const crowded=crowdedLabels(model,art);
  get('warning').textContent=crowded.length?crowded.join('・')+'が見出しと重なります。本家と同じ固定位置のまま出力します。':'';
  get('geometry').textContent='論理 '+s.width+'×'+s.height+' ・ 左右の枠 '+s.left+' / '+s.right+' ・ 上下の移動 '+s.vertical+
    (s.black?' ・ 黒帯 '+s.black:'');
  get('size').textContent=width+' × '+height+' px（PNG）';
  get('inset-note').textContent=s.pixelWidth*2<s.pixelHeight*3?'3:2未満は左右枠なし。上下に表示を広げます。':
    state.safeMode==='none'?'余白なし。横長でも木枠は表示しません。':
    '指定余白（左・右・上・下） '+[s.insetLeft,s.insetRight,s.insetTop,s.insetBottom].join(' / ')+' px。左右は大きい方を採用します。';
  for(const option of get('scale').options){
    const n=Number(option.value);
    option.textContent=n+' 倍  '+s.pixelWidth*n+'×'+s.pixelHeight*n;
  }
}

function showFieldError(error){
  const input=inputs.get(error.key)||transforms.find(el=>el.dataset.transform===error.key);
  if(input){
    input.setAttribute('aria-invalid','true');
    const text=document.createElement('span');
    text.className='club-field-error studio-status';text.id='club-invalid';text.dataset.error='true';
    text.textContent=error.message;
    input.setAttribute('aria-describedby',text.id);
    input.closest('label').after(text);
  }
  get('alert').textContent=error.message+'　プレビューは更新されていません。';
}
function paint(){
  model=null;
  get('invalid')?.remove();
  for(const el of all('.club-pane [aria-invalid]')){
    el.removeAttribute('aria-invalid');el.removeAttribute('aria-describedby');
  }
  get('alert').textContent='';
  try{
    if(currentLayer().image)for(const field of transforms){
      const key=field.dataset.transform;
      readInteger(field.value,key,key==='x'?'横位置':key==='y'?'縦位置':'値',Number(field.min),Number(field.max));
    }
    const resolved=resolveCard(state);
    geometry=drawCard(preview,resolved,art,photos,portrait);
    model=resolved;
    describe();remember();
  }catch(error){model=null;showFieldError(error);}
  syncActions();
}
let scheduled=false;
function schedule(){
  if(scheduled)return;
  scheduled=true;
  requestAnimationFrame(()=>{scheduled=false;paint();});
}
function refresh(){
  visibility();reflectLayer();paint();
}

async function reloadArt(){
  loadToken?.abort();
  const controller=loadToken=new AbortController();
  const {signal}=controller;
  loading=true;source.textContent='統合データを確認中…';syncActions();
  try{
    const loaded=await loadClubArt(signal);
    if(signal.aborted)return;
    const catalog=loaded.catalog;
    const row=catalog.rows.find(r=>r.key===state.portrait);
    let next=loaded.defaultPortrait;
    if(row&&row.key!=='default'){
      try{next=await loadPortrait(loaded,row,signal);}catch{
        if(signal.aborted)return;
      }
    }
    if(signal.aborted)return;
    const replaced=next.entry.key!==state.portrait;
    art=loaded;portrait=next;state.portrait=next.entry.key;
    if(photos.character.profile||!photos.character.image){
      const previous=photos.character;
      photos.character=next.entry.key==='default'?layerDefaults():profileLayer(next,previous);
    }
    source.textContent='統合データ '+catalog.version+' ・ '+(catalog.rows.length-1).toLocaleString('ja')+'形態'+
      (replaced?'。前の画像が見つからないため標準に戻しました。':'');
    get('setup').hidden=true;
  }catch(error){
    if(signal.aborted)return;
    controller.abort();
    art=null;portrait=null;
    if(photos.character.profile)photos.character=layerDefaults();
    source.textContent='簡易表示：'+error.message;
    get('setup').hidden=false;
  }finally{
    if(loadToken===controller){loading=false;refresh();}
  }
}

function profileLayer(next,previous=layerDefaults()){
  return {...previous,image:next.image,source:next.cut,profile:true,name:portraitName(next.entry)};
}
function choosePortrait(next){
  portrait=next;
  state.portrait=next.entry.key;
  state.layer='character';inputs.get('layer').value='character';
  photos.character=profileLayer(next);
  get('photo-error').textContent='';
  refresh();
}
mountPicker({state:()=>state,art:()=>art,onSelect:choosePortrait});
mountGestures(preview,()=>({geometry,key:state.layer,layer:currentLayer()}),()=>{reflectLayer();schedule();});

for(const [key,input] of inputs)input.addEventListener('input',()=>{
  state[key]=input.type==='checkbox'?input.checked:input.value;
  if(key==='layer'){get('photo-error').textContent='';reflectLayer();}
  visibility();paint();
});
for(const button of all('[data-mode]'))button.addEventListener('click',()=>{
  state.mode=button.dataset.mode;
  visibility();paint();
});
for(const button of all('[data-studio-open]'))button.addEventListener('click',()=>{
  const side=button.dataset.studioOpen,panel=document.getElementById('workspace-'+side);
  if(panel.hidden)document.querySelector('[data-workspace-toggle="'+side+'"]').click();
  panel.querySelector('.club-pane input:not([type=hidden]),.club-pane select')?.focus();
});
for(const button of all('.club-dialog [data-close]'))button.addEventListener('click',()=>button.closest('dialog').close());
get('expand').addEventListener('click',()=>{
  get('large-status').textContent='';
  get('large-board').append(preview);large.showModal();
});
large.addEventListener('close',()=>get('board').append(preview));
get('use-frames').addEventListener('click',()=>{
  try{
    const time=playTime(get('frames').value);
    Object.assign(state,time);
    inputs.get('playHours').value=time.playHours;
    inputs.get('playMinutes').value=time.playMinutes;
    get('frame-error').textContent='';
    paint();
  }catch(error){get('frame-error').textContent=error.message;}
});
get('reset').addEventListener('click',()=>get('confirm').showModal());
get('confirm-reset').addEventListener('click',()=>{
  state=initialState();
  photoToken++;photoPending=false;
  for(const key of Object.keys(layers))photos[key]=layerDefaults();
  portrait=art?.defaultPortrait;
  get('frames').value='0';get('frame-error').textContent='';get('photo-error').textContent='';
  note.textContent='';
  get('confirm').close();
  valuesToForm();refresh();
  if(loading)reloadArt();
});

for(const field of transforms)field.addEventListener('input',()=>{
  const key=field.dataset.transform;
  if(field.value!==''&&field.validity.valid)currentLayer()[key]=Number(field.value);
  if(field.type==='range'){
    get(key==='scale'?'zoom-label':'alpha-label').value=field.value+'%';
  }
  paint();
});
get('recenter').addEventListener('click',()=>{Object.assign(currentLayer(),layerDefaults());refresh();});
get('remove').addEventListener('click',()=>{
  if(state.layer==='character'&&currentLayer().profile){
    state.portrait='default';portrait=art?.defaultPortrait;
  }
  photos[state.layer]=state.layer==='character'&&portrait&&state.portrait!=='default'?profileLayer(portrait):layerDefaults();
  get('photo-error').textContent='';
  refresh();
});
get('choose').addEventListener('click',()=>get('file').click());
get('file').addEventListener('change',async e=>{
  const file=e.target.files?.[0];
  if(!file)return;
  e.target.value='';
  const key=state.layer,token=++photoToken;
  photoPending=true;syncActions();get('photo-error').textContent='';
  try{
    const image=await readPhoto(file);
    if(token!==photoToken)return;
    photos[key]={...layerDefaults(),image,name:file.name};
    note.textContent=layers[key]+'を差し替えました。';
    refresh();
  }catch(error){
    if(token===photoToken)get('photo-error').textContent='画像を開けません。'+error.message;
  }finally{
    if(token===photoToken){photoPending=false;syncActions();}
  }
});
for(const button of all('[data-save]'))button.addEventListener('click',async ()=>{
  paint();
  if(!model||saving||loading||photoPending)return;
  const output=document.createElement('canvas');
  const message=text=>{note.textContent=text;get('large-status').textContent=text;};
  try{
    saving=true;syncActions();message('PNGを作成中…');
    drawCard(output,model,art,photos,portrait,model.scale);
    await savePng(output,state.mode);
    message(output.width+' × '+output.height+' px のPNGをダウンロードに渡しました。');
  }catch(error){message(error.message);}
  finally{output.width=output.height=1;saving=false;syncActions();}
});
get('reload').addEventListener('click',reloadArt);
valuesToForm();visibility();reflectLayer();reloadArt();
