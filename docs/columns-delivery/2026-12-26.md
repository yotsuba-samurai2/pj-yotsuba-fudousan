# コラム生成・レビュー・公開判定（2026-12-26）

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

- 配偶者居住権が付いた実家、売れない？登記と売却の制約を整理する：quality-eligible（realestate:souzoku-haigusha-kyojuken-1028jo-touki-baikyaku-seiyaku）
- 認知症の親の自宅を売る前に。居住用不動産の処分には家裁の許可がいる：quality-eligible（realestate:seinen-kouken-kyojuyo-fudosan-shobun-kyoka-859jo3-ninchisho-oya-jitaku）
- 遺産分割前でも引き出せる？預貯金の払戻し制度と上限を整理する：quality-eligible（legal:isan-bunkatsu-mae-yochokin-haraimodoshi-909jo2-jougen）
- 遺品整理業を始めたい——つまずくのは一般廃棄物の収集運搬許可：quality-eligible（legal:ihin-seiri-gyo-kaigyo-ippan-haikibutsu-shushu-unpan-kyoka-kobutsusho）
- 遺品整理業の労務——重量物・腰痛・単独作業・心の負担にどう備えるか：quality-eligible（labor:ihin-seiri-gyo-roumu-juuryobutsu-yotsu-yobou-tandoku-sagyo-mental）
- 面貸し（ブース貸し）美容師は業務委託でよいのか——労働者性と社会保険：quality-eligible（labor:menkashi-booth-kashi-biyoshi-gyomuitaku-roudoushasei-shakaihoken-roumu）

## レビューの指摘

- [minor] scripts/realestate-columns/en/267-souzoku-haigusha-kyojuken-1028jo-touki-baikyaku-seiyaku.md：内部リンク「相続したときにまず何をするか／繼承不動產的出售諮詢」が、日本語版の個別コラム /column/souzoku-toki-gimuka-baikyaku ではなく /en/souzoku（相談ランディング）を指しており、zh-tw/zh版も同様（/zh-tw/souzoku・/zh/souzoku）。リンク先が日本語版と不一致。 ／ 修正案：4言語で該当リンク先を日本語版と同一のコラムslug（/<locale>/column/souzoku-toki-gimuka-baikyaku）に揃える。法的主張の不一致ではないため公開可否には影響しない。
- [minor] scripts/legal-columns/236-isan-bunkatsu-mae-yochokin-haraimodoshi-909jo2-jougen.md：.tmp/plan.json は「909条の2 払戻し制度を扱う記事は既存0件」とするが、本文は既存コラム souzoku-yochokin-karibarai（仮払い制度の基本解説）へ自らリンクしている。plan の『0件』は不正確。ただし本稿は『上限計算・保全処分(200条3項)との使い分け』に主題を限定し基本解説記事と相互リンクで差別化しており、本文上の重複意図は成立していない。 ／ 修正案：plan の記述上の不正確さにとどまり本文のカニバリ回避は成立。対応不要だが、今後 plan の『0件』主張は既存ハブ記事の有無を確認して記述する。
- [minor] scripts/legal-columns/237-ihin-seiri-gyo-kaigyo-ippan-haikibutsu-shushu-unpan-kyoka-kobutsusho.md：平成30年法務省令第29号の『公布 平成30年11月21日』の公布日のみ、go.jp 一次資料で直接確認できなかった（e-Govの省令本体はJSレンダリングのため本文取得不可。150万円の額自体は法務省資料で確認済み）。※この指摘は236の省令引用にも共通。 ／ 修正案：重要な実体的事実（150万円・1/3×法定相続分）は確認済みのため公開可否に影響しない。公布日は一次資料での裏取りが望ましい。
- [minor] scripts/labor-columns/270-ihin-seiri-gyo-roumu-juuryobutsu-yotsu-yobou-tandoku-sagyo-mental.md：『満18歳以上の女性は継続20kg/断続30kg以上の重量物業務に就かせてはならない』の根拠を女性労働基準規則第2条のみ引用しているが、全女性への適用は正確には第3条が第2条第1項第1号を準用する構造（第2条第1項の直接の名宛人は妊娠中の女性）。数値・結論は正しい。 ／ 修正案：厚労省も通常は第2条の表を根拠に案内しており実務上の慣用表現。精確性を期すなら『第2条・第3条』と併記。数値は確認済みのため公開可否に影響しない。

実行証跡：https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/51829848473
