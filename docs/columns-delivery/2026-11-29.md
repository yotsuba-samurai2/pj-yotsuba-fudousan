# コラム生成・レビュー・公開判定（2026-11-29）

- 生成・機械検証：成功 6本
- レビュー処理：success ／ 判定：true
- レビュー指摘：blocker 0／major 0／minor 0
- 今回の候補指紋に対応する公開証跡登録：5本
- 自動公開の品質候補：5本
- 品質保留：1本 ／ 公開日待ち：0本
- 未確認の一次資料：1件
- 本番公開：この処理では実行していません。公開済み件数は未照会です。

5本は品質確認済み候補です。手動保留・既存DB・公開日・有効期限を公開実行時に再判定します。公開完了は実行結果で確認してください。
未確認記事の品質保留はforceでも解除しません。

## 記事別の判定

- 工場跡地の売買で土壌汚染対策法の調査が要るのはどんなときか：quality-eligible（realestate:koujo-atochi-dojo-osen-taisakuho-chosa-keishitsu-henko-baibai）
- 相続した実家が土砂災害特別警戒区域（レッドゾーン）にあるとき、売却で何を説明するのか：quality-eligible（realestate:souzoku-jikka-dosha-saigai-tokubetsu-keikai-kuiki-redzone-baikyaku-juusetsu）
- 【中国語・専門家向け】日本の登記事項証明書（登記簿）の読み方 — 表題部・甲区・乙区・抵当権・差押：quality-eligible（realestate:chugokugo-pro-touki-jiko-shomeisho-yomikata-kou-otsu-ku-dd）
- 認定日本語教育機関の認定申請（2024年施行の新制度）は何を満たせば通るのか：quality-eligible（legal:nintei-nihongo-kyoiku-kikan-nintei-shinsei-2024-katei-nintei-youken）
- 建設リサイクル法の分別解体等の届出はいつ・誰が出すのか（対象となる解体の規模）：quality-eligible（legal:kensetsu-recycle-ho-bunbetsu-kaitai-todokede-nagare-taishou-kibo）
- 障害者を雇うときの「合理的配慮」の提供義務は何をどこまで行うのか：held（labor:shogaisha-koyo-goriteki-hairyo-teikyo-gimu-sokushinho）
  - 公開レビュー記録が未登録です
  - 確認済みの公的な一次根拠が不足しています
  - 未確認一次資料：https://www.mhlw.go.jp/ — 合理的配慮指針(平成27年厚生労働省告示第117号)の過重な負担6要素(事業活動への影響・実現困難度・費用負担・企業規模・財務状況・公的支援)、合理的配慮規定は平成25年法律第46号改正で平成28年4月1日施行。制度枠組みを確認(告示本文は厚労省所管)

実行証跡：https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/46182940998
