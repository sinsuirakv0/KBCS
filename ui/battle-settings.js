const storageKey='kbcs:battle-settings';

export function readBattleSettings(){
 try{
  const settings=JSON.parse(localStorage.getItem(storageKey));
  return {...settings,fastMotion:settings?.fastMotion!==false};
 }catch{return {fastMotion:true};}
}

export function saveBattleSettings(settings){
 localStorage.setItem(storageKey,JSON.stringify(settings));
}
