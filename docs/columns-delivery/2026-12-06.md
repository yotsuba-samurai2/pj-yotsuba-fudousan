# コラム生成・レビュー・公開判定（2026-12-06）

- 生成・機械検証：成功 6本
- レビュー処理：success ／ 判定：true
- レビュー指摘：blocker 0／major 0／minor 5
- 今回の候補指紋に対応する公開証跡登録：2本
- 自動公開の品質候補：2本
- 品質保留：4本 ／ 公開日待ち：0本
- 未確認の一次資料：4件
- 本番公開：この処理では実行していません。公開済み件数は未照会です。

2本は品質確認済み候補です。手動保留・既存DB・公開日・有効期限を公開実行時に再判定します。公開完了は実行結果で確認してください。
未確認記事の品質保留はforceでも解除しません。

## 記事別の判定

- 系統用蓄電池（蓄電所）を遊休地に置けるか——用途地域・消防法・電気事業法の立地チェック：held（realestate:keito-yo-chikudenchi-storage-bukken-youto-shobo）
  - 公開レビュー記録が未登録です
  - 記事別の一次根拠・重複・法的事項・翻訳整合が未完了
  - 未確認一次資料：https://www.enecho.meti.go.jp/category/electricity_and_gas/electricity_measures/004/ — 発電事業＝接続最大電力の合計1万kW超／系統用蓄電池を令和5年4月に発電事業へ位置づけ。WebFetchがHTTP403で直接読取不可。資源エネルギー庁『発電事業に係る届出記載要領』の引用（検索）と電気事業法の定義で裏付けたが一次ページの直接確認は未了。
- 相続人に未成年がいる不動産を売るには——特別代理人の選任から売却までの流れ：quality-eligible（realestate:souzoku-miseinensha-tokubetsu-dairinin-fudosan-baikyaku）
- 指定給水装置工事事業者の指定申請：要件・給水装置工事主任技術者・5年更新の流れ：held（legal:shitei-kyusui-souchi-koji-jigyosha-shitei-shinsei-youken）
  - 公開レビュー記録が未登録です
  - 確認済みの公的な一次根拠が不足しています
  - 未確認一次資料：https://www.env.go.jp/press/press_04026.html — 記事は本URLを水道行政移管（令和6年4月1日・令和5年法律第36号）の出典として挙げるが、当該ページは給水装置工事主任技術者試験に関する内容（2024-11-29付）で移管を裏付けない。移管の事実自体はMLIT・環境省・厚労省の複数公的資料で別途真と確認。
- 特別受益証明書（相続分がない旨の証明書）で相続登記はできるのか：使える場面と危ない場面：quality-eligible（legal:souzoku-tokubetsu-jueki-shomeisho-toki-kahi）
- 残業代の単価に入れる手当・入れない手当——割増賃金の基礎から除外できるのは何か：held（labor:warimashi-chingin-kiso-jogai-teate-hantei-roumu）
  - 公開レビュー記録が未登録です
  - 確認済みの公的な一次根拠が不足しています
  - 未確認一次資料：https://jsite.mhlw.go.jp/kanagawa-roudoukyoku/content/contents/001922129.pdf — 除外可否は名称でなく実質で判断（発基17号）。住宅手当は住宅費用に応じて算定されるもののみ除外、一律定額は算入。家族手当は扶養人数に応じる場合のみ除外。PDFがバイナリで直接読取不可のため、複数の労働局資料の検索内容で裏付け。
- 給与から社宅費や親睦会費を天引きするには——賃金控除の労使協定（24条）の作り方：held（labor:chingin-kojo-roushi-kyotei-shataku-zaikei-roumu）
  - 公開レビュー記録が未登録です
  - 確認済みの公的な一次根拠が不足しています
  - 未確認一次資料：https://www.mhlw.go.jp/bunya/roudoukijun/faq_kijyunhou_24.html — 賃金控除協定で控除できるのは購買代金・社宅寮等福利厚生施設の費用・組合費等『事理明白なもの』に限る、協定に控除項目と控除を行う賃金支払日を定める（昭和27年9月20日基発675号）、労働基準監督署への届出不要。通達原文のWebFetch直接読取は未了で、厚労省・労働局資料の検索内容で裏付け。

## レビューの指摘

- [minor] scripts/legal-columns/208-shitei-kyusui-souchi-koji-jigyosha-shitei-shinsei-youken.md (+en/zh/zh-tw)：水道行政移管（令和6年4月1日・令和5年法律第36号で国交省・環境省へ）の出典として挙げた https://www.env.go.jp/press/press_04026.html は、実際には給水装置工事主任技術者試験に関するページ（2024-11-29付）で、移管の事実を裏付けていない。移管の事実自体はMLIT・環境省・厚労省の複数資料で独立に真と確認済み。 ／ 修正案：該当出典URLを、水道整備・管理行政の国交省/環境省移管（令和6年4月1日施行）を直接記載した公的資料（例：国交省・環境省の移管に関する公表資料）に差し替える。※本審査ではファイルは変更しない（助言）。
- [minor] scripts/realestate-columns/235-keito-yo-chikudenchi-storage-bukken-youto-shobo.md (+en/zh/zh-tw)：「消防庁告示第7号（令和5年5月31日）」とあるが、日付の一致する通知は消防予第306号（令和5年5月31日）であり、告示番号『第7号』を一次資料で独立に確認できなかった。実体的事実（4,800アンペアアワー・セル→kWh区分への見直し、令和6年1月1日施行、20kWh超届出）は仙台市・東京消防庁ページで直接確認済み。 ／ 修正案：告示番号の正確性を総務省消防庁の告示一覧で確認し、必要なら『消防予第306号』等の正確な番号に修正。※ファイルは変更しない（助言）。
- [minor] scripts/realestate-columns/zh-tw/235-...md, scripts/labor-columns/zh-tw/245-...md：繁体中文訳に日本語の語「扱」が未翻訳で残存（235 zh-tw『扱別』『扱法』、245 zh-tw『之扱』）。法的主張の相違ではなく翻訳の磨き残し。 ／ 修正案：『扱別』→『處理不同』、『扱法』→『處理方式』、『之扱』→『之處理』等に修正。※ファイルは変更しない（助言）。
- [minor] scripts/realestate-columns/zh/236-souzoku-miseinensha-tokubetsu-dairinin-fudosan-baikyaku.md：簡体字訳の表組みで『户籍谨本』という誤字（正しくは『户籍誊本／謄本』＝戸籍謄本）。意味は通るが誤字。 ／ 修正案：『户籍谨本』→『户籍誊本』に修正。※ファイルは変更しない（助言）。
- [minor] scripts/legal-columns/en/208-shitei-kyusui-souchi-koji-jigyosha-shitei-shinsei-youken.md：指定試験機関『公益財団法人給水工事技術振興財団』の英訳を "the Japan Water Works Association's Water Supply Engineering Research Foundation" とし、日本水道協会(JWWA)の付属機関であるかのように誤って帰属させている。実際は独立した公益財団法人。 ／ 修正案：JWWAへの帰属を外し、"Japan Water Works Technology Foundation" 等の正確な名称に。※ファイルは変更しない（助言）。

実行証跡：https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/47563831693
