# 素材ガイド

[ガイド本文](../pages/studio-guide/index.html)は、Kenkou Battle Cats Simulatorの[キャラ作成](character-studio.md)の「素材編集」で使える書式の説明。ゲーム本体や他の作成ツールの全仕様、互換性を保証するものではない。

## 入口と表示

- 単独ページは `/pages/studio-guide/`。共通ワークスペースが `#studio-guide-outline` を右の目次へ移動する。本文は `article#studio-guide-content` にまとめ、編集中は同じ本文をダイアログ内に表示して `initializeGuide(article)` を呼ぶ。本文内のリンクはページを出ずに移動できるようにフラグメントだけを使う。対象は `quickstart`、`easy`、`catalog`、`png`、`imgcut`、`mamodel`、`maanim`、`preview`、`errors`。
- [専用CSS](../studio-guide.css)は共通の `.table-section`、`.data-sheet` とテーマ色を使う。上限56rem、短い見出し列11em。本文幅28rem以下で先頭列を32%とし、36rem未満では図・作例と本文を縦に並べる。狭い画面で折り返したコードでも「例をコピー」は元の行を保つ。
- [表示処理](../studio-guide.js)は3つの `code[data-guide-example]` のテキストを、図解・コピー・作例JSONのすべてに使用する。図は `createAssetProject` → `evaluateMotion` で算出した頂点をSVGで表示する。自動再生や外部画像の取得はしない。作例JSONは `createCharacter` → `validateCharacter` / `validateAssetTexts` → `serializeStudioFile` の既存契約を使用する。画像・既存素材の参照・下書きIDは含まない。ダウンロードは今の編集データを変更しない。

## 書式の根拠

| 読み取り・評価 | ガイドでの扱い |
| --- | --- |
| [編集画面の検証](../src/features/asset-studio/project.js) | `parseAssetText` が行・列・整数範囲、`createAssetProject` が分割と画像、部位と動きの参照を確認する。容量・件数・フレームの制限はこのエディターの値。下書き保存の検査とは異なる。 |
| [JSの形式解析と姿勢](../src/features/motion/motion-engine.js) | 部位13列と任意の名前、版による単位行・設定行・キー列数、親の循環、操作0〜14、反復と補間を確認。拡縮・角度・不透明度の単位は版0で100・360・255。親なしの初期X・Yは差し引かれる。 |
| [RustのModel::parse](../../crates/kbcs-bridge/src/render.rs) と [C++の姿勢](../../native/kbcs-core/src/render.cpp) | JSはヘッダーの大文字小文字を区別しないが、Rustの照合は小文字。JSは単位0を拒否し、C++の姿勢計算は0以下を拒否する。新規作成には小文字の見出しと正の基準値を推奨する。 |
| [動きの長さ](../../native/kbcs-core/src/motion.cpp) と [キャラの設定](../src/features/character-studio/model.js) | 反復1・0〜30Fの作例は表示31F、最後の発生は15F。末尾18,000Fの素材は長さ18,001Fとなり、キャラの上限18,000Fを超える。 |

## 確認

`node --test ui/tests/studio-guide.test.mjs ui/tests/asset-studio.test.mjs ui/tests/motion-engine.test.mjs`。HTMLから作例を直接取り出して読込・分割・親子姿勢・キー編集・反復・作例JSONの往復・目次を確認する。今回の作例は同じテキストをRustで解析し、Rustの `Model::pose` から呼ぶC++の `kbcs_core_pose_textures` の整数頂点とJSを0〜30Fで照合した。これは2部位の作例の比較で、全素材や描画色の一致を示さない。

ブラウザー確認では、左右を開いた1,440pxと1,920pxで表878px・先頭列142px。1,024pxで左右開閉、境界899/900px、320pxで目次からの移動を確認した。濃紺・ダーク・ライト、75/100/150%、640pxで200%相当の縮小幅、強制配色での図形も対象。作例JSONを保存してキャラ作成の「JSON読込」で2部位・2分割・末尾30Fとなること、コピー拒否時の手動選択、ダイアログ内移動とEscによる入力保持・フォーカス復帰を確認する。WebView2・WKWebView・読み上げは別途確認が必要。
