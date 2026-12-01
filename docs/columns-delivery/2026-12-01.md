# コラム生成・レビュー・公開判定（2026-12-01）

- 生成・機械検証：成功 6本
- レビュー処理：success ／ 判定：false
- レビュー指摘：blocker 0／major 1／minor 0
- 今回の候補指紋に対応する公開証跡登録：0本
- 自動公開の品質候補：0本
- 品質保留：6本 ／ 公開日待ち：0本
- 未確認の一次資料：0件
- 本番公開：この処理では実行していません。公開済み件数は未照会です。

正午の自動公開に渡せる品質候補は0本です。6本は保留、0本は公開日待ちです。
未確認記事の品質保留はforceでも解除しません。

## 記事別の判定

- 学習塾・予備校の物件は、契約前に何を確認するのか──用途地域・消防の用途区分・採光と避難：held（realestate:juku-yobiko-bukken-youto-chiiki-tokutei-boka-hinan）
  - 公開レビュー記録が未登録です
  - 独立レビューに未解決の重大な指摘があります
- 貸金業の登録は何が要るのか——純資産5000万円・貸金業務取扱主任者・登録先の順番：held（legal:kashikingyo-touroku-junshisan-5000man-shunin-shinsei）
  - 公開レビュー記録が未登録です
  - 候補指紋と修正後原稿が一致しません
  - 独立レビューの証跡不足、重複、またはレビュー後の原稿変更
- 不動産賃貸業だけで『経営・管理』の在留資格は取れるのか——事業規模と常勤性の壁（中国・台湾の方向け）：held（legal:keieikanri-zairyu-fudosan-chintaigyo-nomi-kahi-jigyo-kibo-chuka-taiwan）
  - 公開レビュー記録が未登録です
  - 独立レビューに未解決の重大な指摘があります
- 受遺者が自分より先に亡くなったら、遺言はどうなるのか——予備的遺言（補充遺言）の書き方：held（legal:yobiteki-yuigon-hojuu-juisha-senshibou-994jo-995jo）
  - 公開レビュー記録が未登録です
  - 独立レビューに未解決の重大な指摘があります
- 定期巡回・随時対応型訪問介護看護の24時間体制は、労務でどう組むのか──オンコール・夜間シフトの設計：held（labor:teiki-junkai-zuiji-taio-kango-24ji-oncall-shift-roumu）
  - 公開レビュー記録が未登録です
  - 独立レビューに未解決の重大な指摘があります
- クリーニング店を開くとき、労務で何を整えるのか──有機溶剤健診・短時間パート・シフトの基本：held（labor:cleaning-ten-kaigyo-yukiyouzai-tokutei-kagaku-kenshin-part-roumu）
  - 公開レビュー記録が未登録です
  - 独立レビューに未解決の重大な指摘があります

## レビューの指摘

- [major] src/lib/data/souzoku-legal-columns-seed.ts / scripts/legal-columns/199-kashikingyo-touroku-junshisan-5000man-shunin-shinsei.md：新規記事『貸金業の登録は何が要るのか──純資産5000万円・貸金業務取扱主任者・登録先の順番』(slug: kashikingyo-touroku-junshisan-5000man-shunin-shinsei) が、2026-11-17公開済みの既存記事『貸金業の登録を受けるには――純資産5000万円・貸金業務取扱主任者・営業所要件の全体像』(slug: kashikin-gyo-touroku-yoken-shunin-junshisan) と主題・タイトル型・条文引用(貸金業法3条/6条14号・3項/12条の3、施行令3条の2、弁護士法72条、サービサー法)・表(登録先/純資産の法人個人区分/主任者)・FAQ(純資産は登録時だけか/主任者は1人で足りるか/登録すれば取立て自由か の3問はほぼ逐語一致)まで重複し、同一business(legal)で検索意図がカニバリする。plan.jsonのcannibalization欄は質屋営業記事のみを比較対象にしており、この近接する既存記事に触れていないため、カニバリ回避の理由が本文で成立していない。本文冒頭も既存記事へ『要件の詳細はそちら』とリンクし重複を自認。 ／ 修正案：公開前に有資格者レビューで判断。選択肢:(1)新規記事を『登録先の決め方・段取りの順番』という差別化軸に限定し、純資産/主任者/欠格の要件解説と重複FAQを削って既存記事へ委譲する、(2)既存記事と統合する、(3)公開を保留。いずれにせよ本文・指紋・承認記録は変更せず、生成担当の自己承認では通さない。

実行証跡：https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/46554398022
