# コラム生成・レビュー・公開判定（2026-12-05）

- 生成・機械検証：成功 6本
- レビュー処理：success ／ 判定：false
- レビュー指摘：blocker 1／major 0／minor 1
- 今回の候補指紋に対応する公開証跡登録：0本
- 自動公開の品質候補：0本
- 品質保留：6本 ／ 公開日待ち：0本
- 未確認の一次資料：1件
- 本番公開：この処理では実行していません。公開済み件数は未照会です。

正午の自動公開に渡せる品質候補は0本です。6本は保留、0本は公開日待ちです。
未確認記事の品質保留はforceでも解除しません。

## 記事別の判定

- ライブハウスや小劇場を開くための物件要件——興行場の用途地域・特殊建築物・防音・消防：held（realestate:kougyoujou-livehouse-gekijo-bukken-youto-boon-shoubou）
  - 公開レビュー記録が未登録です
  - 独立レビューに未解決の重大な指摘があります
- 送電線の下の土地（線下地）を相続したら——区分地上権・線下補償と売却の進め方：held（realestate:souzoku-sendensenka-chi-kubunchijoken-sensen-hosho-baikyaku）
  - 公開レビュー記録が未登録です
  - 独立レビューに未解決の重大な指摘があります
- 接骨院・鍼灸マッサージの施術所を開く：あはき・柔整の開設届と開設者資格・施術管理者：held（legal:seijutsujo-kaisetsu-todokede-ahaki-judoseifuku）
  - 公開レビュー記録が未登録です
  - 候補指紋と修正後原稿が一致しません
  - 独立レビューの証跡不足、重複、またはレビュー後の原稿変更
- 養子がいる相続：普通養子・特別養子・連れ子の相続権と代襲、相続税の養子の数の制限：held（legal:youshi-engumi-souzoku-futsu-tokubetsu-daishu）
  - 公開レビュー記録が未登録です
  - 独立レビューに未解決の重大な指摘があります
- 中国・台湾へ駐在員を送るとき──労働契約の準拠法・二重契約と赴任規程の作り方：held（labor:kaigai-chuzai-niju-roudo-keiyaku-junkyoho-funin-kitei-roumu）
  - 公開レビュー記録が未登録です
  - 独立レビューに未解決の重大な指摘があります
  - 未確認一次資料：https://www.mhlw.go.jp/stf/pressrelease_nenkink20190516.html — 台湾との社会保障協定は協定相手国一覧に見当たらず『発効中の協定なし』を公的一覧で直接確認できなかった。記事は本文・根拠節で『未検証・台湾側は台湾法令の定め』と適切に留保しており、重大な断定はしていない
- 不動産管理会社の緊急対応とオンコール──手待ち時間は労働時間か、手当はどう設計するか：held（labor:fudosan-kanri-pm-bm-oncall-temachi-roudoujikan-roumu）
  - 公開レビュー記録が未登録です
  - 独立レビューに未解決の重大な指摘があります

## レビューの指摘

- [blocker] scripts/legal-columns/206-seijutsujo-kaisetsu-todokede-ahaki-judoseifuku.md：既存の公開済み法務コラム『はり・きゅう・あん摩マッサージ指圧の施術所を開く：開設届と構造設備基準』(slug: harikyu-massage-sejutsujo-kaisetsu-todokede-kozo-setsubi, souzoku-legal-columns-seed.ts:2093) と重複意図がある。既存記事は既に (1) あはきの開設届(9条の2)・構造設備(施行規則25条＝6.6/3.3㎡)・衛生(26条)・広告(7条)を扱い、(2) 接骨院＝柔道整復師法19/20/24条が別建てである旨も明記し、(3) キーワード『接骨院 柔道整復 開設届 柔道整復師法19条 違い はり きゅう』を狙っている。新記事206はほぼ同一のタイトル・同一ルート(/legal/column)・同一クエリ群を取り合い、plan.json の『legal 側に開設届の手続・構造設備基準…の記事がない』という重複回避理由は事実と異なる。新記事が足す独自要素(開設者資格/施術管理者/移転・承継・廃止の順序)はあるが、核心のあはき＋柔整の開設届・構造設備の比較は既存記事と正面から競合する。 ／ 修正案：公開前に資格者が、既存コラムとの関係を再設計する（新記事を『開設者資格・施術管理者・移転/承継/廃止』に絞って既存記事へ構造設備基準をcanonical的に集約する／統合する／タイトル・狙いクエリを明確に差別化する）。plan.json の重複回避理由も既存記事の存在を反映して修正する。本文・指紋は変更しない。
- [minor] scripts/realestate-columns/234-souzoku-sendensenka-chi-kubunchijoken-sensen-hosho-baikyaku.md：一次情報の引用URLの誤り。財産評価基本通達 27-4/27-5/27-6 の出典として https://www.nta.go.jp/law/tsutatsu/kihon/sisan/hyoka_new/02/02.htm を掲げているが、当該ページは通達10〜19（宅地・借地権等）で、27系は含まれていない。27-4/27-5/27-6 の本文は 02/06.htm にある（WebFetchで確認）。数値（家屋建築不可＝100分の50と借地権割合の高い方、構造用途制限＝100分の30）は正しく、質疑応答事例 04/42.htm の引用は正しいため、事実関係自体は裏取り済み。誤URLは日・英・zh・zh-tw の4言語すべてに存在する。 ／ 修正案：4言語の当該出典URLを 02/02.htm から 02/06.htm（27-4/27-5/27-6 の掲載ページ）へ修正する。

実行証跡：https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/47419872509
