# コラム生成・レビュー・公開判定（2026-12-13）

- 生成・機械検証：成功 6本
- レビュー処理：success ／ 判定：true
- レビュー指摘：blocker 0／major 0／minor 1
- 今回の候補指紋に対応する公開証跡登録：6本
- 自動公開の品質候補：6本
- 品質保留：0本 ／ 公開日待ち：0本
- 未確認の一次資料：0件
- 本番公開：この処理では実行していません。公開済み件数は未照会です。

6本は品質確認済み候補です。手動保留・既存DB・公開日・有効期限を公開実行時に再判定します。公開完了は実行結果で確認してください。
未確認記事の品質保留はforceでも解除しません。

## 記事別の判定

- 金属スクラップ・再生資源ヤードを置ける土地か—近年の『ヤード条例』で物件選びはどう変わったか：quality-eligible（realestate:scrap-yard-kinzoku-kuzu-saisei-shigen-jorei-bukken-ricchi）
- 相続した被災マンションをどうするか：再建・取壊し・売却への備え：quality-eligible（realestate:souzoku-hisai-kubun-shoyu-mansion-saiken-torikowashi-baikyaku）
- ビルメン会社の『都道府県知事登録』——建築物衛生法の登録8業種の要件と申請：quality-eligible（legal:biru-kanriho-kenchikubutsu-kankyo-eisei-sogo-kanri-gyo-touroku-8gyoshu）
- J-SkipとJ-Findの違いは？高度専門職のポイント制との使い分け：quality-eligible（legal:j-skip-j-find-tokubetsu-kodo-jinzai-mirai-sozo-jinzai-zairyu-chuka-taiwan）
- 中途採用比率の公表義務とは？常時301人以上の企業が公表する項目：quality-eligible（labor:chuto-saiyo-hiritsu-kohyo-gimu-301nin-roushisaku-suishinho）
- くるみん・えるぼし認定を取る意味はありますか？取得基準・申請・入札や税での活用：quality-eligible（labor:kurumin-eruboshi-nintei-shutoku-jisedai-josei-katsuyaku）

## レビューの指摘

- [minor] scripts/legal-columns/zh/218-biru-kanriho-kenchikubutsu-kankyo-eisei-sogo-kanri-gyo-touroku-8gyoshu.md：簡体字で「登录」と「登记」を併用。冒頭の括弧で対応関係を明示しており、意味や法的要件に齟齬はない。 ／ 修正案：任意の表記整理。日本語の登録表示を示す必要のない一般説明は「登记」に寄せると読みやすい。

実行証跡：https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/591
