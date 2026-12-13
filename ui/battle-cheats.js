export function readBattleCheats(panel){
 return [...panel.querySelectorAll('[data-cheat]:checked')].reduce((flags,box)=>flags|Number(box.dataset.cheat),0);
}

// 表示名とビット値は出撃準備・操作盤で共用するテンプレートを使う。
export function battleCheatNames(panel,flags=readBattleCheats(panel)){
 return [...panel.querySelectorAll('[data-cheat]')].filter(box=>flags&Number(box.dataset.cheat)).map(box=>box.closest('label').textContent.trim());
}

export function setBattleCheats(panel,flags){
 if(!panel.hasChildNodes())panel.append(panel.ownerDocument.getElementById('battle-cheat-options').content.cloneNode(true));
 for(const box of panel.querySelectorAll('[data-cheat]'))box.checked=!!(flags&Number(box.dataset.cheat));
 if(panel.id==='battle-cheats')panel.dispatchEvent(new Event('kbcs:cheats-applied',{bubbles:true}));
 return readBattleCheats(panel);
}
