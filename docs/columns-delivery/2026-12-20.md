# コラム生成・レビュー・公開判定（2026-12-20）

- 生成・機械検証：成功 6本
- レビュー処理：success ／ 判定：false
- レビュー指摘：blocker 0／major 2／minor 2
- 今回の候補指紋に対応する公開証跡登録：0本
- 自動公開の品質候補：0本
- 品質保留：6本 ／ 公開日待ち：0本
- 未確認の一次資料：5件
- 本番公開：この処理では実行していません。公開済み件数は未照会です。

正午の自動公開に渡せる品質候補は0本です。6本は保留、0本は公開日待ちです。
未確認記事の品質保留はforceでも解除しません。

## 記事別の判定

- 動物病院の物件は、契約前に何を確認するのか──用途地域・用途変更・排水と、開設届の主体：held（realestate:dobutsu-byoin-juuiryo-bukken-youto-haisui-boon）
  - 公開レビュー記録が未登録です
  - 候補指紋と修正後原稿が一致しません
  - 独立レビューの証跡不足、重複、またはレビュー後の原稿変更
  - 未確認一次資料：https://laws.e-gov.go.jp/law/404AC0000000046 — 獣医療法第3条第1項(開設の日から10日以内に都道府県知事へ届出)・第2条第2項(診療施設の定義)。e-Gov本文はJS描画のためWebFetchで取得不能。公開済みの既存記事91も同一内容を記載しており、一般に確立した条文として整合は確認したが一次サイト直読は未達。
- 相続した農地が「生産緑地」だった──特定生産緑地・納税猶予・買取申出と、売る順番：held（realestate:souzoku-seisan-ryokuchi-tokutei-nozei-yuyo-kaitori-baikyaku）
  - 公開レビュー記録が未登録です
  - 候補指紋と修正後原稿が一致しません
  - 独立レビューの証跡不足、重複、またはレビュー後の原稿変更
  - 未確認一次資料：https://www.nta.go.jp/publication/pamph/sozoku/pdf/nouchi_seido201812.pdf — 農地等の相続税の納税猶予(租特法第70条の6)で、生産緑地の買取りの申出・特定生産緑地の指定解除が打切り事由となる旨。PDF本文はWebFetchで直読できず、国税庁資料に基づく検索結果で整合を確認(本文も税額判断は税理士と留保)。
- 機能性表示食品の届出は何をそろえるのか｜トクホ・栄養機能食品との違いと、広告で言えること：held（legal:kinosei-hyoji-shokuhin-todokede-tokuho-chigai）
  - 公開レビュー記録が未登録です
  - 独立レビューに未解決の重大な指摘があります
  - 未確認一次資料：https://www.caa.go.jp/notice/assets/food_labeling_cms205_260703_01.pdf — 届出期限は現行で『60営業日前』(新規成分等は120営業日前)が基本。本文は『原則60日前』をリードに置き、60営業日前の資料があると両論併記で手引参照を促す(軽微なズレ)。CAA資料に基づく検索で確認、PDF直読は未達。
- 「相続分の放棄」と「相続放棄」はどう違うのか｜借金は消えるのか、書面はどう整えるのか：held（legal:souzokubun-houki-souzoku-houki-chigai-tetsuzuki）
  - 公開レビュー記録が未登録です
  - 独立レビューに未解決の重大な指摘があります
  - 未確認一次資料：https://laws.e-gov.go.jp/law/129AC0000000089 — 民法第915条(熟慮期間3か月)・第938/939条(相続放棄の方式・効力)・第899条(相続分に応じた権利義務の承継)・第905条(相続分の取戻権・1か月)・第909条(遺産分割の効力)。e-GovはJS描画でWebFetch不可、確立した基本条文として本文と整合は確認したが一次直読は未達。
- 訪問介護の登録ヘルパー──移動・待機・キャンセルの時間は、労働時間になるのか：held（labor:homon-kaigo-touroku-helper-idou-taiki-roudoujikan）
  - 公開レビュー記録が未登録です
  - 独立レビューに未解決の重大な指摘があります
  - 未確認一次資料：https://laws.e-gov.go.jp/law/334AC0000000137 — 最低賃金法第3条(地域別最低賃金=時間額)・第4条第1項(最低賃金額以上の支払義務)、施行規則第2条(出来高払制の時間額換算)。e-Gov本文は直読不可、確立内容として本文と整合。
- 採用内定は取り消せるのか──内定の法的性質と、入社前研修の賃金：held（labor:saiyo-naitei-torikeshi-nyusha-mae-kenshu-chingin）
  - 公開レビュー記録が未登録です
  - 独立レビューに未解決の重大な指摘があります

## レビューの指摘

- [major] scripts/realestate-columns/259-dobutsu-byoin-juuiryo-bukken-youto-haisui-boon.md：同一事業(realestate・/column)の公開済みコラム doubutsu-byoin-bukken-youken-kaisetsu-todokede(realestate-columns-daily-seed.ts に収載・LIVE)と、用途地域・獣医療法第3条の開設届(10日以内・都道府県知事)・トリミング併設＝第一種動物取扱業の登録という中核論点が重複する。.tmp/plan.json のカニバリ理由は人の診療所(12)・行政書士(39)・社労士(129)だけを挙げ、同一事業の既存動物病院記事を考慮していない。本文も当該既存記事へ言及・内部リンクせず、人の診療所記事とペット火葬記事にのみリンクしているため、カニバリ回避の根拠が本文で成立していない。 ／ 修正案：既存 doubutsu-byoin-bukken-youken-kaisetsu-todokede との棲み分け(用途変更確認申請・排水/廃棄物に特化し、構造設備基準は既存記事へ送る等)を plan と本文で明示し相互内部リンクを張るか、本記事の追加を見送る。
- [major] scripts/realestate-columns/260-souzoku-seisan-ryokuchi-tokutei-nozei-yuyo-kaitori-baikyaku.md：公開済みコラム souzoku-seisan-ryokuchi-baikyaku-nagare(同じ realestate-columns-daily-seed.ts・LIVE)とほぼ同一の論点(特定生産緑地への移行・買取りの申出〈生産緑地法第10条〉・相続税の納税猶予〈租特法第70条の6〉・面積500㎡/条例300㎡・2022年問題・分離受任)を扱う。plan.json のカニバリ理由は一般農地(15)・中華圏調整区域(183)のみで、直接重複する既存生産緑地記事を見落としている。本文も当該記事へ言及・リンクせず、一般農地記事にのみリンクしている。 ／ 修正案：既存 souzoku-seisan-ryokuchi-baikyaku-nagare との差分(台帳の調べ方・納税猶予打切の順番に限定等)を plan と本文で明示し相互リンクを張るか、既存記事への加筆・統合に切り替える。
- [minor] scripts/legal-columns/229-kinosei-hyoji-shokuhin-todokede-tokuho-chigai.md：結論冒頭と本文で届出期限を『販売しようとする日の原則60日前まで』と事実として提示している。消費者庁の現行の届出ガイドラインでは『60営業日前』(新規成分等は120営業日前)が基本。本文は『60営業日前と示す資料もある』『最新の手引で確認』と両論併記で留保しているため軽微。 ／ 修正案：リード/結論の記述を『原則60営業日前(資料により60日前と表記)』に寄せるか、冒頭から営業日基準で統一する。
- [minor] scripts/labor-columns/264-homon-kaigo-touroku-helper-idou-taiki-roudoujikan.md：『他の利用者宅での勤務の可能性など、当該労働者に代替業務を行わせる可能性を使用者が十分に検討したか』を基発第0827001号の記述として帰属しているが、通達本体ではこの『代替業務を行わせる可能性の検討』の文言を直接確認できなかった(厚労省関連資料・Q&Aの標準的解釈)。利用者キャンセルが当然には休業手当不要とならず使用者の責めで判断する、という核心は確認済み。 ／ 修正案：当該一文の根拠を通達そのものではなく厚労省の関連パンフレット/Q&Aへ帰属させるか、『通達の趣旨を踏まえた実務上の整理』と明記する。

実行証跡：https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/50513198024
