import {catalog} from './simulation-profile.js';

async function request(body,signal) {
  const response=await fetch('/api/unit-detail-calculation',{
    method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal,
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
    if(entries.get(key)?.support==='unsupported')continue;
    const other={'wave':'mini-wave','mini-wave':'wave','surge':'mini-surge','mini-surge':'surge'}[key];
    if(other)entries.delete(other);
    const label=entries.get(key)?.label??database.abilities.find(ability=>ability.key===key)?.label??addedLabels[key]??key;
    entries.set(key,{key,label,...fields});
  }
  // 表示用のラベルは既存の元データを使い、数値は生成した戦闘個体から取得する。
  for(const [key,entry] of entries){
    if(entry.support==='unsupported'||Object.hasOwn(values,key))continue;
    // 列56・117は固定フラグ。表示用の100%は動的な耐性10種の返却行には含まれない。
    if(key==='shock-immune'||key==='delay-immune')continue;
    if(key==='behemoth'){delete entry.probability;delete entry.duration;continue;}
    if(numericFields.some(field=>entry[field]!=null))entries.delete(key);
  }
  return [...entries.values()];
}

function detailBody(database,unit,input){
  if((database.calculationVersion??database.gameVersion)!==catalog.version)throw Error('DBとお宝・施設の定義の版が一致しません。');
  return {...input,buildId:database.buildId,unitId:unit.id};
}

function calculateForm(database,unit,original,current,level,precision){
  const {equipment,applied,abilities,targets,wait,stats:native}=current;
  const entries=detailAbilities(database,unit,original,applied,abilities);
  const attacks=native.attacks.slice(0,native.hitCount),attack=attacks.reduce((sum,value)=>sum+value,0);
  const foreswings=native.foreswings.slice(0,native.hitCount);
  const attackCycle=native.cycle||null;
  const stats={level,hp:native.hp,attacks,attack,attackCycle,attackWait:wait,
    dps:attackCycle?attack*30/attackCycle:null,
    knockbacks:native.knockbacks,speed:native.speed/2,range:native.range/4,
    foreswing:foreswings[0]??null,backswing:native.animation&&foreswings.length?Math.max(0,native.animation-Math.max(...foreswings)):null,
    wait:attackCycle&&native.animation?Math.max(0,attackCycle-native.animation+1):null,
    cost:unit.isSpirit?null:native.cost/100,respawn:unit.isSpirit?null:native.recharge};
  const issues=precision?.issues??current.issues??[];
  const partial=precision?.status==='partial'||current.partial;
  return {form:{...original,abilities:entries,targets,foreswings,abilityHits:native.abilityHits.slice(0,native.hitCount)},stats,equipment,applied,partial,issues};
}

export async function calculateUnitDetailForm(database,unit,form,input){
  const {current,precision}=await request(detailBody(database,unit,{...input,form:form.index}));
  return calculateForm(database,unit,form,current,input.level,precision);
}

export function createUnitDetailCalculation(database,unit) {
  let active;
  return {
    prepare(input){
      const {level,...conditions}=input;
      const body=detailBody(database,unit,conditions);
      const key=JSON.stringify(body);
      if(active?.key!==key){
        let series,pending,current;
        const formRequest=(form,options,signal)=>request({...body,form:form.index,...options},signal);
        function loadLevels(){
          return pending??=Promise.all(unit.forms.map(form=>formRequest(form,{level:1,allLevels:true})))
            .then(result=>series=result);
        }
        function loadCurrent(level){
          if(current?.level===level)return current.result;
          const result=Promise.all(unit.forms.map(form=>formRequest(form,{level})))
            .then(responses=>prepare(level,responses.map(({current,precision},index)=>
              calculateForm(database,unit,unit.forms[index],current,level,precision))))
            .catch(error=>{if(current?.result===result)current=null;throw error;});
          current={level,result};
          return result;
        }
        const prepare=(level,forms)=>({
          forms,calculate:form=>forms.find(item=>item.form.index===form.index),
          estimates:(form,signal)=>formRequest(form,{level,attributeSummary:true},signal).then(({estimates})=>estimates),
          action:(form,action,signal)=>formRequest(form,{level,action},signal),
          growth:async form=>{
            try {
              const tables=await loadLevels();
              return tables[unit.forms.indexOf(form)].levels.map(([hp,attacks],index)=>({level:index+1,hp,attack:attacks.reduce((sum,value)=>sum+value,0)}));
            } catch {
              const {growth}=await formRequest(form,{level,growth:true});
              return growth.map(([hp,attack],index)=>({level:index+1,hp,attack}));
            }
          },
          growthKey:key,
        });
        function fromLevels(tables,level){
          return prepare(level,tables.map(({levels,profiles},index)=>{
            const [hp,attacks,id]=levels[level-1],profile=profiles[id];
            return calculateForm(database,unit,unit.forms[index],{...profile,stats:{...profile.stats,hp,attacks}},level);
          }));
        }
        active={key,at(level){
          if(series)return fromLevels(series,level);
          if(current?.level===level)return current.result;
          if(current)return loadLevels().then(tables=>fromLevels(tables,level),()=>loadCurrent(level));
          const result=loadCurrent(level);
          result.then(()=>active?.key===key?loadLevels():undefined).catch(()=>{});
          return result;
        }};
      }
      return active.at(level);
    },
  };
}
