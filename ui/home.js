import {initializePhoneConnection} from './phone-connection.js';
import {observeUpdates} from './updates.js';

initializePhoneConnection(document.getElementById('phone-connect'));
if(location.hash==='#data-management')location.replace('/pages/settings/#data');

// 初回導入・更新成功後は切り替わったDBを確認する。遅い旧応答で版を巻き戻さない。
const state=document.getElementById('data-state');
let read=0,previous;
async function showData(){
  const current=++read;
  try{
    const response=await fetch('/api/status'),value=await response.json();
    if(!response.ok)throw Error(value.error||'データの版を確認できませんでした');
    if(current===read)state.textContent=value.metadata?'JP データv'+value.metadata.version:'データ未導入';
  }catch(error){if(current===read)state.textContent=error.message;}
}
void showData();
observeUpdates(value=>{
  if(!value.busy&&!value.error&&['data','repair'].includes(value.job)&&(previous?.busy||previous?.job!==value.job))void showData();
  previous=value;
});
