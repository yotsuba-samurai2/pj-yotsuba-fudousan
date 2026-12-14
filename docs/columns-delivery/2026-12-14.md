# コラム生成・レビュー・公開判定（2026-12-14）

- 生成・機械検証：成功 6本
- レビュー処理：success ／ 判定：true
- レビュー指摘：blocker 0／major 0／minor 1
- 今回の候補指紋に対応する公開証跡登録：4本
- 自動公開の品質候補：4本
- 品質保留：2本 ／ 公開日待ち：0本
- 未確認の一次資料：0件
- 本番公開：この処理では実行していません。公開済み件数は未照会です。

4本は品質確認済み候補です。手動保留・既存DB・公開日・有効期限を公開実行時に再判定します。公開完了は実行結果で確認してください。
未確認記事の品質保留はforceでも解除しません。

## 記事別の判定

- 定期借地権付き分譲マンションを買うときの残存期間・解体準備金・ローンの確認点（中国語投資家向け）：quality-eligible（realestate:chugokugo-buyer-teiki-shakuchiken-mansion-zonzoku-kaitai-dd）
- 敷地権の登記がない古い区分マンションを相続したときの分離処分と売却の進め方：quality-eligible（realestate:souzoku-shikichiken-touki-nashi-kodai-mansion-bunri-shobun-baikyaku）
- 特定技能に追加された4分野（自動車運送・鉄道・林業・木材産業）の受入れと協議会加入の手続き：quality-eligible（legal:tokutei-ginou-shin4bunya-2024-kyogikai-ukeire-chuka-taiwan）
- 高度専門職・高度人材が親を日本に呼ぶときの在留（特定活動）の要件と手続き（中国・台湾籍向け）：held（legal:kodo-jinzai-oya-taido-tokutei-katsudo-chuka-taiwan）
  - 公開レビュー記録が未登録です
  - 確認済みの公的な一次根拠が不足しています
- 特定技能の新分野（林業・鉄道・木材産業）で外国人を受け入れるときの労働時間と社会保険の設計：held（labor:tokutei-ginou-ringyo-tetsudo-mokuzai-shin4bunya-roumu）
  - 公開レビュー記録が未登録です
  - 確認済みの公的な一次根拠が不足しています
- 引越業の繁忙期集中に対応する1年単位の変形労働時間制と改善基準告示の労務：quality-eligible（labor:hikkoshi-gyo-hanboki-shuchu-1nen-henkei-kaizen-kijun-roumu）

## レビューの指摘

- [minor] scripts/legal-columns/zh/222-kodo-jinzai-oya-taido-tokutei-katsudo-chuka-taiwan.md：簡体字の変換誤字「户籍谤本」（本文・表・FAQの計3箇所）。正しくは「户籍誊本（謄本）」。「谤」は誹謗の意で、戸籍謄本の意味にならない。他言語版（日本語「戸籍謄本」、zh-tw「戶籍謄本」、en「family register」）は正しく、法的内容への影響はないが表記誤り。 ／ 修正案：「户籍谤本」を「户籍誊本」（または「户籍謄本」）に修正。line 37・43・82。

実行証跡：https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/49206252022
