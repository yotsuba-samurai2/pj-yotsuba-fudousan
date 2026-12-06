# コラム生成・レビュー・公開判定（2026-12-07）

- 生成・機械検証：成功 6本
- レビュー処理：success ／ 判定：true
- レビュー指摘：blocker 0／major 0／minor 0
- 今回の候補指紋に対応する公開証跡登録：4本
- 自動公開の品質候補：4本
- 品質保留：2本 ／ 公開日待ち：0本
- 未確認の一次資料：1件
- 本番公開：この処理では実行していません。公開済み件数は未照会です。

4本は品質確認済み候補です。手動保留・既存DB・公開日・有効期限を公開実行時に再判定します。公開完了は実行結果で確認してください。
未確認記事の品質保留はforceでも解除しません。

## 記事別の判定

- ゴルフ練習場を開くための物件は、どんな許認可と立地の確認が要りますか？：quality-eligible（realestate:golf-renshujo-bukken-youto-chosei-kuiki-kenchiku-kyoka）
- 相続した借地上の建物を地主が譲渡を認めてくれないとき、どう売れますか？：held（realestate:souzoku-shakuchi-tatemono-shakuchi-hishou-19jo-daidaku-baikyaku）
  - 公開レビュー記録が未登録です
  - 確認済みの公的な一次根拠が不足しています
  - 未確認一次資料：https://www.courts.go.jp/tokyo/saiban/minji-section22/minji-section22-2/index.html — 借地非訟手続の流れ（管轄・申立書提出・手続代理人は弁護士・鑑定委員会の意見聴取と費用国負担）の補足出典。substantiveな制度内容は借地借家法本文で確認済みのため本URLは未取得（手続運用の参考）。
- 温泉を掘って使うには、温泉法のどんな許可が要りますか？掘削・採取・利用許可の流れ：quality-eligible（legal:onsen-kussaku-riyo-kyoka-onsenho-youken-nagare）
- 岩石を採る事業を始めるには、採石法のどんな登録と認可が要りますか？：quality-eligible（legal:saiseki-gyosha-touroku-ganseki-saishu-keikaku-ninka）
- 船員を雇うと、労働時間や社会保険は陸上の社員と何が違いますか？：held（labor:senin-hou-senin-hoken-gyosen-naiko-roudoujikan-roumu）
  - 公開レビュー記録が未登録です
  - 確認済みの公的な一次根拠が不足しています
- 粉じんの出る作業では、特別教育やじん肺健診をどう整えればよいですか？：quality-eligible（labor:funjin-sagyo-jinpai-kenshin-tokubetsu-kyoiku-roumu）

実行証跡：https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/47696013075
