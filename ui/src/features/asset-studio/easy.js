import {createAssetProject,updateCell} from './project.js';

const operations=['親','画像ID','分割','重なり','位置X','位置Y','基準X','基準Y','拡縮XY','拡縮X','拡縮Y','回転','不透明度','X反転','Y反転'];

// 部位の後ろの基準値・設定行や、動きのトラック行は直接書き換えない。
export function easyGroups(type,file){
  if(!file)return [];
  const {parsed}=file;
  if(type==='mamodel')return parsed.parts.map(part=>({
    label:'#'+part.index+' '+(part.name||'分割 #'+part.imageIndex),
    start:part.index,count:1,columns:part.parent<0?[6,7,10,8,9]:[4,5,6,7,10,8,9],
  }));
  if(type==='imgcut')return parsed.cuts.map(cut=>({
    label:'#'+cut.index+' '+cut.name,start:cut.index,count:1,columns:[0,1,2,3],
  }));
  let offset=0;
  return parsed.tracks.map((track,index)=>{
    const start=offset+1,count=track.keys.length;
    offset=start+count;
    return {
      label:'#'+index+' 部位 #'+track.partIndex+'・'+operations[track.property],
      start,count,columns:track.property>=4&&track.property<=12?[0,1]:[],
    };
  });
}

// 正規化や再出力は行わず、選んだ行の変更列だけを原文に反映する。
export function editEasy(texts,type,group,rowIndex,row,changes,image){
  if(!row||rowIndex<group.start||rowIndex>=group.start+group.count)throw Error('編集する行を選択してください。');
  let text=texts[type];
  for(const [key,value] of Object.entries(changes)){
    const column=Number(key);
    if(!group.columns.includes(column))throw Error('この項目は詳細で編集してください。');
    if(!Number.isInteger(value)||value< -2147483648||value>2147483647)throw Error('32ビット整数を指定してください。');
    if(value===row.values[column])continue;
    if(type==='imgcut'&&column>=2&&value<1)throw Error('分割の幅と高さは1px以上にしてください。');
    text=updateCell(text,row,column,value);
  }
  if(text===texts[type])return null;
  const next={...texts,[type]:text};
  return {next,result:createAssetProject(next,image)};
}

export function cropRectangle(start,end){
  const x=Math.min(start.x,end.x),y=Math.min(start.y,end.y);
  const w=Math.abs(start.x-end.x),h=Math.abs(start.y-end.y);
  return w&&h?[x,y,w,h]:null;
}

export function mountEasyEditor({el,listen,select,edit,getFrame,undo}){
  const pick=el('easyPick'),panel=el('easyControls'),crop=el('easyCrop');
  pick.innerHTML='<label><span></span><select></select></label><label>キー<select></select></label>';
  panel.innerHTML='<h3 class="studio-heading"></h3><p class="studio-note"></p>'+
    '<div class="asset-steps"></div><div class="studio-toolbar"></div>'+
    '<p class="studio-status" data-error="true"></p><button type="button" data-easy="undo">直前の調整を戻す</button>';
  crop.innerHTML='<h3 class="studio-heading">分割する範囲をドラッグ <small>Escで取消</small></h3>'+
    '<div class="asset-sheet" tabindex="-1"><canvas aria-label="分割元のPNG"></canvas><span></span></div>';
  const [groupSelect,keySelect]=pick.querySelectorAll('select');
  const fields=panel.querySelector('.asset-steps'),actions=panel.querySelector('.studio-toolbar');
  const back=panel.querySelector('[data-easy=undo]'),error=panel.querySelector('.studio-status');
  const sheet=crop.querySelector('.asset-sheet'),canvas=sheet.querySelector('canvas'),box=sheet.querySelector('span');
  let type,file,image,project,groups,group,index,row,drag;

  function updateBox([x,y,w,h]){
    const pw=100/image.naturalWidth,ph=100/image.naturalHeight;
    Object.assign(box.style,{left:x*pw+'%',top:y*ph+'%',width:w*pw+'%',height:h*ph+'%'});
  }
  function point(event){
    const rect=sheet.getBoundingClientRect();
    const pixel=(ratio,size)=>Math.round(Math.max(0,Math.min(1,ratio))*size);
    return {x:pixel((event.clientX-rect.left)/rect.width,image.naturalWidth),
      y:pixel((event.clientY-rect.top)/rect.height,image.naturalHeight)};
  }
  function cancelDrag(){
    if(!drag)return;
    const {id}=drag;
    drag=null;
    if(sheet.hasPointerCapture(id))sheet.releasePointerCapture(id);
    updateBox(row.values);
  }
  listen(sheet,'pointerdown',event=>{
    if(crop.hidden||drag||!event.isPrimary||event.button!==0)return;
    sheet.focus({preventScroll:true});sheet.setPointerCapture(event.pointerId);
    drag={id:event.pointerId,start:point(event)};
  });
  listen(sheet,'pointermove',event=>{
    if(drag&&drag.id===event.pointerId)updateBox(cropRectangle(drag.start,point(event))??row.values);
  });
  listen(sheet,'pointerup',event=>{
    if(!drag||drag.id!==event.pointerId)return;
    const area=cropRectangle(drag.start,point(event));
    cancelDrag();if(area)change(area);
  });
  for(const event of ['pointercancel','lostpointercapture'])listen(sheet,event,cancelDrag);
  listen(sheet,'keydown',event=>{if(event.key==='Escape'&&drag){event.preventDefault();cancelDrag();}});
  function showSheet(){
    crop.hidden=type!=='imgcut'||!image||!row;
    if(crop.hidden){canvas.width=canvas.height=1;return;}
    const scale=Math.min(Math.max(1,320/image.naturalWidth),1024/image.naturalWidth,640/image.naturalHeight);
    canvas.width=Math.max(1,Math.round(image.naturalWidth*scale));
    canvas.height=Math.max(1,Math.round(image.naturalHeight*scale));
    const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=false;
    ctx.drawImage(image,0,0,canvas.width,canvas.height);
    updateBox(row.values);
  }
  function addAction(name,text){
    const button=document.createElement('button');
    button.type='button';button.textContent=text;button.dataset.easy=name;
    actions.append(button);
  }
  function field(column){
    const label=document.createElement('div');
    const name=type==='maanim'&&column===0?'時刻 (F)':row.names[column];
    label.innerHTML='<span></span><button type="button" data-step="-1">−</button>'+
      '<input type="number" step="1" required><button type="button" data-step="1">＋</button>';
    label.firstChild.textContent=name;
    const input=label.querySelector('input');
    input.dataset.easyCell=column;input.setAttribute('aria-label',name);
    input.min=type==='imgcut'?(column<2?0:1):-2147483648;input.max=2147483647;
    if(type==='maanim'&&column===0){input.min=-18000;input.max=18000;}
    for(const button of label.querySelectorAll('button'))button.setAttribute('aria-label',name+(button.dataset.step==='1'?'を増やす':'を減らす'));
    fields.append(label);
  }
  function values(){
    for(const input of fields.querySelectorAll('input'))input.value=row.values[input.dataset.easyCell];
    if(!crop.hidden)updateBox(row.values);
    if(type==='maanim'&&row&&keySelect.selectedIndex>=0){
      keySelect.selectedOptions[0].textContent='#'+keySelect.selectedIndex+'・'+row.values[0]+'F';
    }
  }
  function change(changes){
    error.textContent=edit(group,index,row,changes)??'';
    values();
  }
  listen(fields,'change',event=>{
    const input=event.target;
    if(input.matches('input'))change({[input.dataset.easyCell]:input.valueAsNumber});
  });
  listen(fields,'keydown',event=>{
    const input=event.target;if(!input.matches('input')||event.isComposing)return;
    // 入力途中の値だけを先に戻す。変更がなければEscを狭幅のパネルへ渡す。
    if(event.key==='Escape'&&input.value!==String(row.values[input.dataset.easyCell])){
      event.preventDefault();
      input.value=row.values[input.dataset.easyCell];
    }
    if(event.key==='Enter'){event.preventDefault();change({[input.dataset.easyCell]:input.valueAsNumber});}
  });
  listen(fields,'click',event=>{
    const step=event.target.dataset.step;if(!step)return;
    const column=event.target.parentNode.querySelector('input').dataset.easyCell;
    change({[column]:row.values[column]+Number(step)});
  });
  listen(actions,'click',event=>{
    const action=event.target.dataset.easy;
    if(action==='shrink'||action==='grow'){
      const ratio=action==='shrink'?0.9:1.1;
      change({8:Math.round(row.values[8]*ratio),9:Math.round(row.values[9]*ratio)});
    }
    if(action==='whole')change([0,0,image.naturalWidth,image.naturalHeight]);
    if(action==='frame')change({0:getFrame()});
    if(action==='center'||action==='bottom'){
      const cut=project.imgcut.cuts[row.values[2]];
      change({6:Math.floor(cut.width/2),7:action==='center'?Math.floor(cut.height/2):cut.height});
    }
  });
  listen(back,'click',undo);
  function chooseKey(seek){
    cancelDrag();error.textContent='';
    index=group.count?group.start+Math.max(0,keySelect.selectedIndex):group.start-1;
    row=group.count?file.rows[index]:null;
    select(index,seek&&type==='maanim'&&row?row.values[0]:null);
    values();
  }
  function chooseGroup(offset=0,seek=false){
    cancelDrag();
    group=groups[groupSelect.selectedIndex];
    keySelect.replaceChildren();keySelect.parentElement.hidden=type!=='maanim'||!group.count;
    if(!keySelect.parentElement.hidden){
      const options=document.createDocumentFragment();
      for(let i=0;i<group.count;i++)options.append(new Option('#'+i+'・'+file.rows[group.start+i].values[0]+'F',i));
      keySelect.append(options);keySelect.selectedIndex=offset;
    }
    fields.replaceChildren();actions.replaceChildren();crop.hidden=true;
    chooseKey(seek);
    panel.querySelector('h3').textContent={mamodel:'部位 ',imgcut:'分割 ',maanim:'トラック '}[type]+group.label;
    let hint='';
    if(!row)hint='キーがありません。詳細で追加してください。';
    else if(!group.columns.length)hint='参照先や反転の変更は「詳細（元テキスト）」を使います。';
    else if(type==='mamodel'){
      const model=file.parsed;
      hint=(row.values[0]<0?'親なし。基準点を中心に回転。':'親からの相対位置。')+
        ' 拡縮 '+model.scaleUnit+'＝等倍、角度 '+model.angleUnit+'＝1周。';
      addAction('shrink','縮小 ×0.9');addAction('grow','拡大 ×1.1');
      if(project?.imgcut.cuts[row.values[2]]){
        addAction('center','中央に合わせる');addAction('bottom','下辺に合わせる');
      }
    }else if(type==='imgcut'){
      hint=image?'PNG内の位置と大きさ（px）。':'PNGを開くとドラッグで範囲を指定できます。';
      if(image)addAction('whole','PNG全体');
    }else{
      hint='キーの順序を保ちます。負の時刻の表示は0Fです。';
      if(project)addAction('frame','表示中のFを使う');
    }
    panel.querySelector('p').textContent=hint;
    if(row)group.columns.forEach(field);
    showSheet();values();
  }
  listen(groupSelect,'change',()=>chooseGroup(0,true));
  listen(keySelect,'change',()=>chooseKey(true));
  function show(state){
    cancelDrag();error.textContent='';
    ({type,file,image,project}=state);
    back.disabled=!state.canUndo;
    if(state.edited){row=file.rows[index];values();return;}
    groups=easyGroups(type,file);
    groupSelect.replaceChildren();keySelect.replaceChildren();
    pick.hidden=!groups.length;panel.hidden=pick.hidden;crop.hidden=true;
    if(!groups.length){canvas.width=canvas.height=1;return;}
    groupSelect.previousElementSibling.textContent={mamodel:'部位',imgcut:'分割',maanim:'トラック'}[type];
    const options=document.createDocumentFragment();
    groups.forEach((item,i)=>options.append(new Option(item.label,i)));
    groupSelect.append(options);
    groupSelect.selectedIndex=Math.max(0,groups.findIndex(item=>state.record<item.start+item.count));
    const offset=Math.max(0,state.record-groups[groupSelect.selectedIndex].start);
    chooseGroup(Math.min(offset,Math.max(0,groups[groupSelect.selectedIndex].count-1)));
  }
  return {show,cancelDrag,choosePart(part){
    if(type!=='mamodel'||!groups[part])return;
    groupSelect.selectedIndex=part;chooseGroup();
  }};
}
