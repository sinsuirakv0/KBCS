const storageKey='kbcs:battle-settings';
export const battleScreenLimits={minWidth:960,maxWidth:3840,minHeight:320,maxHeight:2160};
export function fixedBattleScreen(value){
 const {width,height}=value??{}, {minWidth,maxWidth,minHeight,maxHeight}=battleScreenLimits;
 return Number.isSafeInteger(width)&&width>=minWidth&&width<=maxWidth&&Number.isSafeInteger(height)
  &&height>=minHeight&&height<=maxHeight?{width,height}:null;
}

export function readBattleSettings(){
 try{
  const settings=JSON.parse(localStorage.getItem(storageKey));
  return {...settings,fastMotion:settings?.fastMotion!==false,fixedScreen:fixedBattleScreen(settings?.fixedScreen)};
 }catch{return {fastMotion:true,fixedScreen:null};}
}

export function saveBattleSettings(settings){
 localStorage.setItem(storageKey,JSON.stringify(settings));
}
