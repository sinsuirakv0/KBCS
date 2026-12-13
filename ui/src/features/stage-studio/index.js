import {readGameSettings} from '../../shared/browser/game-settings.js';
import {escapeHtml} from '../../shared/game/database-view.js';
import {mountStudioFiles} from '../../shared/ui/studio-files.js';
import {editRows,newStage,rowLimit,stageFields,ruleFields,spawnFields,validateStage} from './model.js';
import {sourceLabel,stagePreview} from './preview.js';
import {mountEnemyPicker} from './picker.js';

const element=key=>document.getElementById('scenario-'+key);
const selected=()=>draft.spawns[index];
let draft,index,deleted,invalidInput;
let singlePair=element('sheet').clientWidth<440;
element('frames').checked=!readGameSettings().seconds;

function status(text,isError=false){
  element('status').textContent=text;
  element('status').dataset.error=String(isError);
}
const files=mountStudioFiles(element('files'),{
  kind:'stage',validate:validateStage,read:()=>draft,write:load,onNew:()=>load(newStage()),onStatus:status,
});

function mountFields(group,fields){
  const inputs={};
  for(const [key,field] of Object.entries(fields)){
    const label=document.createElement('label'),title=document.createElement('span');
    title.textContent=field.label;
    const input=document.createElement(field.choices?'select':'input');
    input.id='scenario-'+group+'-'+key;
    inputs[key]=input;
    if(field.choices)field.choices.forEach((name,i)=>input.add(new Option(name,String(i))));
    else if(field.check)input.type='checkbox';
    else if(field.text){input.type='text';input.maxLength=120;}
    else{input.type='number';input.min=field.min;input.max=field.max;input.step=1;input.inputMode='numeric';}
    if(!field.check)input.required=true;
    input.addEventListener('input',()=>{
      const target=group==='spawn'?selected():draft;
      target[key]=field.check?input.checked:field.text?input.value:field.choices?Number(input.value):
        input.value===''?null:input.valueAsNumber;
      if(group==='spawn'){
        if(key==='name'){target.source='manual';target.id='';}
        refreshRow();
      }
      edited();
    });
    label.append(title,input);
    element(group).append(label);
  }
  return data=>{
    for(const [key,input] of Object.entries(inputs)){
      if(fields[key].check)input.checked=data[key];
      else input.value=data[key]??'';
    }
  };
}
const showBasic=mountFields('basic',stageFields);
const showLimits=mountFields('limits',ruleFields);
const showSpawn=mountFields('spawn',spawnFields);

function preview(){
  const sheet=element('sheet'),error=element('error');
  if(invalidInput){
    invalidInput.removeAttribute('aria-invalid');
    invalidInput.removeAttribute('aria-describedby');
    invalidInput=null;
  }
  let stage;
  try{stage=validateStage(draft);}
  catch(problem){
    error.textContent=problem.message;
    // 非選択の行であっても、修正操作から検査対象を開けるようにする。
    error.dataset.row=problem.row??'';
    error.dataset.field=problem.field??'';
    error.hidden=false;
    sheet.replaceChildren();
    if(problem.field&&(problem.row==null||problem.row===index)){
      const group=problem.row!=null?'spawn':Object.hasOwn(ruleFields,problem.field)?'limits':'basic';
      invalidInput=element(group+'-'+problem.field);
      invalidInput.setAttribute('aria-invalid','true');
      invalidInput.setAttribute('aria-describedby',error.id);
    }
    return;
  }
  error.hidden=true;
  const scroll=sheet.querySelector('.data-sheet-scroll')?.scrollLeft;
  sheet.innerHTML=stagePreview(stage,{seconds:!element('frames').checked,singlePair});
  if(scroll)sheet.querySelector('.data-sheet-scroll')?.scrollTo(scroll,0);
}
function edited(){
  status('');
  files.dirty();
  preview();
}

function rowHtml(row,i){
  const value=(n,unit='')=>n==null?'—':n+unit;
  const interval=row.count===1?'—':value(row.intervalMin)+'〜'+value(row.intervalMax,'F');
  return '<th scope="row">'+(i+1)+'</th><td><button type="button" data-row="'+i+
    '" aria-pressed="'+(i===index)+'">'+escapeHtml(row.name.trim()||'名前なし')+'</button></td>'+
    '<td>'+(row.count===0?'無制限':value(row.count))+'</td><td>'+value(row.first,'F')+'</td><td>'+interval+'</td>'+
    '<td>'+value(row.castle,'%')+'</td><td>'+value(row.health,'%')+' / '+value(row.attack,'%')+'</td>'+
    '<td>'+(row.boss?'ボス '+row.boss:'通常')+'</td>';
}
function showSource(row){
  element('source').textContent=sourceLabel(row)+(row.source==='manual'?'':'（選択時の名前・IDを保持）');
}
function refreshRow(){
  showSource(selected());
  element('rows').rows[index].innerHTML=rowHtml(selected(),index);
}
function selectRow(i){
  index=i;
  const total=draft.spawns.length;
  element('counter').textContent=total+' / '+rowLimit+'行';
  element('selected').hidden=total===0;
  element('empty').hidden=total!==0;
  element('list').hidden=total===0;
  element('add').disabled=element('duplicate').disabled=total>=rowLimit;
  element('up').disabled=index<=0;
  element('down').disabled=index>=total-1;
  element('undo').hidden=!deleted;
  element('rows').innerHTML=draft.spawns.map((row,i)=>'<tr>'+rowHtml(row,i)+'</tr>').join('');
  if(selected()){
    element('row-title').textContent=(index+1)+'行目を編集';
    showSpawn(selected());
    showSource(selected());
    const list=element('list');
    const row=element('rows').rows[index].getBoundingClientRect(),box=list.getBoundingClientRect();
    const top=box.top+list.querySelector('thead').offsetHeight;
    if(row.top<top)list.scrollTop+=row.top-top;
    else if(row.bottom>box.bottom)list.scrollTop+=row.bottom-box.bottom;
  }
}
function view(edit){
  element('editor').hidden=!edit;
  element('view').setAttribute('aria-expanded',String(edit));
  element('view').textContent=edit?'プレビューのみ':'編集に戻る';
}
function load(value){
  draft=value;
  deleted=null;
  showBasic(draft);
  showLimits(draft);
  selectRow(draft.spawns.length?0:-1);
  view(true);
  preview();
}

element('view').addEventListener('click',()=>view(element('editor').hidden));
element('rows').addEventListener('click',event=>{
  const button=event.target.closest('[data-row]');
  if(!button)return;
  selectRow(Number(button.dataset.row));
  preview();
  element('spawn-name').focus();
});
for(const action of ['add','duplicate','remove','up','down','undo']){
  element(action).addEventListener('click',()=>{
    let next;
    if(action==='undo'){
      next=deleted.index;
      draft.spawns.splice(next,0,deleted.row);
      deleted=null;
    }else{
      deleted=action==='remove'?{index,row:selected()}:null;
      next=editRows(draft.spawns,index,action);
    }
    selectRow(next);
    edited();
    if(!selected())element('add').focus();
    else if(action==='add'||action==='duplicate'||action==='undo')element('spawn-name').select();
  });
}
mountEnemyPicker(element,chosen=>{
  Object.assign(selected(),chosen);
  showSpawn(selected());
  refreshRow();
  edited();
});
element('frames').addEventListener('change',preview);
load(newStage());
new ResizeObserver(([entry])=>{
  const narrow=entry.contentRect.width<440;
  if(narrow!==singlePair){singlePair=narrow;preview();}
}).observe(element('sheet'));
