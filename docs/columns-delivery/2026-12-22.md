# コラム生成・レビュー・公開判定（2026-12-22）

- 生成・機械検証：成功 6本
- レビュー処理：success ／ 判定：true
- レビュー指摘：blocker 0／major 0／minor 2
- 今回の候補指紋に対応する公開証跡登録：6本
- 自動公開の品質候補：6本
- 品質保留：0本 ／ 公開日待ち：0本
- 未確認の一次資料：0件
- 本番公開：この処理では実行していません。公開済み件数は未照会です。

6本は品質確認済み候補です。手動保留・既存DB・公開日・有効期限を公開実行時に再判定します。公開完了は実行結果で確認してください。
未確認記事の品質保留はforceでも解除しません。

## 記事別の判定

- 結婚式場・ゲストハウスウェディング会場を開くとき、物件は何を確認する？用途地域・用途変更・飲食と消防：quality-eligible（realestate:wedding-hiroen-kaijo-bukken-youto-chiiki-inshoku-shobo）
- 農地バンク（農地中間管理機構）に貸している農地を相続したら？契約の承継・中途解約・売却の進め方：quality-eligible（realestate:souzoku-nochi-bank-chukan-kanri-kiko-riyoken-shoukei-kaiyaku-baikyaku）
- 民泊の『住宅宿泊管理業者』『住宅宿泊仲介業者』の登録とは｜届出家主が委託するときの要件：quality-eligible（legal:jutaku-shukuhaku-kanrigyo-chukaigyo-touroku-minpaku-youken）
- ゴルフ会員権・リゾート会員権を相続したら｜名義書換・退会・預託金返還の進め方：quality-eligible（legal:golf-resort-kaiinken-souzoku-meigi-kakikae-taikai-takuchokin）
- 障害者雇用納付金・調整金・報奨金の申告はどうする？法定雇用率2.7%引上げ後の実務：quality-eligible（labor:shogaisha-koyo-nofukin-chouseikin-houshokin-shinkoku-roumu）
- 脳・心臓疾患（過労死）の労災はどう認定される？認定基準と長時間労働の企業対策：quality-eligible（labor:nou-shinzou-shikkan-karoshi-rosai-nintei-kijun-choujikan-roumu）

## レビューの指摘

- [minor] scripts/labor-columns/zh-tw/268-shogaisha-koyo-nofukin-chouseikin-houshokin-shinkoku-roumu.md：日本語原稿の『障害者雇用促進法第86条第3号』を、zh-tw訳で『第86條第3項』と訳出している（号→項の取り違え）。指す罰則規定（文書提出拒否・虚偽記載文書の30万円以下の罰金）は同一で実害は小さいが、条項番号の種別が不一致。 ／ 修正案：zh-tw の該当箇所を『第86條第3款』または『第86條第3號』に修正し、日本語の『号』と整合させる。
- [minor] scripts/realestate-columns/263-wedding-hiroen-kaijo-bukken-youto-chiiki-inshoku-shobo.md：本文で飲食店営業許可の『有効期間（5年を下らない期間）』を食品衛生法第55条第1項の文脈に含めて記述しているが、有効期間の根拠は厳密には第55条第3項。出典一覧も第55条第1項のみを引用。 ／ 修正案：有効期間の根拠として第55条第3項を補記するか、本文の条項帰属を明確化する（内容自体は正確なため軽微）。

実行証跡：https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/50897252855
