import catalog from './settings-catalog.js';

export async function calculateNative(payload){
  const response=await fetch('/api/calculate',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
  const result=await response.json();
  if(!response.ok)throw Error(result.error||'計算できませんでした。');
  if(result.ruleset!==catalog.versionCode)throw Error('この版の計算コアは未対応です。');
  if(result.abi!==5)throw Error('計算コアの版が一致しません。');
  return result;
}
