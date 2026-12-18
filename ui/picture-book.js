// KBC WebとKenkou Battle Cats Simulatorで共用。図鑑の掲載と、各キャラの所持・計算対応は別の情報。
const escape = value => String(value ?? '').replace(/[&<>"']/g, c =>
  ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const label = text => typeof text === 'string' && !/^[@＠\s]*$/.test(text) ? text.trim() : '';
const validId = id => Number.isSafeInteger(id) && id >= 0;
const validSize = n => Number.isSafeInteger(n) && n > 0 && n <= 32768;

function entries(catalog) {
  const rows = catalog?.pictureBookExtensions;
  return Array.isArray(rows) ? rows.filter(row => validId(row?.id) && row.id >= 88) : [];
}

function iconHtml(catalog, row, iconUrl) {
  const atlas = catalog?.propertyAtlas;
  if (!validSize(atlas?.width) || !validSize(atlas.height)) return '';
  const url = iconUrl ?? (atlas.path && catalog.imageBase ? catalog.imageBase + atlas.path : '');
  if (typeof url !== 'string' || !/^(?:\/(?!\/)|\.\.?\/|https?:\/\/|blob:)/i.test(url)) return '';
  // 小アイコンが無い場合に限り、同じ図鑑行の検索用アイコンに切り替える。
  const area = [row.icon, row.filterIcon].find(rect => validId(rect?.x) && validId(rect.y) &&
    validSize(rect.width) && validSize(rect.height) &&
    rect.x + rect.width <= atlas.width && rect.y + rect.height <= atlas.height);
  if (!area) return '';
  const {x,y,width,height} = area;
  const scale = 22 / Math.max(width,height);
  return '<svg class="picture-book-icon" width="' + (width * scale) + '" height="' + (height * scale) +
    '" preserveAspectRatio="none" aria-hidden="true" overflow="hidden" viewBox="' +
    [x,y,width,height].join(' ') + '"><image href="' + escape(url) + '" width="' + atlas.width +
    '" height="' + atlas.height + '"/></svg>';
}

export function pictureBookHtml(catalog, {enemy=false, both=false, includeSupported=true, iconUrl, supportNote}={}) {
  const rows = entries(catalog).filter(row => includeSupported || row.support !== 'supported');
  if (!rows.length) return '';
  const pending = rows.filter(row => row.support !== 'supported');
  const version = [catalog.region?.toUpperCase?.(),catalog.gameVersion && 'v' + catalog.gameVersion].filter(Boolean).join(' ');
  const title = row => {
    const ally = label(row.label), foe = label(row.enemyLabel);
    if (both && ally !== foe) return '味方：' + (ally || '名称未収録') + ' ／ 敵：' + (foe || '名称未収録');
    return (enemy ? foe : ally) || '名称未収録';
  };
  const body = rows.map(row => {
    const icon = iconHtml(catalog, row, iconUrl);
    const note = typeof supportNote === 'function' ? supportNote(row) : '';
    const state = (typeof note === 'string' && note.trim()) ||
      (row.support === 'supported' ? '対応済み' : row.support === 'unsupported'
        ? '詳細仕様は未確認。シミュレーターには未反映です。' : '対応状況は未確認です。');
    return '<tr><th scope="row">' + row.id + '</th><td><span class="picture-book-name">' + icon +
      '<span>' + escape(title(row)) + '</span></span>' + (icon ? '' : ' <small>アイコン未収録</small>') +
      '</td><td>' + escape(state) + '</td></tr>';
  }).join('');
  const status = pending.every(row => row.support === 'unsupported') ? '未反映' : '未確認';
  const notice = pending.length ? '（' + status + ' ' + pending.length + '件）' : '（' + rows.length + '件）';
  return '<details class="unit-related picture-book"><summary>図鑑の追加特性' + notice +
    (pending.length ? ' <span class="picture-book-name">' + iconHtml(catalog, pending[0], iconUrl) +
      '<span>' + escape(title(pending[0])) + (pending.length > 1 ? ' ほか' : '') + '</span></span>' : '') +
    '</summary><small>' + (version ? escape(version) + ' ／ ' : '') +
    '図鑑全体の一覧です。個別のキャラの所持を示すものではありません。</small>' +
    '<table><thead><tr><th scope="col">ID</th><th scope="col">図鑑名</th><th scope="col">対応状況</th></tr></thead><tbody>' +
    body + '</tbody></table></details>';
}

// 本能IDの明示的な参照が一意な場合だけ名前とアイコンを補う。0は参照なし。
export function pictureBookTalentHtml(catalog, talent, iconUrl) {
  const matches = validId(talent?.id) && talent.id > 0
    ? entries(catalog).filter(row => row.talentId === talent.id) : [];
  const row = matches.length === 1 ? matches[0] : null;
  return (row ? iconHtml(catalog,row,iconUrl) : '') + escape(label(row?.label) || talent.name);
}

export function isUnknownColumn(ability) {
  return ability?.support === 'unsupported' && validId(ability.column);
}

export function unknownColumnsHtml(abilities) {
  const fields = abilities.filter(isUnknownColumn).map(({column,value}) => '列 ' + column + '：' + escape(value));
  return fields.length ? fields.join(' ／ ') + '<br><small>詳細仕様は未確認。シミュレーターには未反映です。</small>' : '';
}
