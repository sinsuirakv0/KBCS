// 操作盤は1ページで共用し、別ウィンドウへの移動時も同じ要素と入力値を使う。
function mountBattleTools(root) {
  const list = root.querySelector('.battle-toolbox > [role="tablist"]');
  const tabs = [...list.querySelectorAll('[role="tab"]')];
  const panels = tabs.map(tab => root.querySelector('#' + tab.getAttribute('aria-controls')));
  const count = root.querySelector('[data-cheat-count]');
  const state = root.querySelector('[data-cheat-state]');

  function activate(tab) {
    tabs.forEach((item, index) => {
      const selected = item === tab;
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
      panels[index].hidden = !selected;
    });
  }

  root.addEventListener('kbcs:replay-tab',event=>{
    const tab=tabs.find(item=>item.getAttribute('aria-controls')===event.detail);
    if(tab)activate(tab);
  });

  list.addEventListener('click', event => {
    const tab = event.target.closest('[role="tab"]');
    if (tabs.includes(tab)) activate(tab);
  });
  list.addEventListener('keydown', event => {
    if (event.isComposing || event.ctrlKey || event.altKey || event.metaKey) return;
    const available = tabs.filter(tab => !tab.hidden && !tab.disabled);
    const current = available.indexOf(event.target);
    if (current < 0) return;
    let next;
    switch (event.key) {
      case 'ArrowLeft': next = (current + available.length - 1) % available.length; break;
      case 'ArrowRight': next = (current + 1) % available.length; break;
      case 'Home': next = 0; break;
      case 'End': next = available.length - 1; break;
      default: return;
    }
    event.preventDefault();
    activate(available[next]);
    available[next].focus();
  });

  // 設定を閉じても有効な項目数は全タブから確認できる。毎Fの再計算は不要。
  function showCheats(active) {
    count.hidden = !active;
    count.textContent = String(active);
    const tab = count.closest('[role="tab"]');
    if (active) tab.setAttribute('aria-label', '補助（チート' + active + '件オン）');
    else tab.removeAttribute('aria-label');
    state.textContent = active ? active + '件オン' : 'すべてオフ';
  }
  // 出撃準備から引き継いだ補助設定はchangeを発火せず件数に反映する。
  root.addEventListener('kbcs:cheats-applied', () => showCheats(root.querySelectorAll('[data-cheat]:checked').length));
  root.addEventListener('change', event => {
    if (event.target.matches('[data-cheat]')) showCheats(root.querySelectorAll('[data-cheat]:checked').length);
  });
  document.addEventListener('kbcs:battle-mode', event => {
    if (!event.detail) return;
    activate(tabs[0]);
    root.scrollTop = 0;
    root.querySelector('[data-debug="cheats"]').setAttribute('aria-expanded', 'false');
    showCheats(0);
  });
}

mountBattleTools(document.getElementById('battle-controls'));
