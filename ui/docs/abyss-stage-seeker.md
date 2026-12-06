# アビスシーカー

ホームの「アビスシーカー」から `/pages/abyss-seeker/` にある「地底迷宮 グランドアビス ステージSeeker」を直接開く。「シード探索」は観測から候補シードを探し、「ステージ一覧」は10進数のシードで全100層を表示する。旧URL `/pages/abyss-stage-seeker/` はシード指定のフラグメントを保持して新URLへ移動する。画面セッションの保存キーは引き続き `abyss-stage-seeker` を使う。

- `createFloorControls` は1〜15階に個別のドロップダウンを置く。`chooseFloor` は選んだ階の行の下に候補一覧を開き、ラジオボタンで各階1件を選ぶ。16階以降は折りたたみ内で階を指定する。以前の保存値が複数候補の場合、その階を空欄にして再選択できるようにする。
- `renderCandidates` は `/api/abyss` の階別候補を表示する。`/api/abyss/catalog` で迷宮の定義、該当BGM、出現する敵の名前・画像参照を一度に取得する。`enemyIcons` は敵IDを出現順で重複除去して既存の `enemyImageHtml` で描く。画像がない場合は敵IDを表示する。候補一覧で敵名は検索と読み上げに使う。`inspect` は既存の `loadStageVariant` と `initializeStageMedia` を使って背景と音源を開く。
- `capture` / `restore` は選択した階・定義・範囲を既存の画面セッション保存に接続する。`operate` が開始・再開・一時停止を要求し、`refresh` が定期的に探索状態を取得する。範囲の終了はUIで指定値を含み、APIでは網羅すべき最後のシードの次の値を渡す。
- `renderResult` は範囲指定や一時停止時の結果に「暫定」を表示し、条件を編集したときは前の結果を隠す。`renderSeeds` は探索中も取得した候補を10進数のリンクで表示する。20件ずつ切り替えられ、表示ページ外に新しい候補があれば最新の1件も表示する。
- `syncTabs` はシードリンクのフラグメントを受け、`loadRoute` がシード欄を埋めて全100層を取得する。`renderRoute` は倍率にかかわらず敵IDが同じ行を1アイコンにまとめる。「ステージ詳細」のリンクは `pattern` に抽選されたCSVを渡し、`loadStageDetailPage` が当該層の候補に含まれる定義を読み込む。

データ未導入時も定義IDで探索できる。抽選と照合は[アプリ側のRust](../../crates/kbcs-app/docs/abyss-stage-seeker.md)で行う。
