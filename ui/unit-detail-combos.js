import {escapeHtml} from './src/features/units/view.js';

const effects=[[0,'攻撃力'],[1,'体力'],[15,'超ダメージ'],[14,'めっぽう強い'],[16,'打たれ強い']];
const sizes=['小','中','大','超'];

export function setupDetailCombos(database,root,restored){
  root.innerHTML=effects.flatMap(([type,label])=>{
    const source=database.comboEffects[type];
    if(!source)return [];
    const grades=sizes.map((_,grade)=>grade).filter(grade=>source.values[grade]>0&&database.combos.some(combo=>combo.type===type&&combo.grade===grade&&combo.group===-1&&combo.support==='supported'));
    if(!grades.length)return [];
    const choices=[];
    function add(picked,start){
      if(picked.length){
        const bonus=picked.reduce((sum,grade)=>sum+source.values[grade],0);
        choices.push([picked.join(','),picked.map(grade=>sizes[grade]).join('')+' ('+bonus+'%)',bonus]);
      }
      if(picked.length<3)for(let i=start;i>=0;i--)add([...picked,grades[i]],i);
    }
    add([],grades.length-1);
    return '<label>'+label+'<select data-combo-type="'+type+'"><option value="">なし</option>'+
      choices.sort((a,b)=>a[2]-b[2]||a[0].length-b[0].length).map(([value,name])=>
        '<option value="'+value+'">'+escapeHtml(name)+'</option>').join('')+'</select></label>';
  }).join('');
  const select=[...root.querySelectorAll('select')];
  for(const entry of select){
    const value=restored?.[entry.dataset.comboType];
    if(Array.isArray(value)&&[...entry.options].some(option=>option.value===value.join(',')))entry.value=value.join(',');
  }
  return ()=>Object.fromEntries(select.filter(entry=>entry.value).map(entry=>[entry.dataset.comboType,entry.value.split(',').map(Number)]));
}
