# コラム生成・レビュー・公開判定（2026-12-21）

- 生成・機械検証：成功 6本
- レビュー処理：success ／ 判定：true
- レビュー指摘：blocker 0／major 0／minor 2
- 今回の候補指紋に対応する公開証跡登録：4本
- 自動公開の品質候補：4本
- 品質保留：2本 ／ 公開日待ち：0本
- 未確認の一次資料：0件
- 本番公開：この処理では実行していません。公開済み件数は未照会です。

4本は品質確認済み候補です。手動保留・既存DB・公開日・有効期限を公開実行時に再判定します。公開完了は実行結果で確認してください。
未確認記事の品質保留はforceでも解除しません。

## 記事別の判定

- eスポーツ施設・ゲーミングカフェの物件選び――用途地域・風営法該当性・消防・深夜営業の確認点：quality-eligible（realestate:esports-gaming-cafe-bukken-youto-fuei-shobo-shinya）
- 【簡体字・買主向け】古家付き土地の地中障害物・旧浄化槽と契約不適合責任――解体前デューデリジェンス：quality-eligible（realestate:chugokugo-buyer-chichu-shougaibutsu-kyu-jokaso-keiyaku-futekigo-dd）
- 食鳥処理場の許可と認定小規模食鳥処理業者の認定｜施設基準と手続の流れ：quality-eligible（legal:shokucho-shori-jo-ninka-shokibo-shisetsu-kijun-nagare）
- 相続した小型船舶・プレジャーボートの名義変更｜移転登録の手続・費用・必要書類：quality-eligible（legal:souzoku-kogata-senpaku-pleasure-boat-iten-touroku-jci）
- 高額療養費制度の実務──限度額適用認定証・多数回該当・世帯合算のしくみ：held（labor:kogaku-ryoyohi-gendogaku-nintei-tasukai-gassan-roumu）
  - 公開レビュー記録が未登録です
  - 確認済みの公的な一次根拠が不足しています
- 労災保険のメリット制──保険料率が増減するしくみと、事業主が争える範囲（2023年通達・2024年最高裁）：held（labor:rosai-merit-sei-hokenryoritsu-fufuku-2023-roumu）
  - 公開レビュー記録が未登録です
  - 確認済みの公的な一次根拠が不足しています

## レビューの指摘

- [minor] scripts/labor-columns/266-kogaku-ryoyohi-gendogaku-nintei-tasukai-gassan-roumu.md：本文が扱う令和8年(2026年)8月診療分からの改定で、協会けんぽ公式ページが同時に新設と明記する『年間上限額（ア168万・イ111万・ウ/エ53万・オ29万）』に一切触れていない。記載金額は正確で虚偽はないが、同一改定日を論じる記事としては網羅性にわずかな欠落。 ／ 修正案：月額限度額の表または末尾に、同改定で年間上限額が新設された旨を一文追加すると完全。公開ブロッカーではない。
- [minor] scripts/seed-labor-columns.ts：.tmp/plan.json のタイトルと slug（rosai-merit-sei-hokenryoritsu-fufuku-2023-roumu）が最高裁を『2023年』としているが、本文は正しく最高裁を2024年(令和6年7月4日 あんしん財団事件)、2023年を厚労省通達(基発0131第2号)と区別している。本文は一次確認と一致し正確。plan/slug 側の年表記のみのずれ。 ／ 修正案：本文は正確なため修正不要。slug の2023は通達年の参照として許容範囲。ファイルは変更しない方針どおり無修正で可。

実行証跡：https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/50654203511
