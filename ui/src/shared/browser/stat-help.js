import {escapeHtml} from '../game/database-view.js';

export const statInfo=label=>'<button class="unit-stat-info" type="button" data-stat-info="'+escapeHtml(label)+'" aria-label="'+escapeHtml(label)+'の説明">i</button>';

export function bindStatHelp(container,help){
  const dialog=document.createElement('dialog'),heading=container.id+'-stat-heading';
  dialog.className='db-dialog unit-stat-dialog';
  dialog.setAttribute('aria-labelledby',heading);
  dialog.innerHTML='<form method="dialog"><h2 id="'+heading+'"></h2><p></p><button>閉じる</button></form>';
  document.body.append(dialog);
  container.addEventListener('click',event=>{
    const button=event.target.closest('[data-stat-info]');
    if(!button)return;
    const label=button.dataset.statInfo;
    dialog.querySelector('h2').textContent=label;
    dialog.querySelector('p').textContent=help[label];
    dialog.showModal();
  });
}
