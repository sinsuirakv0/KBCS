# グランドアビスの階層とステージ定義

`stages::labyrinth_catalog` はマップ `L000` の階層とBGM列を取得する。BGMの開始・切替条件は通常のステージ表示と `stage_media::music_tracks` を共用し、対象の音源だけを返す。`labyrinth_definitions` は同じsnapshotの `stage_definition` から `Data/stageL000_*.csv` を読み、`definition` と共用の出現列解釈で、定義ID別に敵・体力/攻撃倍率・背景・城を返す。定義で使う敵と敵城だけを対象に、名前と画像参照を同梱する。

定義IDはCSVのファイル番号で、階層番号は表示順。113件の定義のうち、どれをどの階層で使用するかは[アプリ側の探索](../../kbcs-app/docs/abyss-stage-seeker.md)で扱う。

照合画面は `/api/stage-variant` を使い、選択階層で利用可能な定義であることを既存の `stage_variant` で検査する。この応答が階層のBGMと定義の背景・城を既存のメディア表示へ渡す。

## 戦闘開始時の選択済みパターン

グランドアビス（`L`）・レジェンドクエスト（`D`）で `patternSource` を指定した場合、戦闘は `stages::variant_catalog` から親マップと選択面を同じスナップショットで取得する。`/api/stage-variant` は従来の単一ステージ形式とし、選択肢の検証と差し替え処理は両者で共用する。ここで再抽選や戦闘乱数の消費は行わない。
