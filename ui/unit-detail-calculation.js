import {catalog} from './simulation-profile.js';

async function request(body) {
  const response=await fetch('/api/unit-detail-calculation',{
    method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),
  });
  const result=await response.json();
  if(!response.ok)throw Error(result.error||'計算できませんでした。');
  return result;
}

const numericFields=['probability','duration','percent','health','power','level','resistance','range'];
const addedLabels={'alternate-respawn':'2回生産ごと再生産短縮','orb-nullify':'攻撃無効'};
function detailAbilities(database,unit,form,applied,values){
  const entries=new Map(form.abilities.map(ability=>[ability.key,{...ability}]));
  for(const talent of unit.talents){
    const {kind,key,label}=talent.effect;
    if(applied.includes(talent.index)&&kind==='ability'&&!entries.has(key))entries.set(key,{key,label});
  }
  for(const [key,fields] of Object.entries(values)){
    const other={'wave':'mini-wave','mini-wave':'wave','surge':'mini-surge','mini-surge':'surge'}[key];
    if(other)entries.delete(other);
    const label=entries.get(key)?.label??database.abilities.find(ability=>ability.key===key)?.label??addedLabels[key]??key;
    entries.set(key,{key,label,...fields});
  }
  // 表示用のラベルは既存の元データを使い、数値は生成した戦闘個体から取得する。
  for(const [key,entry] of entries){
    if(entry.support==='unsupported'||Object.hasOwn(values,key))continue;
    if(key==='behemoth'){delete entry.probability;delete entry.duration;continue;}
    if(numericFields.some(field=>entry[field]!=null))entries.delete(key);
  }
  return [...entries.values()];
}

export function createUnitDetailCalculation(database,unit) {
  let lastKey,pending;
  return {
    prepare(input){
      if((database.calculationVersion??database.gameVersion)!==catalog.version)throw Error('DBとお宝・施設の定義の版が一致しません。');
      const body={...input,buildId:database.buildId,unitId:unit.id};
      const key=JSON.stringify(body);
      if(key!==lastKey){
        lastKey=key;
        const calculateForm=async original=>{
          const response=await request({...body,form:original.index});
          const {form,equipment,applied,abilities,targets,stats:native}=response.current;
          const effective=unit.forms.find(item=>item.index===form)??original;
          const entries=detailAbilities(database,unit,effective,applied,abilities);
          const attacks=native.attacks.slice(0,native.hitCount),attack=attacks.reduce((sum,value)=>sum+value,0);
          const foreswings=native.foreswings.slice(0,native.hitCount);
          const attackCycle=native.cycle||null;
          const stats={level:input.level,hp:native.hp,attacks,attack,attackCycle,
            dps:attackCycle?attack*30/attackCycle:null,
            knockbacks:native.knockbacks,speed:native.speed/2,range:native.range/4,
            foreswing:foreswings[0]??null,backswing:native.animation&&foreswings.length?Math.max(0,native.animation-Math.max(...foreswings)):null,
            cost:unit.isSpirit?null:native.cost/100,respawn:unit.isSpirit?null:native.recharge};
          return {form:{...effective,abilities:entries,targets,name:original.name,code:original.code,index:original.index,icon:original.icon,
            foreswings,abilityHits:native.abilityHits.slice(0,native.hitCount)},stats,effective:form,equipment,applied,
            partial:response.precision.status==='partial'};
        };
        pending=Promise.all(unit.forms.map(calculateForm)).then(forms=>({
          forms,calculate:form=>forms.find(item=>item.form.index===form.index),
          damage:(form,hit)=>request({...body,form:form.index,hit}).then(result=>result.damage),
          growth:form=>request({...body,form:form.index,growth:true}).then(result=>result.growth.map(([hp,attack],index)=>({level:index+1,hp,attack}))),
          growthKey:JSON.stringify({...body,level:0}),
        })).catch(error=>{if(lastKey===key)lastKey=null;throw error;});
      }
      return pending;
    },
  };
}
