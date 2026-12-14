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

// 上限・下限は合わせて1項目。特性の指定がない場合、除外や発動率は検索に影響しない。
export function detailFilterCount(state){
  const hasAbility=state.abilities.length>0;
  const options=[state.attackType,state.exclude?.trim(),state.talentMode,state.minForms,state.exactTargets,
    hasAbility&&(state.negate||state.negateAbilities),hasAbility&&state.guaranteed];
  return options.filter(Boolean).length+Object.values(state.ranges).filter(bounds=>bounds.some(value=>value!=='')).length;
}

function showCount(label,text){
  let badge=label.querySelector('.search-filter-count');
  if(!text){badge?.remove();return;}
  if(!badge){
    badge=document.createElement('span');
    badge.className='search-filter-count';
    label.append(badge);
  }
  if(badge.textContent!==text)badge.textContent=text;
  return badge;
}

// 選択数は各分類のアイコンのみ。AND/OR・本能の検索範囲・右側の計算設定は含めない。
export function updateSearchFilterCounts(form,state){
  form.querySelectorAll('.unit-filter-row').forEach((row,index)=>{
    const group=row.querySelector('.db-filter-group');
    const count=group.querySelectorAll('input[type=checkbox]:checked').length;
    const badge=showCount(row.querySelector('.unit-filter-label'),count?count+'件選択':'');
    const id=form.id+'-selection-'+index;
    if(badge&&!badge.id){
      badge.id=id;
      group.setAttribute('aria-describedby',id);
    }else if(!badge&&group.getAttribute('aria-describedby')===id)group.removeAttribute('aria-describedby');
  });
  const count=detailFilterCount(state);
  showCount(form.querySelector(':scope > .unit-related > summary'),count?count+'件':'');
}
