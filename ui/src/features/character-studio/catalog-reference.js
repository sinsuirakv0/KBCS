// 共有できるのは識別子のみ。取得元のパス・URL・名称・本文は参照情報に残さない。
export const motionLabels=Object.freeze({
  '00':'移動','01':'待機','02':'攻撃','03':'KB','04':'潜行開始','05':'地中移動','06':'潜行終了',
  '_soul':'専用の魂',static:'静止画',
});
const keys=['kind','id','form','motion','region','version','buildId','revision','types'];
const types=['mamodel','imgcut','maanim','png'];
const token=(text,length)=>typeof text==='string'&&text.length<=length&&/^[a-zA-Z0-9][a-zA-Z0-9._+-]*$/.test(text);

export function validateCatalogSource(source){
  const invalid=()=>{throw Error('既存素材の参照が不正です。種類・番号・形態・動き・版・形式を確認してください。');};
  if(!source||typeof source!=='object'||Array.isArray(source)||Object.keys(source).length!==keys.length||
    !keys.every(key=>Object.hasOwn(source,key)))invalid();
  const {kind,id,form,motion,region,version,buildId,revision,types:selected}=source;
  if(!['unit','enemy'].includes(kind)||!Number.isSafeInteger(id)||id<0||id>0xffffffff||
    !Number.isSafeInteger(form)||form<0||form>(kind==='unit'?3:0)||
    typeof motion!=='string'||!Object.hasOwn(motionLabels,motion)||region!=='jp'||
    !token(version,64)||!token(buildId,128)||typeof revision!=='string'||!/^[0-9a-fA-F]{40}$/.test(revision)||
    !Array.isArray(selected)||!selected.length||selected.length>types.length)invalid();
  const files=types.filter(type=>selected.includes(type));
  if(files.length!==selected.length||motion==='static'&&files.includes('maanim'))invalid();
  return {kind,id,form,motion,region,version,buildId,revision,types:files};
}
