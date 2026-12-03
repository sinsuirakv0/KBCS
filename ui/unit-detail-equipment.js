import {chooseEquipment,equipmentKind,equipmentKinds,equipmentRestriction,setEquipment} from './formation-equipment.js';
import {atlasImageHtml,escapeHtml,propertyIconHtml} from './src/shared/game/database-view.js';

// Web版KBCと同じ本家の空枠・装着台座を使用する。
const slotAtlas={path:'Image/img022_ja.png',width:1024,height:971,icons:{empty:[425,714,95,95],equipped:[1,868,89,89]}};

export function detailOrbArt(database,item,size){
  const backdrop=atlasImageHtml(database,slotAtlas,item?'equipped':'empty',size);
  return backdrop+(item?.layers??[]).map(layer=>
    atlasImageHtml(database,{...layer,icons:{layer:layer.rect}},'layer',size)).join('');
}

export function createUnitDetailEquipment(database,root,member,onChange){
  const title=propertyIconHtml(database,'orb-label','本能玉',42,false);
  const art=item=>detailOrbArt(database,item,38);
  const option=(value,name)=>'<option value="'+escapeHtml(value)+'">'+escapeHtml(name)+'</option>';
  const dialog=document.createElement('dialog');
  dialog.className='db-dialog unit-detail-orb-picker';
  dialog.setAttribute('aria-labelledby','unit-detail-orb-title');
  dialog.innerHTML='<form><div class="db-toolbar"><h2 id="unit-detail-orb-title">本能玉を選択</h2><button type="button" data-close>閉じる</button></div>'+
    '<div class="db-toolbar"><span class="unit-detail-orb-art" data-preview aria-hidden="true"></span><label>種類・属性<select name="kind"></select></label><label>等級<select name="grade"></select></label></div>'+
    '<p data-description class="db-meta"></p><div class="db-toolbar"><button type="button" data-remove>外す</button><button type="submit" data-apply>装着して反映</button></div></form>';
  document.body.append(dialog);

  const form=dialog.querySelector('form'),{kind,grade}=form.elements;
  const remove=dialog.querySelector('[data-remove]'),apply=dialog.querySelector('[data-apply]');
  let items,selection,kinds,index,loading,key;

  function paint(){
    if(!items||!selection)return;
    const next=JSON.stringify([selection,member.orbs]);
    if(next===key)return;
    key=next;
    kinds=equipmentKinds(items,selection.allowed);
    const focused=document.activeElement?.dataset.orbSlot;
    root.innerHTML=title+'<div class="unit-detail-orb-slots">'+selection.slots.map((slot,position)=>{
      const id=member.orbs[position],item=items.get(id);
      const reason=equipmentRestriction(selection,slot,item,id!=null&&!selection.allowed.includes(id));
      const title='本能玉'+(position+1)+' '+(item?.name??(id==null?'未装着':'ID '+id))+(reason?'・'+reason:'');
      const condition=slot.unsupportedCondition!=null?'解放条件未対応':slot.minimumLevel?'Lv'+slot.minimumLevel+'以上':selection.formLocked?'第3形態以降':'';
      return '<div><button type="button" data-orb-slot="'+position+'" aria-label="'+escapeHtml(title)+'" title="'+escapeHtml(title)+'"'+(!slot.unlocked&&id==null?' disabled':'')+'>'+
        '<span class="unit-detail-orb-art" aria-hidden="true">'+art(item)+'</span></button>'+
        (condition?'<small>'+escapeHtml(condition)+'</small>':'')+'</div>';
    }).join('')+'</div>';
    if(focused!=null)root.querySelector('[data-orb-slot="'+focused+'"]')?.focus({preventScroll:true});
  }

  function read(){
    return kinds.get(kind.value)?.find(item=>item.equipment.gradeID===Number(grade.value));
  }

  function updatePicker(previousGrade,retained){
    const grades=kinds.get(kind.value)??[];
    grade.innerHTML=grades.length?grades.map(item=>option(item.equipment.gradeID,item.gradeName)).join(''):option('',retained?.gradeName??'—');
    if(grades.length)grade.value=chooseEquipment(grades,previousGrade).equipment.gradeID;
    grade.disabled=kind.disabled||!grades.length;
    showPreview(retained);
  }

  function showPreview(retained){
    const item=read()??retained;
    dialog.querySelector('[data-preview]').innerHTML=art(item);
    dialog.querySelector('[data-description]').textContent=item?.description??'';
    apply.disabled=kind.disabled||!read();
  }

  function open(slot){
    index=slot;
    const id=member.orbs[index],item=items.get(id),active=item&&selection.allowed.includes(id);
    kind.innerHTML=option('',item&&!active?item.kindName:'種類を選択')+[...kinds].map(([value,grades])=>option(value,grades[0].kindName)).join('');
    kind.value=active?equipmentKind(item):'';
    kind.disabled=!selection.slots[index].unlocked;
    remove.disabled=id==null;
    updatePicker(item?.equipment.gradeID,item);
    dialog.showModal();
  }

  function save(id){
    setEquipment(member,index,id);
    dialog.close();
    paint();
    root.querySelector('[data-orb-slot="'+index+'"]')?.focus({preventScroll:true});
    onChange();
  }

  function load(){
    if(items)return Promise.resolve();
    if(loading)return loading;
    root.textContent='本能玉を読み込み中…';
    loading=fetch('/api/formation-equipment').then(async response=>{
      const data=await response.json();
      if(!response.ok)throw Error(data.error||'本能玉を取得できませんでした。');
      items=new Map(data.items.map(item=>[item.id,item]));
      paint();
    }).catch(error=>{
      root.innerHTML='<span role="status">'+escapeHtml(error.message)+'</span> <button type="button" data-retry>再読み込み</button>';
    }).finally(()=>{loading=null;});
    return loading;
  }

  root.addEventListener('click',event=>{
    const button=event.target.closest('[data-orb-slot]');
    if(button)open(Number(button.dataset.orbSlot));
    if(event.target.closest('[data-retry]'))load();
  });
  kind.addEventListener('change',()=>updatePicker(grade.value===''?undefined:Number(grade.value)));
  grade.addEventListener('change',()=>showPreview());
  dialog.querySelector('[data-close]').addEventListener('click',()=>dialog.close());
  remove.addEventListener('click',()=>save(null));
  form.addEventListener('submit',event=>{
    event.preventDefault();
    const item=read();
    if(item&&selection.slots[index].unlocked&&selection.allowed.includes(item.id))save(item.id);
  });

  return {async readItems(ids){
    if(!ids.length)return [];
    await load();
    return ids.map(id=>items?.get(id)).filter(Boolean);
  },update(value){
    selection=value;
    if(items)paint();else if(!root.textContent)load();
  }};
}
