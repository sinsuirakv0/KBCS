import {calculateUnitDetailForm} from './unit-detail-calculation.js';
import {resolveFormationMember} from './formation-model.js';
import {deriveSimulationSettings} from './simulation-profile.js';
import {readUnitSettings} from './src/shared/game/unit-stats.js';
import {unitSheetHtml} from './src/features/units/sheet.js';

export function createFormationDetails(database){
 const units=new Map(database.units.map(unit=>[unit.id,unit]));
 let revision=0;
 return async(host,member,profile,cost)=>{
  const current=++revision;if(!host||!member)return;
  const unit=units.get(member.unitId);if(!unit)return;
  const effective=resolveFormationMember(unit,member),form=unit.forms.find(form=>form.index===effective.form);
  const settings={...readUnitSettings(new URLSearchParams(),deriveSimulationSettings(profile)),level:effective.level+effective.plus};
  try{
   const result=await calculateUnitDetailForm(database,unit,form,{
    level:settings.level,talents:effective.talents,orbs:effective.orbs,comboForms:{},
    profile,treasureEnabled:true,chapter:settings.chapter,
   });
   if(current!==revision||!host.isConnected)return;
   result.stats.cost=cost??null;
   host.innerHTML=unitSheetHtml(database,unit,result,settings);
  }catch(error){if(current===revision&&host.isConnected)host.textContent=error.message;}
 };
}
