# コラム生成・レビュー・公開判定（2026-12-12）

- 生成・機械検証：成功 6本
- レビュー処理：success ／ 判定：true
- レビュー指摘：blocker 0／major 0／minor 4
- 今回の候補指紋に対応する公開証跡登録：6本
- 自動公開の品質候補：6本
- 品質保留：0本 ／ 公開日待ち：0本
- 未確認の一次資料：0件
- 本番公開：この処理では実行していません。公開済み件数は未照会です。

6本は品質確認済み候補です。手動保留・既存DB・公開日・有効期限を公開実行時に再判定します。公開完了は実行結果で確認してください。
未確認記事の品質保留はforceでも解除しません。

## 記事別の判定

- 中国語話者の専門家向け：底地（そこち）に投資する前に確認する地代・更新・出口のデューデリ：quality-eligible（realestate:chugokugo-pro-sokochi-toshi-jidai-kaitei-koshin-kyozetsu-dd）
- 市街化調整区域の農地で農家レストラン・農泊を始める物件の要件は？：quality-eligible（realestate:nouka-restaurant-nouhaku-chosei-kuiki-nochi-tenyo-bukken）
- 特定活動46号の申請書類：中国・台湾出身者の学歴証明、指定書と転職時の変更許可：quality-eligible（legal:tokutei-katsudo-46go-honpou-daisotsu-chuka-taiwan-gaitosei）
- 自動車販売業の回送運行許可（ディーラーナンバー）はどう取るのか？：quality-eligible（legal:kaiso-unko-kyoka-dealer-number-jidosha-hanbai）
- 中小企業が企業型確定拠出年金（DC）を導入するときの労務の要点は？：quality-eligible（labor:kigyogata-dc-kakutei-kyoshutsu-nenkin-dounyu-roushi-roumu）
- 定年後に再雇用した高齢者は、無期転換の特例を使えるのか？：quality-eligible（labor:muki-tenkan-tokurei-dai2shu-keikaku-nintei-teinen-go-roumu）

## レビューの指摘

- [minor] scripts/labor-columns/en/251-kigyogata-dc-kakutei-kyoshutsu-nenkin-dounyu-roushi-roumu.md：英文の概要で “invests them” の指示対象が暗示されている。リード・表・FAQから掛金と分かり、本人が運用する意味は変わらない。 ／ 修正案：次回校正時に employer makes contributions and the member chooses how to invest them のように明確にする。
- [minor] scripts/labor-columns/252-muki-tenkan-tokurei-dai2shu-keikaku-nintei-teinen-go-roumu.md：通常ルールの各該当更新時に明示する2項目は正しい。特例の直前の文と異なり、一般ルールにも書面等が必要な旨が同じ文で明示されていない。 ／ 修正案：4言語の通常ルールにも書面（法定要件を満たす電子的方法を含む）で明示すると補う。
- [minor] scripts/legal-columns/217-kaiso-unko-kyoka-dealer-number-jidosha-hanbai.md：関東の販売業の月平均12両と大型車・輸入車の換算は正しく別表リンクもあるが、別表1その二注1の1両未満の切上げまで要約されていない。境界に近い実績の読者には注記が有用。 ／ 修正案：次回は4言語で端数は同表の注記に従う旨も添える。各月12両や3か月実数36両が必須という説明にはしない。
- [minor] scripts/legal-columns/en/216-tokutei-katsudo-46go-honpou-daisotsu-chuka-taiwan-gaitosei.md：英語等の一部の役割表・著者表記では事務所名が訳名のみ。独立事業体と担当の意味に誤りはないが、各言語で日本語の正式表記を保つ編集方針には揺れがある。 ／ 修正案：英語等の初出・役割表には正式な日本語名を添え、訳名を説明として残す。ほかの対象記事の同様の表記も次回の校正で統一する。

実行証跡：https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/590
