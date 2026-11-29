# コラム生成・レビュー・公開判定（2026-11-30）

- 生成・機械検証：成功 5本
- レビュー処理：success ／ 判定：false
- レビュー指摘：blocker 0／major 1／minor 2
- 今回の候補指紋に対応する公開証跡登録：0本
- 自動公開の品質候補：0本
- 品質保留：5本 ／ 公開日待ち：0本
- 未確認の一次資料：1件
- 本番公開：この処理では実行していません。公開済み件数は未照会です。

正午の自動公開に渡せる品質候補は0本です。5本は保留、0本は公開日待ちです。
未確認記事の品質保留はforceでも解除しません。

## 記事別の判定

- 時間貸駐車場（コインパーキング）の用地を探す：駐車場法の路外駐車場届出と都市計画法で見る物件の可否：held（realestate:jikan-kashi-chushajo-yochi-chushajoho-rogai-todokede）
  - 公開レビュー記録が未登録です
  - 独立レビューに未解決の重大な指摘があります
- 相続した土地が地図混乱地域で公図と現況が合わない：売る前にやること、頼む先の順番：held（realestate:souzoku-chizu-konran-chiiki-hikkai-tokutei-tochi-baikyaku）
  - 公開レビュー記録が未登録です
  - 独立レビューに未解決の重大な指摘があります
- 中古住宅を買う中国語の買主へ：既存住宅状況調査（インスペクション）と瑕疵保険をデューデリに組み込む：held（realestate:chugokugo-buyer-chuko-jutaku-inspection-kashi-hoken-dd）
  - 公開レビュー記録が未登録です
  - 独立レビューに未解決の重大な指摘があります
- 酒類製造免許のとり方——酒税法の最低製造数量基準と、クラフトビール・果実酒（ワイナリー）の申請実務：held（legal:shurui-seizo-menkyo-shuzeiho-saitei-seizo-suuryo-craft-beer）
  - 公開レビュー記録が未登録です
  - 候補指紋と修正後原稿が一致しません
  - 独立レビューの証跡不足、重複、またはレビュー後の原稿変更
  - 未確認一次資料：https://www.nta.go.jp/taxes/tetsuzuki/shinsei/annai/sake/annai/23600069.htm — 酒類製造免許の標準処理期間は『申請書提出日の翌日から2か月』（税務署長処理分）。本文は結論・表・FAQ・出典で一貫して『原則4か月』と記載しており一次資料と不一致。
- 中国・台湾の親会社から日本子会社へ出向する外国人──給与較差補填の労務と社会保険の算定：held（labor:chuka-taiwan-shukko-gaikokujin-kyuyo-kakusa-hoten-santei-roumu）
  - 公開レビュー記録が未登録です
  - 独立レビューに未解決の重大な指摘があります

## レビューの指摘

- [major] scripts/legal-columns/198-shurui-seizo-menkyo-shuzeiho-saitei-seizo-suuryo-craft-beer.md：標準処理期間を「申請書を提出した日の翌日から原則4か月」と記載（結論・本文表・FAQ・出典の4か所、および en/zh-tw/zh の全訳）。国税庁の酒類製造免許 申請案内ページでは、製造免許の標準処理期間は『申請書提出日の翌日から2か月』であり、一次資料と不一致。 ／ 修正案：「原則4か月」→「原則2か月（税務署長が処理する製造免許の標準処理期間）」に修正し、4言語すべてに反映する。確認先：国税庁 申請案内 https://www.nta.go.jp/taxes/tetsuzuki/shinsei/annai/sake/annai/23600069.htm
- [minor] scripts/realestate-columns/226-souzoku-chizu-konran-chiiki-hikkai-tokutei-tochi-baikyaku.md：「法務局が標準処理期間を6か月と定めています」が全国一律の印象を与える。実際は各法務局が個別に設定し、横浜地方法務局は令和7年10月受付分から9か月に変更。本文に『管轄で異なる』注記はある。 ／ 修正案：「多くの法務局で6か月程度（例：横浜は9か月など管轄差あり）」と、6か月が代表値である旨を明確化する。
- [minor] scripts/labor-columns/236-chuka-taiwan-shukko-gaikokujin-kyuyo-kakusa-hoten-santei-roumu.md：基発932号の取扱いは、出向先事業主が当該金銭給付を自らの賃金として徴収法11条2項の賃金総額に含め保険料を納付する旨を『申し出た場合』に出向先の賃金とみなす条件付きだが、本文はこの条件を省いてやや断定的に記述。 ／ 修正案：「出向先事業主が賃金総額に含めて納付する旨を申し出た場合」という条件を補記する。

実行証跡：https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/46305276290
