import {battleItems} from './battle-support.js';
import {battleCheatNames} from './battle-cheats.js';
import {formationDisplayName} from './formation-model.js';
import {
  applyBattlePlan, battlePlanLimit, battlePlanMaxEntries, battlePlanMaxFrame,
  makeBattlePlan, parseBattlePlan,
} from './battle-plan-format.js';

const number = value => value.toLocaleString('ja-JP');
const pageSize = 12;
const sizeError = '出撃プランは1 MiB以下のJSONを指定してください。';
const scopeNote = '同じ論理Fでは上から順に1回ずつ実行します。戦闘結果の一致は保証しません。';

function warnings({history}) {
  const notes = [];
  if (history.truncated) notes.push('記録上限を超えた分は含まれません。');
  if (history.planned > history.processed) notes.push('未処理の命令 ' + number(history.planned - history.processed) + '件は含まれません。');
  if (history.rejected) notes.push('不成立の命令 ' + number(history.rejected) + '件は含まれません。');
  if (history.cheats) notes.push('ファイルの補助設定は引き継ぎません。出撃準備の設定を使用します。');
  return notes.join(' ');
}

// 名前やパスをファイルから引き継がず、元のファイルには手を加えない。
function download(plan, kind) {
  const blob = new Blob([JSON.stringify(plan)], {type: 'application/json'});
  if (blob.size > battlePlanLimit) throw Error('記録が1 MiBを超えたため保存できません。');
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'KBCS-' + kind + '-' + Date.now() + '.json';
  try { link.click(); } finally { setTimeout(() => URL.revokeObjectURL(url), 1000); }
}

function status(node, message, failed = false) {
  node.textContent = message;
  node.classList.toggle('sortie-status-error', failed);
}

function showPlan(preview, plan, filename, snapshot, cheatOptions) {
  const {stage, formation, commands, items} = plan;
  const member = slot => slot ? 'ID ' + slot.unitId + ' / 形態ID ' + slot.form : '空き';
  const enabled = battleItems.filter(item => items[item.key]).map(item => item.name);
  // JSONの表示名は照合情報にしない。確認後は現在のDBと編成名で表示する。
  const mapName = snapshot ? snapshot.map.name || stage.mapKey : stage.mapName;
  const stageName = snapshot ? snapshot.stage.name || stage.mapKey : stage.name;
  const formationName = snapshot ? formationDisplayName(snapshot.formation) : formation.name;
  preview.innerHTML = `
    <p class="battle-plan-note">テスト出撃では報酬・クリア回数は保存されず、コンティニューはできません。</p>
    <table class="data-sheet" aria-label="出撃プランの内容">
      <colgroup><col class="data-sheet-label"><col></colgroup><tbody></tbody>
    </table>
    <div class="table-actions"><label>命令の表示範囲<select aria-label="出撃命令の表示範囲"></select></label></div>
    <table class="data-sheet battle-plan-orders" aria-label="出撃命令">
      <colgroup><col><col><col><col></colgroup>
      <thead><tr><th scope="col">論理F</th><th scope="col">編成枠</th><th scope="col">slot</th><th scope="col">キャラ／操作</th></tr></thead>
      <tbody></tbody>
    </table>
    <p class="battle-plan-note" data-plan="warnings"></p>`;
  const [summary, body] = preview.querySelectorAll('tbody');
  const select = preview.querySelector('select');
  const rows = [
    ['ファイル', filename],
    ['初期シード', String(plan.initialSeed)],
    ['ステージ', mapName + '（' + stage.mapKey + '） / ' + (stage.index + 1) + ' ' + stageName + ' / 冠' + stage.crown],
    ['編成', formationName + '（ID ' + (snapshot?.formationId ?? formation.id) + ' / 版 ' + (snapshot?.formationRevision ?? formation.revision) + '）'],
    ['アイテム', (enabled.join('、') || 'なし') + (items.speedup ? ' / ' + plan.speed + '倍' : '')],
    ['出撃命令', 'v' + plan.schemaVersion + ' / ' + number(commands.length) + '件。編成枠1～10はJSONのslot 0～9に対応。'],
  ];
  if (formation.match === 'content') rows.push(['編成照合',
    '内容で照合。ファイルのID ' + formation.id + ' / 版 ' + formation.revision + ' と異なる保存先でも、編成内容の一致が必要です。']);
  if (stage.patternSource != null) rows.push(['出現パターン', stage.patternSource]);
  if (plan.fixedMoney != null) rows.push(['初期所持金', number(plan.fixedMoney) + '円']);
  if (cheatOptions) {
    if (plan.history.cheats) rows.push(['記録中の補助', battleCheatNames(cheatOptions, plan.history.cheats).join('、')]);
    rows.push(['今回の補助', battleCheatNames(cheatOptions).join('、') || 'すべてオフ']);
  }
  for (const [label, value] of rows) {
    const row = summary.insertRow(), heading = document.createElement('th');
    heading.scope = 'row';
    heading.textContent = label;
    row.append(heading);
    row.insertCell().textContent = value;
  }
  preview.querySelector('[data-plan="warnings"]').textContent = warnings(plan);
  select.parentElement.hidden = commands.length <= pageSize;
  body.parentElement.hidden = !commands.length;
  // 4096行のDOMをまとめて作らず、先頭から任意の位置まで確認できるようにする。
  if (!commands.length) return;
  for (let i = 0; i < commands.length; i += pageSize) {
    select.add(new Option((i + 1) + '～' + Math.min(i + pageSize, commands.length) + '件目', String(i)));
  }
  function page() {
    const start = Number(select.value);
    body.replaceChildren();
    for (const {frame, slot, action} of commands.slice(start, start + pageSize)) {
      const row = body.insertRow();
      row.insertCell().textContent = frame;
      if (action) {
        const cell = row.insertCell();
        cell.colSpan = 3;
        cell.textContent = action === 'cannon' ? 'にゃんこ砲を発射' : 'スニャイパー ON／OFF 切替';
      } else {
        for (const value of [slot + 1, slot, member(formation.slots[slot])]) row.insertCell().textContent = value;
      }
    }
  }
  select.addEventListener('change', page);
  page();
}

export function mountPlanSetup(root, {getSnapshot, isPhone, cheatOptions}) {
  root.hidden = !!isPhone;
  if (isPhone) return {apply: snapshot => snapshot};
  root.innerHTML = `
    <section class="table-section" aria-label="出撃プラン">
      <h2>出撃プラン：<span data-plan="mode">通常出撃</span></h2>
      <div class="table-section-body">
        <div class="table-actions">
          <input type="file" accept=".json,application/json" aria-label="出撃プランJSON" data-plan="file" hidden>
          <button type="button" data-plan="load">JSONを読み込む</button>
          <button type="button" data-plan="template">今の編成で雛形を保存</button>
          <button type="button" data-plan="clear" hidden>プランを解除</button>
        </div>
        <p>PCでのテスト出撃用。v1は生産・召喚、v2は砲発射・スニャイパー切替にも対応。1 MiB以下、最大${number(battlePlanMaxEntries)}件、0～${number(battlePlanMaxFrame)}F。</p>
        <div data-plan="preview" hidden></div>
        <button type="button" class="is-primary" data-plan="confirm" hidden>内容を確認してテスト出撃に設定</button>
        <p data-plan="status" role="status"></p>
      </div>
    </section>`;
  const node = name => root.querySelector('[data-plan="' + name + '"]');
  const file = node('file'), preview = node('preview'), message = node('status');
  let revision = 0, requested = false, plan = null, confirmed = false, filename = '';
  let confirmedCheats;

  function render(busy = false) {
    node('mode').textContent = !requested ? '通常出撃' : confirmed ? 'テスト出撃' : '未確認';
    node('load').disabled = node('confirm').disabled = node('template').disabled = busy;
    node('clear').hidden = !requested;
    node('template').hidden = requested;
    node('confirm').hidden = !plan || confirmed;
    preview.hidden = !plan;
  }
  node('clear').onclick = () => {
    ++revision;
    requested = confirmed = false;
    plan = null;
    preview.replaceChildren();
    render();
    status(message, 'プランを解除しました。通常の出撃に戻ります。');
    node('load').focus();
  };
  node('load').onclick = () => file.click();
  cheatOptions?.addEventListener('change', () => {
    if (!plan) return;
    // 補助の履歴は今回の設定ではない。照合待ちの変更でも再確認を求める。
    ++revision;
    confirmed = false;
    showPlan(preview, plan, filename, null, cheatOptions);
    render();
    status(message, '補助設定が変わりました。今回の設定を確認してください。');
  });
  file.onchange = async () => {
    const selected = file.files[0];
    if (!selected) return;
    file.value = '';
    const current = ++revision;
    requested = true;
    confirmed = false;
    plan = null;
    preview.replaceChildren();
    render(true);
    status(message, 'JSONを確認中…');
    try {
      if (selected.size > battlePlanLimit) throw Error(sizeError);
      const bytes = await selected.arrayBuffer();
      if (current !== revision) return;
      let text;
      try { text = new TextDecoder('utf-8', {fatal: true}).decode(bytes); }
      catch { throw Error('UTF-8のJSONを指定してください。'); }
      const parsed = parseBattlePlan(text);
      filename = selected.name;
      showPlan(preview, parsed, filename, null, cheatOptions);
      plan = parsed;
      status(message, scopeNote + ' 内容を確認するか、プランを解除してください。');
    } catch (error) {
      if (current === revision) status(message, error.message + ' 別のJSONを選ぶか、プランを解除してください。', true);
    } finally { if (current === revision) render(); }
  };
  node('template').onclick = async () => {
    const current = ++revision;
    render(true);
    status(message, '出撃条件を確認中…');
    try {
      const snapshot = await getSnapshot();
      if (current !== revision) return;
      const empty = {initialSeed: snapshot.seed, events: [], truncated: false, planned: 0, processed: 0, rejected: 0, cheats: 0};
      download(makeBattlePlan({...snapshot, battleOrdersVersion: 2}, empty), 'battle-template');
      status(message, '雛形のダウンロードを開始しました。同じ初期シードを使うには読み込んでください。');
    } catch (error) {
      if (current === revision) status(message, error.message, true);
    } finally { if (current === revision) render(); }
  };
  node('confirm').onclick = async () => {
    const current = ++revision;
    render(true);
    status(message, '現在のステージと編成を照合中…');
    try {
      const snapshot = await getSnapshot();
      if (current !== revision) return;
      applyBattlePlan(snapshot, plan);
      showPlan(preview, plan, filename, snapshot, cheatOptions);
      confirmedCheats = snapshot.cheats;
      confirmed = true;
      status(message, 'テスト出撃に設定しました。解除するまで出撃時にもう一度照合します。' + scopeNote);
    } catch (error) {
      if (current === revision) status(message, error.message, true);
    } finally { if (current === revision) render(); }
  };
  return {
    get revision() { return revision; },
    apply(snapshot, {phone = false} = {}) {
      if (!requested) return snapshot;
      if (phone) throw Error('スマホ出撃ではプランを使えません。プランを解除してください。');
      if (!confirmed || !plan) throw Error('出撃プランの内容を確認するか、プランを解除してください。');
      try {
        if (snapshot.cheats !== confirmedCheats) throw Error('補助設定が変わりました。もう一度確認してください。');
        return applyBattlePlan(snapshot, plan);
      }
      catch (error) {
        confirmed = false;
        render();
        status(message, error.message, true);
        throw error;
      }
    },
  };
}

export function mountPlanRecord(root, {snapshot, getHistory, isPhone}) {
  root.hidden = !!isPhone;
  if (isPhone) return {dispose() {}};
  root.innerHTML = `
    <div class="table-actions">
      <span data-plan="seed"></span>
      <span data-plan="count">受理命令 — 件</span>
      <button type="button" data-plan="refresh">件数更新</button>
      <button type="button" data-plan="save">出撃JSONを保存</button>
    </div>
    <p data-plan="status" role="status"></p>
    <p class="muted">成立した生産・召喚・砲発射・スニャイパー切替が対象。ニャンピュータの操作は履歴のみ。結果の一致は保証しません。</p>`;
  const node = name => root.querySelector('[data-plan="' + name + '"]');
  const refresh = node('refresh'), save = node('save'), message = node('status');
  node('seed').textContent = '初期シード ' + snapshot.seed;
  let disposed = false;
  async function read(write) {
    if (disposed || refresh.disabled) return;
    refresh.disabled = save.disabled = true;
    status(message, '記録を取得中…');
    try {
      const history = await getHistory();
      if (disposed) return;
      const plan = makeBattlePlan(snapshot, history);
      node('seed').textContent = '初期シード ' + plan.initialSeed;
      node('count').textContent = '受理命令 ' + number(plan.commands.length) + '件';
      if (write) download(plan, 'battle-plan');
      status(message, (write ? 'JSONのダウンロードを開始しました。' : '件数を更新しました。') + warnings(plan));
    } catch (error) {
      if (!disposed) {
        node('count').textContent = '受理命令 — 件';
        status(message, error.message, true);
      }
    } finally { if (!disposed) refresh.disabled = save.disabled = false; }
  }
  refresh.onclick = () => read(false);
  save.onclick = () => read(true);
  return {dispose() {
    disposed = true;
    if (root.contains(refresh)) root.replaceChildren();
  }};
}
