# コラム生成・レビュー・公開判定（2026-12-28）

- 生成・機械検証：成功 6本
- レビュー処理：success ／ 判定：true
- レビュー指摘：blocker 0／major 0／minor 1
- 今回の候補指紋に対応する公開証跡登録：4本
- 自動公開の品質候補：4本
- 品質保留：2本 ／ 公開日待ち：0本
- 未確認の一次資料：1件
- 本番公開：この処理では実行していません。公開済み件数は未照会です。

4本は品質確認済み候補です。手動保留・既存DB・公開日・有効期限を公開実行時に再判定します。公開完了は実行結果で確認してください。
未確認記事の品質保留はforceでも解除しません。

## 記事別の判定

- 相続放棄したのに固定資産税の納付書が届いた。誰が払う？実家を手放す道筋を整理する：quality-eligible（realestate:souzoku-houki-kotei-shisanzei-genni-shoyusha-343jo）
- 個室サウナ・プライベートサウナの物件、公衆浴場法はかかる？用途地域と消防も確認する：held（realestate:koshitsu-sauna-private-sauna-bukken-koshu-yokujoho-tekiyo-youto）
  - 公開レビュー記録が未登録です
  - 確認済みの公的な一次根拠が不足しています
  - 未確認一次資料：https://www.tfd.metro.tokyo.lg.jp/kouhyou/kijun/yobo/yobo_inspection.html — 東京消防庁 予防事務審査・検査基準Ⅱに『サウナ設備』(第3章第2節第9項)の項目が実在することは確認。ただし本文が引用する『対流型サウナ室を2方向避難が確保された階に設ける』旨の具体文言までは未確認(minor findingとして記録)。
- 酒類の卸売をしたい——輸出入酒類卸売業免許の要件と申請の流れ：quality-eligible（legal:shurui-oroshiuri-menkyo-yushutsunyu-kokuzeicho-tetsuzuki）
- 優良産廃処理業者認定制度とは——通常の許可との違いと更新のメリット：quality-eligible（legal:sanpai-shori-gyo-yuryo-nintei-seido-haikibutsu-14jo3）
- キッチンカーで人を雇うときの労務——運転・調理の兼務、直行直帰、歩合はどう扱う：quality-eligible（labor:kitchen-car-idouhanbai-roumu-unten-chori-kenmu-buai）
- 退職後の健康保険、任意継続と国民健康保険どちらを選ぶ——2022年の脱退要件緩和も整理：held（labor:taishoku-shakaihoken-nini-keizoku-kokuho-sentaku-2022）
  - 公開レビュー記録が未登録です
  - 確認済みの公的な一次根拠が不足しています

## レビューの指摘

- [minor] scripts/realestate-columns/270-koshitsu-sauna-private-sauna-bukken-koshu-yokujoho-tekiyo-youto.md：本文で「東京消防庁は、対流型サウナ室の設置について…2方向避難が確保された階に設けることを原則とする要領を示しています」と具体的な規制を断定的に引用しているが、「この記事の出典（一次情報）」節に東京消防庁の該当資料（予防事務審査・検査基準Ⅱ 第3章第2節第9項「サウナ設備」等）のURLと参照日が記載されていない。審査では東京消防庁サイトにサウナ設備の審査基準項目が実在することは確認できたが、引用された具体文言までは確認できなかった。 ／ 修正案：出典節に東京消防庁の審査基準（サウナ設備）の該当資料と参照日を追加するか、本文を『所轄消防署・東京消防庁の審査基準で確認』とより一般化した表現に留める。EN/zh/zh-tw の同一箇所も同様。

実行証跡：https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/52148334398
