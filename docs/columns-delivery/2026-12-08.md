# コラム生成・レビュー・公開判定（2026-12-08）

- 生成・機械検証：成功 6本
- レビュー処理：success ／ 判定：true
- レビュー指摘：blocker 0／major 0／minor 1
- 今回の候補指紋に対応する公開証跡登録：5本
- 自動公開の品質候補：5本
- 品質保留：1本 ／ 公開日待ち：0本
- 未確認の一次資料：1件
- 本番公開：この処理では実行していません。公開済み件数は未照会です。

5本は品質確認済み候補です。手動保留・既存DB・公開日・有効期限を公開実行時に再判定します。公開完了は実行結果で確認してください。
未確認記事の品質保留はforceでも解除しません。

## 記事別の判定

- 旅館・ホテルを一棟買いするとき、旅館業の営業許可は引き継げるか（地位承継のデューデリ・中国語圏の実務者向け）：quality-eligible（realestate:chugokugo-pro-ryokan-hotel-eigyo-chii-shokei-ittoumai-dd）
- 相続した土地に『通行地役権』が付いていた——私道持分とどう違い、売却でどう扱うか：quality-eligible（realestate:souzoku-tsuko-chiekiken-fuka-tochi-baikyaku-nagare）
- ネットで酒を売るには——通信販売酒類小売業免許の要件と、扱える酒類の制限：quality-eligible（legal:tsushin-hanbai-shurui-kouri-menkyo-ec-toriatsukai-shurui）
- 使用済み自動車の解体業・破砕業の『許可』——引取業・フロン回収の『登録』と何が違うか：quality-eligible（legal:jidosha-recycle-kaitai-gyo-hasai-gyo-kyoka-youken-nagare）
- 障害者雇用の特例子会社とは？認定要件と親会社の雇用率への算入の仕組み：held（labor:shogaisha-tokurei-kogaisha-nintei-youken-roumu）
  - 公開レビュー記録が未登録です
  - 確認済みの公的な一次根拠が不足しています
  - 未確認一次資料：https://hourei.ndl.go.jp/simple/detail?lawId=0000168059 — 令和7年法律第63号『労働施策総合推進法等の一部改正法』は令和7年6月11日公布で障害者雇用促進法を改正。法律番号・公布日・被改正法は確認できたが、本文記載の施行日『2026-10-01』は当該ページ・参照可能なgo.jpでは確定できなかった。
- 就業規則で労働条件を下げられる？不利益変更の『合理性』（労働契約法10条）の考え方：quality-eligible（labor:shugyokisoku-furieki-henko-goriteki-henko-roukeiho-10jo-roumu）

## レビューの指摘

- [minor] scripts/labor-columns/248-shogaisha-tokurei-kogaisha-nintei-youken-roumu.md：「この記事の根拠」の改正メタ『最終改正 令和7年法律第63号、2026-10-01施行』のうち、法律番号（令和7年法律第63号）と公布日（令和7年6月11日・障害者雇用促進法を改正）はNDL法令情報で確認できたが、施行日『2026-10-01』は参照可能なgo.jp一次資料では確定できなかった。substantive content（第44条各号・第45条・第45条の2）はe-Gov本文で全件確認済みで、本文の法的記述には影響しない。 ／ 修正案：施行日の典拠を附則（e-Gov法令検索の障害者雇用促進法 改正附則）で再確認するか、確認できなければ『最終改正 令和7年法律第63号』までに留め施行日を落とす。ファイルは本審査では変更しない。

実行証跡：https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/47964526578
