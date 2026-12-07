export function mountActionControls(panel,kind){
  panel.insertAdjacentHTML('beforeend',`
<div class="unit-action-controls">
  <strong data-action-name></strong>
  <div id="unit-action-form" class="db-toolbar" role="group" aria-label="形態"></div>
  <div class="db-toolbar" role="group" aria-label="動作">
    <button type="button" data-action-mode="loop" aria-pressed="true">ループ</button>
    <button type="button" data-action-mode="00">移動</button>
    <button type="button" data-action-mode="01">待機</button>
    <button type="button" data-action-mode="02">攻撃</button>
    <button type="button" data-action-mode="03">KB</button>
  </div>
</div>
<div class="unit-action-scene">
  <canvas data-action-sprite aria-label="キャラクターの動作プレビュー"></canvas>
  <canvas data-action-overlay aria-hidden="true"></canvas>
  <div data-action-coordinates></div>
  <p data-action-status role="status" hidden></p>
</div>
<div class="unit-action-distance" data-action-distance>
  <div class="unit-action-distance-caption" data-action-damage-caption>
    <span data-action-damage-title>距離別ダメージ</span>
    <span class="unit-action-legend" data-action-guide-legend role="group" aria-label="ステージ上の位置"></span>
    <span class="unit-action-legend" data-action-damage-legend role="group" aria-label="ダメージの内訳"></span>
  </div>
  <div class="unit-action-distance-plot" data-action-distance-plot>
    <canvas data-action-chart role="img" aria-label="距離別ダメージ"></canvas>
    <output data-action-damage-tip hidden></output>
  </div>
</div>
<div class="unit-action-clock">
  <input data-action-frame type="range" min="0" max="0" value="0" aria-label="再生フレーム">
  <div class="unit-action-hits" data-action-hits aria-label="攻撃発生フレーム"></div>
</div>
<div class="db-toolbar unit-action-controls">
  <button type="button" data-action-play>再生</button>
  <button type="button" data-action-step="-1" aria-label="1フレーム戻る">◀</button>
  <button type="button" data-action-step="1" aria-label="1フレーム進む">▶</button>
  <output data-action-time aria-label="現在フレーム">0F</output>
  <label><input type="checkbox" data-action-loop checked>繰り返し</label>
  <label>速度 <select data-action-speed><option value=".25">0.25倍</option><option value=".5">0.5倍</option><option value="1" selected>1倍</option><option value="2">2倍</option></select></label>
  <button type="button" data-action-fit>カメラリセット</button>
</div>
<details data-action-layers open>
  <summary>表示レイヤー</summary>
  <div class="db-toolbar unit-action-controls">
    <label><input type="checkbox" data-action-layer="background" checked>ステージ背景</label>
    <select data-action-stage aria-label="ステージ背景を選択"><option value="0">背景 0 · 大地を揺るがす</option></select>
    <span data-action-background-status role="status"></span>
  </div>
  <div class="db-toolbar unit-action-controls">
    <label><input type="checkbox" data-action-layer="sense" checked>感知射程</label>
    <label><input type="checkbox" data-action-layer="damage" checked>距離別ダメージ</label>
    <label><input type="checkbox" data-action-layer="ranges" checked>攻撃範囲</label>
    <label><input type="checkbox" data-action-layer="hit" checked>現在フレームの攻撃判定</label>
    <label><input type="checkbox" data-action-layer="secondary" checked>波動・小波動・烈波・小烈波・爆波の判定</label>
    <label><input type="checkbox" data-action-layer="origin" checked>原点</label>
    <label><input type="checkbox" data-action-layer="hurt" checked>被弾範囲</label>
    <label><input type="checkbox" data-action-layer="ruler" checked>距離目盛り</label>
  </div>
</details>
<details data-action-effects hidden>
  <summary>追加攻撃の発生</summary>
  <div class="db-toolbar unit-action-controls" data-action-options></div>
</details>
`);
  if(kind==='enemy')panel.querySelector('#unit-action-form').remove();
}
