# コラム生成・レビュー・公開判定（2026-12-13）

- 生成・機械検証：成功 3本
- レビュー処理：success ／ 判定：false
- レビュー指摘：blocker 0／major 1／minor 0
- 今回の候補指紋に対応する公開証跡登録：0本
- 自動公開の品質候補：0本
- 品質保留：3本 ／ 公開日待ち：0本
- 未確認の一次資料：1件
- 本番公開：この処理では実行していません。公開済み件数は未照会です。

正午の自動公開に渡せる品質候補は0本です。3本は保留、0本は公開日待ちです。
未確認記事の品質保留はforceでも解除しません。

## 記事別の判定

- 外国法人名義で日本の不動産を登記するとき、宣誓供述書とアポスティーユは？：held（realestate:chugokugo-pro-gaikoku-hojin-meigi-touki-sensei-kyojutsu-apostille）
  - 公開レビュー記録が未登録です
  - 独立レビューに未解決の重大な指摘があります
- 自筆証書遺言を法務局に預けると検認が要らなくなる？保管制度の使い方：held（legal:jihitsu-shosho-yuigon-houmukyoku-hokan-kennin-fuyo）
  - 公開レビュー記録が未登録です
  - 候補指紋と修正後原稿が一致しません
  - 独立レビューの証跡不足、重複、またはレビュー後の原稿変更
  - 未確認一次資料：https://houmukyoku.moj.go.jp/tottori/page000001_00087.html — 自筆証書遺言書保管制度の開始（施行）は令和2年＝2020年7月10日。法務省広報誌（moj.go.jp/KANBOU/KOHOSHI/no69）および複数の法務局ページ題名『令和2年7月10日開始』で確認。本文の『2021年9月1日施行／in force from 1 September 2021』は誤り
- 2024年度の保育士配置基準改正、短時間保育士と常勤換算の労務は？：held（labor:hoikushi-haichi-kijun-2024-tanjikan-jokin-kanzan-roumu）
  - 公開レビュー記録が未登録です
  - 独立レビューに未解決の重大な指摘があります

## レビューの指摘

- [major] scripts/legal-columns/220-jihitsu-shosho-yuigon-houmukyoku-hokan-kennin-fuyo.md：施行日の誤り。本文冒頭および出典欄で『法務局における遺言書の保管等に関する法律（平成30年法律第73号、2021年9月1日施行）』と断定しているが、自筆証書遺言書保管制度の開始＝施行日は令和2年（2020年）7月10日。法務省広報誌（moj.go.jp/KANBOU/KOHOSHI）および複数の地方法務局ページ（題名に『令和2年7月10日開始』）で確認。法律番号・第11条の検認適用除外・第4条等の実体規定は正しいが、引用した施行日が約1年ずれている。英・繁体字・簡体字の全訳文でも同一の誤り（『in force from 1 September 2021』『2021年9月1日施行』）。 ／ 修正案：施行日を『令和2年（2020年）7月10日施行』に修正（4言語すべて）。法律の公布は平成30年7月13日・保管制度の開始は2020年7月10日。※ファイルは変更していない（審査のみ）。

実行証跡：https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/49065116976
