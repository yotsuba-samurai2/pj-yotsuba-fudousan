# コラム生成・レビュー・公開判定（2026-12-17）

- 生成・機械検証：成功 2本
- レビュー処理：success ／ 判定：true
- レビュー指摘：blocker 0／major 0／minor 0
- 今回の候補指紋に対応する公開証跡登録：1本
- 自動公開の品質候補：1本
- 品質保留：1本 ／ 公開日待ち：0本
- 未確認の一次資料：1件
- 本番公開：この処理では実行していません。公開済み件数は未照会です。

1本は品質確認済み候補です。手動保留・既存DB・公開日・有効期限を公開実行時に再判定します。公開完了は実行結果で確認してください。
未確認記事の品質保留はforceでも解除しません。

## 記事別の判定

- ボルダリング・クライミングジムは、どんな物件で開けますか？用途地域と用途変更の確認申請：held（realestate:bouldering-climbing-gym-bukken-youto-henko-kenchiku-kakunin）
  - 公開レビュー記録が未登録です
  - 確認済みの公的な一次根拠が不足しています
  - 未確認一次資料：https://laws.e-gov.go.jp/api/1/lawdata/336CO0000000037 — 消防法施行令別表第一に運動施設の専用区分がなく一般の事業場は(十五)項との点。本文は『扱われることが多い』『最終判断は所轄消防署』と適切に留保しており、当該JS描画ページ本文は直接取得できなかったが、重大な断定ではなく判断留保済みのため重要事項には当たらない
- 日本の不動産会社（宅建業者）が合法か、どう確認しますか？免許番号・保証協会・取引態様の見分け方：quality-eligible（realestate:chugokugo-pro-takkengyo-menkyo-hosho-kyokai-partner-kakunin）

実行証跡：https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/49902638343
