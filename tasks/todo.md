## 2026-12-18 相談窓口のスマートフォン表示

- [x] 既存の公開版で、相談先の説明に追従ボタンが重なる現象を確認
- [x] 案内の表示中だけ、折りたたんだAI相談を連絡バーの端に収める
- [x] 案内を離れた時の復帰、チャットの開閉、各窓口の表示、言語別リンクを検証

### レビュー・検証結果

- 320px・390px・834pxで連絡先とAI相談ボタンの実寸を確認。閉じたボタンは案内表示中は48px四方、案内外では元の表示。チャットの開閉、事業ごとの表示条件を維持した。
- 型検査、lint、関連テスト254件、社労士非公開時58件、コラムdry-runが成功。別セッションの差分レビューで重大な指摘なし。

## 2026-12-18 相談内容から選べる窓口

- [x] 同一ドメインの3事業のトップ・代表者情報・フォーム既存カテゴリと開業フラグを確認
- [x] 代表紹介から相続・会社設立と出店・障害福祉・外国人雇用の業務詳細と各窓口へつなぐ。4言語と独立受任の注記を維持
- [x] 固定の流入元と用件だけでクリック・入力開始・受付確認を区別。個人情報や下書きの事業間転送は行わない
- [x] 出力HTML・遷移先・入力保持・計測・型検査・スマホ表示を検証
- [x] 別名ドメインの経路・業務詳細経由・重複パラメータと下書きの分離を修正。全体3,778件成功・10件スキップ、非公開設定の関連57件成功、型検査と変更箇所のlintエラーなし。実受付の送信は行わない

## 2026-11-22 賃貸取込バッチの安全な継続

- [x] 現行mainと物件管理の既存キュー・賃貸取込・保存後の公開更新エラーを照合
- [x] 分離ブランチで、事前通過行・同一住戸・操作の再検証、写真照合、送信前のタブ記録、読戻しと限定した結果出力を実装
- [x] 全237ファイル・3,551試験、全体TypeScript、変更ファイルESLint、管理画面のNext.js本番モードcompile成功。独立再レビューでブロッキング指摘なし。実ブラウザ受入・本番反映は未実施。外部媒体writerと定期処理新設は対象外

## 2026-11-08 報酬による掲載制限の廃止

- [x] 最新mainの専用worktreeで、掲載・広告・内容照合の境界を確認
- [x] 報酬額・確定根拠だけを現行公開条件から外し、過去方針の履歴再現を維持
- [x] 新規29＋旧方針26テスト、全体222ファイル/3,358テスト（maxWorkers=2）、型検査、変更ファイルlint通過
- [x] 独立コードレビューでブロッキング指摘なし
- [ ] 全体lintは未変更のfooter-partner-banners.test.tsで既存2エラー。buildはコンパイル/型検査成功、既存ローカルDB認証不備でコラム事前生成失敗
- [x] GitHub送信先と本番反映の明示承認後に専用ブランチをcommit/push
- [ ] 通常PRとVercelの本番ビルド・反映確認

## 2026-10-25 夜間 unit13：容量予約の排他保存

- [x] unit8のprivate file処理を型付き共通層に抽出。plan公開API/errorは維持
- [x] capacity journalのcreate/read/applyを接続、追記前保留と記録済み保留を区別
- [x] 予約/着手/反映/解放の保存後応答喪失・再送同期・競合・残留lockを11試験
- [x] 既存plan17＋新規11＝28試験、独立28試験・全体型検査成功
- [ ] 実媒体/DB/別host/電源断と証拠真正性は未検証

## 2026-10-25 夜間 unit12：掲載枠・予約・再照合（T14）

- [x] media/account/market/category/pool単位、設定枠・消費単位、unknown/共有枠の保留
- [x] CAS/二重要求、未着手期限・取消、着手後結果不明の保持、snapshotごとの包含照合
- [x] 古い取消証跡と掲載ID再束縛の独立指摘を解消。合成47＋独立47試験
- [ ] 永続化/外部の実枠・契約・証拠の真正性、writer fenceは後続

## 2026-10-25 夜間 unit11：媒体別の広告・素材許諾（T06）

- [x] 媒体/募集回/市場/顧客scope、広告/payload/各素材の許諾系列を分離
- [x] 最新版先行の選択、失効/撤回/未確認の旧版fallback禁止、素材hash/kindと計画期間の照合
- [x] 35合成試験。根拠/素材集合の真正性は未達、全結果held/executable:falseを維持
- [x] 独立35試験・全体型検査、最終回帰173ファイル/2,384試験・対象lint成功
- [ ] 正式payload compiler、全素材の列挙、実根拠/画素確認、直前再検査は後続

## 2026-10-25 夜間 unit10：保管済み計画とsourceの読取り照合

- [x] 注入readerを用いたregistry→独立source→registry再読取り→preflight
- [x] source取得前のscope/binding検査、キャッシュ時刻・途中変更・例外の固定理由
- [x] 全項目hashから計画/監査/照合をつなぐ合成24試験、8gateは引き続き未実装で保留
- [ ] 実DB reader・writer CAS/transaction・許諾/適格性の実装は後続

## 2026-10-25 夜間 unit9：下書き削除の競合対策（F-016）

- [x] 現行のdraft読取り→idだけの削除による競合を確認
- [x] id/draft/読取り時updatedAtを単一DB操作の条件へ。不一致は409
- [x] 既存body無しDELETEを維持し、新規13＋既存25試験、独立13試験合格
- [ ] 実DB並行transaction・同一ミリ秒編集・画面側の版提示は未検証/後続

## 2026-10-25 夜間 unit8：ローカル計画台帳の排他保存

- [x] state/監査を単一private fileへ保存、協調lock・atomic rename・file/directory同期
- [x] 8MB実読取り制限、NOFOLLOW/NONBLOCK、既存/部分file保持
- [x] 同時writer・FIFO・部分保存・応答喪失・同期失敗継続・残留lockの合成17試験
- [x] 独立指摘の再送時fsync欠落を修正し、障害継続中は結果不明を維持
- [ ] 後続：独立権限/外部の信頼基点、DB永続化・writer fencing（未接続）

## 2026-10-25 夜間 unit7：現行計画の参照と監査

- [x] 媒体targetごとの登録・置換・撤回、明示referenceとCAS照合
- [x] job版と監査版の分離、旧版再送/撤回・ID再利用・時刻/期限の合成30試験
- [x] 全イベントreplay、固定schema、常にexecutable:false
- [x] 独立レビューで見つかった未来時刻・受信時の期限切れを修正し、独立30試験合格
- [ ] 後続：ローカルの排他・atomic保管adapter、別権限の永続保管

## 2026-10-25 夜間 unit6：source全体のハッシュ境界

- [x] 22項目を必須にしたJSON文字列入力、全項目hash、metadataだけの返却
- [x] 独立レビューのProxy/native object項目落ちをJSON-only契約で解消
- [x] 重複key・数値丸め・深さ/件数/容量制限・生値非返却の合成49試験
- [ ] 後続：DB source adapterの正規化・真正性・取得許可、計画への接続

## 2026-10-25 夜間 unit5：ローカル計画・検査証跡

- [x] create/checkのみのCLI、通常ファイル/サイズ制限、固定errorと入力hash
- [x] 新規0700/0600出力、既存directory上書き拒否、private preview表示
- [x] CLI実走7試験と部分書込み障害4試験、専用型検査・対象lint
- [x] 独立レビュー（7試験・専用型検査）で重大問題なし、追加の障害注入を反映
- [ ] 後続：独立したplan store、追記専用監査台帳、信頼できるsource adapter

## 2026-10-24 夜間 unit4：版を固定した変更計画（ローカルのみ）

- [x] unit3までの29ファイルを段階別に退避、独立設計レビュー
- [x] 変更計画にscope・ルール版/hash・物件版/hash・媒体掲載版・期限を固定
- [x] 独立した最新snapshotと保管側の計画hashによる事前照合（読取り自体はadapterの契約）
- [x] 改ざん・古いjob・手動変更・期限・顧客scope混入・観測追記を合成42試験
- [x] 新差分の独立レビュー・42試験、型検査・対象lint、契約文書を保存
- [ ] 後続：適格性評価/許諾/画像確認/容量/実行権限/計画監査の永続化

本番権限取消しは別承認待ち。夜間は実DB・媒体・外部公開なし。自動再開登録はこの委任スレッドの制約で失敗しており、登録済みではない。

## 2026-10-24 unit3：監査・設定ルール・DB契約（実DB未接続）

- [x] scope/版/有効期間/承認根拠のルール選択基盤。未確定は保留、常にexecutable:false
- [x] 全イベントの追記履歴・再生整合性・requestId再送・根拠ID再利用防止
- [x] 状態と監査のatomic file保存、結果不明を明示
- [x] 注入型SQL adapter、別table案、CAS/rollback/再送モックとメモリ内PostgreSQL試験
- [x] Astra独立コンテキストで全差分レビュー、時刻/根拠再利用/genesis/DDL transactionの指摘を解消
- [x] 全2,161試験・型検査・lint合格（実DB・媒体操作なし）
- [ ] 現行業務ルールの人による確定、B01とルール選択/計画監査の接続
- [ ] 実DB driver接続・既存データ移行・別権限の監査保管・writer fencing/outbox
- [ ] 限定読取り承認案の承認後にのみ最大5件の実DB検証

現在の契約: `docs/property-sync/audit-rules-adapter.md`。以下unit2のチェック欄は当時の履歴。

## 2026-10-24 継続：復旧・観測分離・旧CLI

- [x] 前回8ファイルを固定し、元13ファイルと分離
- [x] 公開107件のキー/型集計、空の任意項目の互換修正、保存前検査順の追加試験
- [x] B01パッチと独立レビューを当時のhash一致で復旧（歴史的ルールは隔離）
- [x] 媒体掲載希望と端末別観測の独立ローカルstore・CAS・競合試験
- [x] 旧CLI未定義呼出しを専用型検査で再現し修正、保存後の報告をモック試験
- [x] 通知schema不在/履歴を読取り確認、修復SQL案とメモリ内PostgreSQL権限試験
- [ ] 今回差分の別セッション独立レビュー、画像画素・実本文・実画面確認
- [ ] B01のscope/版/有効期間/承認根拠による現行ルール選択
- [ ] DB状態adapter・transactional outbox・追記監査・writer fencing

詳細: `docs/property-sync/resumption-20261024.md`。適用・公開・外部通知・夜間運転は未実施。

## 2026-10-24 物件入替：公開境界の最小修正

- [x] 最新main・関連PR・既存変更を照合し、元checkoutの変更を退避
- [x] 公開allowlistのネスト混入と参照共有を回帰試験で再現
- [x] 種別別の概要・交通・画像情報・翻訳を許可項目で新規組立て
- [x] 管理APIの全公開テキストとPATCH合成後の検査を追加
- [x] 全2,106テスト・全体型検査・変更箇所lintを実行
- [x] ローカルcompileモードのビルド確認（DB未接続・全ページ生成は未実施）
- [x] 差分・未検証・次の承認事項を報告へ整理（PR・merge・deployは今回実施しない）

設計・制約: `docs/property-sync/public-isolation.md`。画像ピクセルの帯・文字、媒体の実公開画面、実DBは未検証。元checkoutの未コミット作業は取り込まず保持。

## 2026-10-23 ミツモア案件（練馬区・訪問介護）を機に料金表へ2行追加

- [x] /legal/ryokin：「指定申請（介護保険・訪問介護）スタンダード〔単独・顧問不要〕」385,000円を障害福祉の節に追加。節名を「障害福祉・介護保険サービス」に（4言語）
- [x] /labor/ryokin：付帯料金に「顧問契約（相談中心）」節を新設し、「相談中心の顧問契約（給与計算・手続なし）」月額33,000円（人数に応じて加減あり）を追加（4言語・id=advisory-only・価格に幅があるため JSON-LD の value は付けない）
- [x] 訳：`ryokin-i18n.ts` の NAMES に新行、`ancillary-fees.ts` の en／zh-tw／zh
- [ ] マージ・本番反映は浦松の指示を受けてから

### レビュー
- 385,000円は障害福祉の通所系スタンダードと同額に揃えた（198,000円の訪問系準用は時給換算で相談料11,000円を下回るため不採用）
- 33,000円は Notion 報酬表の現行管理行（税抜30,000円／税込目安33,000円）と一致
- 介護保険向けの業務ページは作っていない。行の「→ 業務内容」は従来どおり `/legal/services/shogai-fukushi`

## 2026-10-22 サイト安全性調査（PHP脆弱性 php2shell を契機に）と対処

- [x] 4サイト（luck428.com・/legal・/labor・www.samurai.co.jp）の配信元を実測。すべて Vercel＋Next.js で PHP 不使用＝php2shell の直接の対象外。PHP に触れるのは Xserver（3ドメインの DNS・luck428gyosei.com の空の docroot）だけ
- [x] 管理APIの認証に穴：Supabase Auth が新規登録を受け付け、verifyAdminRequest がログイン済みしか見ていなかった → 別セッションの #492（ADMIN_OPERATOR_EMAILS・未設定なら 503）が先に main に入ったため、#491 はそちらを採用（自前の ADMIN_EMAILS 案は取り下げ）
- [x] Next.js 16.3.5 → 16.3.8（next/og ImageResponse の RCE 修正を含む。本リポジトリは next/og 未使用）・sharp 0.35.4 → 0.35.5（librsvg）
- [x] /api/linka・/api/linka/draft に IP ごとのレート制限（認証なしで Anthropic API を呼ぶため）
- [ ] 浦松操作：Supabase「Allow new users to sign up」をオフ・Users に見知らぬアカウントがないか確認
- [ ] 浦松操作：Xserver のパスワード変更・2段階認証・旧PHP/WordPress ファイルの有無確認・PHP 8.3.36 以上
- [ ] 浦松操作：3ドメインに DMARC（p=quarantine）・Google Workspace の DKIM。luck428gyosei.com を Vercel に接続するか Xserver 側で止めるか決める
- [ ] Vercel の環境変数 ADMIN_OPERATOR_EMAILS に浦松のメールを設定（#492 以降、未設定だと管理APIが 503）

## 2026-10-07 社労士の小規模人数料金改定（Draft PRまで）

- [x] 最新main・指示書・適用規程と既存変更を確認し、checkoutを分離
- [x] 給与計算対象1名16,500円／2名22,000円／3名33,000円（税込月額）へ改定
- [x] 4名以上を維持し、1〜10名を1名刻みで表示。FAQ・JSON-LD・5コラム×4言語とseedを整合
- [x] 未確定の契約条件とNotion更新案を、公開リポジトリ外の非公開資料へ整理
- [x] テスト・型・lint・本番buildと4言語表示を検証
- [x] Draft PR用の変更と検証結果を準備（マージ・本番公開・DB投入は別途承認後）

検証：135ファイル・1,868テスト、型検査、lint error 0（既存warning 23）、Turbopack本番build成功。使い捨てローカルDBで40 HTTPページ（サービス16・コラム20・公開off 404×4）と4言語×30人のOffer価格を確認。別セッションレビューで初期費用の既存不整合1件を確認。対象5本×4言語の本文・excerpt・FAQを標準55,000円／運用設計・移行あり88,000円〜に整合し、料金改稿時点と英語excerptも修正。再レビューで3指摘の解消と新たな修正必要事項なしを確認。修正後の全1,868テストと最終文面20件の再テスト、型、lint（error 0）も成功。

レビュー：freee人事労務スタンダード・LINE打刻込み、初期導入55,000円／運用設計・移行あり88,000円〜、別料金業務と別契約を維持。生成seed143本の変更は03・04・16・37・38の5本のみ。古いdry-runプレビュー（57本）は本件と無関係な86本追加等を生むためコミット対象にしない。実装は現行mainを基準とし、別作業のPR #465を取り込まない。

## 2026-10-06 銀行関連サービス・料金の公開（ユーザー承認）

- [x] AI共有メモリ・最新main・確定料金を確認
- [x] 会社設立サービス・報酬額表の4言語へ公開用料金と条件を反映
- [x] 公開表示と不動産側の未承認レビュー境界を検証
- [x] 型・lint・テスト・本番buildを検証
- [ ] PRを作成してsquash mergeし、本番8ページを確認

料金公開の承認であり、個別の金融規制適用を確認済みと表示する承認ではない。コラムCMSと不動産側レビューは変更しない。

検証：型検査成功、変更ファイルlint error 0（料金ページの既存img警告1件）、134ファイル・1,866テスト成功、Turbopack本番build成功。開発・本番モードの8ページでHTTP 200、確定料金・ATM・未公開通知なし・canonical・記事導線を確認。不動産側2ページは未承認節なし。

# SEO・LLMO・AIO監査(2026-08-24)対応 — fix/seo-audit-2026-08-24

## 2026-09-24 フレンシア文京関口1105号室の掲載停止

- [x] ファミリー向けでないことを確認記録へ反映し、公開一覧から除外
- [x] 今後の掲載条件にファミリー向け適合と根拠を追加
- [x] 学校名のリンク先を面積条件のある賃貸一覧ではなく学区紹介へ変更
- [x] 回帰テスト、型検査、lint（全119ファイル・1,696件、型検査、lint error 0）
- [ ] PR作成、マージ、本番非表示確認

## 2026-09-24 小石川3丁目売地を柳町小学校区へ掲載

- [x] 公開物件と手元の販売図面を照合（65.30㎡・1億5,800万円・Koishikawa 331 Project）
- [x] 文京区の通学区域表で小石川3丁目31番が柳町小学校区と確認
- [x] 番地を非公開のまま、物件カード・詳細・柳町小学区の売買一覧へ反映
- [x] 回帰テスト（柳町小学区への所属、詳細ページ導線、他学区へ混入しないこと）
- [ ] 本番表示確認

## 2026-09-24 賃貸学区ハブの学校別「売買0件」を削除

- [x] `/gakku/rentals` の20校タイル下から学校別の売買件数リンクを削除
- [x] 売買学区一覧への全体導線は維持
- [x] 4言語の回帰テスト、型検査、lint
- [ ] 本番表示確認

## 2026-09-24 広告可を個別確認したペット物件の最小掲載

- [x] REINSの個別確認結果から、広告可・募集中・同一号室確認済みだけを抽出
- [x] 住所を文京区の通学区域データと照合し、学区未確定は除外
- [x] 公開画面には「学区」「物件」だけを表示し、媒体名・物件番号・住所・賃料・判定根拠は渡さない
- [x] 対象テスト、型検査、lint（全117ファイル・1,676件、型検査、lint error 0）
- [ ] PR作成、マージ、本番表示確認

監査指示書: ~/Downloads/luck428-seo-llmo-aio-audit-2026-08-24.md

## P0 技術修正

- [x] P0-1a proxy.ts: set-cookieを「既存Cookieの値がURLとズレたときだけ」に限定(初回Cookie付与はLanguageContextのクライアントeffectへ移設＝クローラーにset-cookieが一切出ない)
- [x] P0-1b proxy.ts: 公開GETページに `s-maxage=3600, stale-while-revalidate=86400` を付与(ローカルnext startでmiddlewareヘッダーがNextのno-storeを上書きすることを実測確認)
- [x] P0-1c vercel.json: 関数リージョンをhnd1(東京)に固定(現状iad1・DBはap-northeast-1で毎クエリ太平洋往復)
- [x] P0-2 layout.tsx: 3フォントすべて `preload: false`(204件→0件・実測0)
- [x] P0-3a BlogPostingJsonLd: Blog @id/url を canonicalUrl で生成(/legal/legal/column解消・実測0件)
- [x] P0-3b BlogPostingJsonLd: image を実在画像URL(文字列)に(legalコラム実測=legal-og.png・200/image/png)
- [x] P0-3c GovernmentService 削除(LegalServicePage + shogai-fukushi/visa/company/gaikokujin-shain/ikuseishuro-gaibu-kansa・実測0件)

## P1 構造整理

- [x] P1-1 WebSite name を「四葉グループ」単一ノードに(realestate layoutのみ出力・legal/laborから削除・ColumnCollectionのisPartOfも統一)
- [x] P1-2 sitemap.ts: 固定ページのlastmod省略・コラムはdateModified/dateのみ(フォールバックnow廃止)
- [x] P1-4 legal用OG画像(1200×630)生成 → BUSINESS_SEO.legal.ogImage設定・twitter card=summary_large_image(og:imageは正規ホスト絶対URLで出力)

## 判断メモ

- robots.txt の `/_next/static/media/` ブロックは**維持**(2026-07-30浦松承認・GSC woff2問題対策。preload削減後に再評価)
- ISR/SSG全面化は今回見送り(全ページがheaders()依存＝ロケール設計の大改修が必要)。CDNキャッシュ(s-maxage)で受け入れ基準を満たす

## 検証

- [x] npm test(231件) / tsc --noEmit / npx next build 通過(prisma dev使い捨てDB＋pgbouncer=true＋seed-local-sample)
- [x] next start + curl: cache-control / set-cookie / preload件数 / schema出力 / canonical・hreflang・lang属性・410 をすべて実測確認

## レビュー

- 全ロケールの公開GETページ: `cache-control: public, s-maxage=3600, stale-while-revalidate=86400`・set-cookieなし。
  set-cookieが出るのは「既存Cookieの値とURLロケールがズレた同期時」のみ(このときはno-store維持=正しい)
- /admin・/api・/thanks等の動的ルートはno-storeのまま
- sitemap: lastmodはコラム(dateModified/date保持分)のみ。固定ページから消え、連続取得で不変
- 残タスク(監査書のうち今回未実施): §4コンテンツ・内部リンク改善(inheritance/souzoku強化・CTA整理)、§6ローカルSEO(GBP・外部NAP統一=サイト外作業)、§7翻訳品質、robots.txtのmedia解除判断(preload削減後のGSC推移を見て再評価)
- デプロイ後確認: x-vercel-cache=HIT/STALE、x-vercel-id がhnd1実行になること、GSC URL検査、Rich Results Test


## 2026-09-07 コラム一覧Egress削減
- [x] 接続ref・適用規程・AI共有メモリを確認
- [x] SQL投影・20件ページ分割・翻訳フォールバックを実装
- [x] SQL・データ量・4言語一覧/詳細/移動を検証
- [x] lint/typecheck/test/build、レビュー用差分を出力

### レビュー記録
- 接続確認: luck428-corporate / lxsnklqwysakhnmvdivh。基点 origin/main 3f7c969。
- 20件/ページ。本文・全翻訳JSONをSQLから除外。補助インデックスは100件/SQLで全候補を維持。
- 369テスト・型チェック・本番build成功。lint error 0（既存warning 38）。
- 本番読取SQLで先頭一覧のJSON換算値2.95〜5.31MB→13.1〜22.0KB。課金Egressの実測ではない。
- ローカルPostgresで3事業×4言語、ページ境界・公開条件・翻訳欠損・詳細・SEOを検証。
- 実機ブラウザのページ移動・言語切替確認。SR_LAUNCHED=falseの8ルート404確認。
- 本番接続のローカル資格情報は認証拒否。本番SQLは認証済みSupabaseコネクタ、ビルド/表示はローカルfixture DBで検証。
- commit/push/deploy未実施。別セッションレビュー用のpatch・SQL・検証報告を本タスクoutputsに保存。


## 2026-09-08 緊急対応 第1回（404・言語切替）

- [x] 最新mainと現行ルーティング・公開言語の判定を確認
- [x] ドットを含む記事URLのルーティングを修正
- [x] 公開済み記事の言語だけを初期HTMLに出力
- [x] 管理画面の再検証に言語一覧のキャッシュ失効を連動
- [x] 回帰テスト・型検査・変更箇所の静的検査
- [x] ローカル本番ビルド、社労士公開フラグ両状態の確認
- [x] 57参照元ページの再検査、4言語のブラウザ操作確認
- [x] 差分・検証結果をレビュー用にまとめる

公開サイトの診断で検出したリンク先140件が対象。内訳を再確認し、言語切替のリンク先139件（49参照元ページ）、同じリンク先に向かう社労士記事本文内の3参照、ドットを含む日本語記事1件に分けた。本文リンク3件は表示時に公開言語へ解決し、移動先言語を明示する。記事の公開データや翻訳本文は変更しない。速度改善・robots.txt・GSC整理は計画書の次段階で扱う。

### 第1回の検証結果

- vitest: 26ファイル・418テスト成功。型検査成功。変更ファイルのESLint: エラー0、既存のimg警告1。
- ローカル本番ビルド: 1,411ページ生成成功。公開ページはSSG/ISRを維持。
- 57参照元を含む66パスの検査成功。対象の日本語記事は200・自己参照canonical・H1が1件・キャッシュHIT。
- 390px表示で日本語→英語→繁体字→簡体字の切替とcanonical更新を確認。未公開翻訳リンク0、横はみ出し0、ブラウザ実行エラー0。
- 社労士フラグfalseの開発環境で対象記事404、サイトマップにlaborのURLなし。
- 本番DB接続は手元の設定では成功しなかった。検証には公開HTMLの言語情報260記事と既存原稿を使ったローカルDBを使用（220記事は原稿あり、40記事は検査用本文）。本番DBへの書込みは行っていない。本番反映後の実測は別途必要。


### 独立レビュー後の追加検証（2026-09-09）

- [x] コラム詳細だけを静的ファイル判定の例外とし、他の拡張子・ドット付きディレクトリの従来配信を維持
- [x] POST/upsert/PATCH/DELETEのサーバー側で公開言語・旧新URL・事業配下・サイトマップのキャッシュを失効
- [x] 新規・編集画面の重複する再検証リクエストを削除。公開更新に失敗した場合は保存済みの旨を表示
- [x] 回帰テスト448項目成功
- [x] 実HTTPによる公開変更・削除・slug/事業移動・サイトマップ整合性の確認
- [ ] 最終差分の別セッションレビュー、プレビューで再検証

既知制限: 公開状態の変更前から開いている第三者ブラウザのlayoutは、通常のSPA遷移では古い言語一覧を保持し得る。新規アクセス・ハードリロード・次回サーバー取得を今回の対象とし、リアルタイム更新は別途扱う。DB更新とNextキャッシュは分散トランザクションではないため、キャッシュ失効の失敗はAPIの503とmutationSucceeded=trueで明示し、成功表示にしない。

- ローカル実HTTP検証: 28確認成功。DBはローカル専用、認証はループバックfixture、IndexNowは非本番として送信抑止。検証記事は最後に削除済み。
- 別セッション再レビュー: 公開阻害の指摘なし。after通知の登録失敗も保存結果に影響しない防御と3テストを追加。

## 2026-09-09 PR #326/#327 統合検証
- [x] #326成功・#327キャンセルを確認
- [x] 既存の検証済み統合候補を#327へ反映
- [ ] テスト・型検査・Preview build・公開URL確認
- [ ] 重複PR整理（本番マージは別途）

## 2026-09-09 V10 implementation — PR1 through PR4

- [x] Centralize HR plan fees, setup costs and responsibility boundaries in four locales.
- [x] Rebuild labor home, pricing, FAQ and workflow pages; keep unrelated existing fees.
- [x] Rebuild legal home and qualification-gated foreign-employer/GH links.
- [x] Align foreign-employment and visa LPs; correct language-support claims in the existing Japanese employer guide.
- [x] Translate care/GH and treatment-improvement LPs; separate wage work from administrative submissions.
- [x] Align the FAQ and two translated GH routes with sitemap hreflang entries.
- [x] Integrated unit/regression tests: 587 passed; typecheck passed; full lint: 0 errors, 36 warnings.
- [x] Public HTTP checks: 40 URLs (10 pages × 4 locales), all 200 with one H1 and matching canonical/hreflang.
- [x] Private HTTP checks: 28 labor URLs return 404/noindex; 12 legal URLs return 200 with no labor links.
- [x] Final build compilation and TypeScript passed; DB authentication blocked page-data collection (exit 1, not build success).
- [x] Mobile and desktop checks of plan fees, responsibility boundaries, controlled table scrolling and reciprocal links.
- [x] Resolved in PR5: production-mode build passed with a disposable local DB; current production translations still require release-time verification.
- [x] PR5 proceeded after direct user approval; external-model review is not claimed. Final five-article implementation and checks are recorded below.
- [ ] Confirm V10 PART L and perform the separate-session primary review before release.

No commit, push, PR, merge, deployment or DB writes were performed. Worktrees are based on e7e952316403f954c6eb82f39dac43e01718ce13. Existing unrelated working files are preserved. Detailed final verification and resume instructions are in the calling task outputs; raw logs and environment settings are not part of the distribution.

## 2026-09-09 V10 PR5 — columns and local verification

- [x] User directly approved the three presented Japanese revisions (04, 16, 37). No external-model review result is claimed.
- [x] Final consistency scan found two further old-price references (03, 38); align only the affected office-service passages with the already approved V10 terms.
- [x] Preserve article identity, original publication dates and topics; do not change unrelated articles.
- [x] Use the repository's disposable local DB workflow to validate page generation without accessing production data.
- [x] Final: 5 articles × 4 locales; 607 tests passed; typecheck/build passed; lint 0 errors; 120 public/private URL checks passed.
- [x] Generated seed changes only 5 of 90 articles; 85 remain unchanged. CJK emphasis rendering corrected and tested.
- [ ] Separate-session primary review, PART L confirmation and production-data comparison before publication.

Only a task-owned loopback database receives fixture writes. No production DB writes, commits, PRs or deployments. Final evidence is saved in the calling task outputs.


## 問い合わせCTA v2 統合検証（2026-09-12）

- [x] 最新 main 7c92bfb へ同期し、既存作業とパッチの一致を確認
- [x] 同梱 v2 の10ファイルを適用
- [x] 実依存で型検査・変更対象lint・全671テスト（40ファイル）を通過
- [x] 同梱テストのreact/no-children-propを修正し、ColumnBodyと既存言語リンク補正の結合確認を追加
- [ ] SR_LAUNCHED=false / true の本番ビルド完了（両方コンパイル・型検査成功、DB認証でページ生成停止）
- [x] 3事業×4言語×9サイズのCTA配置108ケース、動作・遷移等84項目、追加表示条件21項目を検証
- [x] SR_LAUNCHED=falseの社労士経路4言語が404・noindex・CTA非表示
- [x] 横幅比較108ケースでCTA・LINKA非表示時と同幅（ページ全体のはみ出し48ケースは翻訳復旧後に再確認）
- [ ] 実データでの不動産トップ・コラム詳細・共通翻訳の画面確認（有効なDATABASE_URL待ち）
- [x] 差分・検証結果・未検証事項を別セッションレビュー用に整理

### 統合検証のレビュー記録

- ソース10ファイルを未コミット状態で適用済み。実装8ファイルは同梱v2と一致、テスト2ファイルのみ追加修正。
- 不動産の配置・遷移確認はトップのDB認証エラーにより固定のアクセスページで代替。共通DB翻訳はフォールバック状態なので、本番文面の幅・全体レイアウトは未確定。
- 既存.env.localのDATABASE_URL/DIRECT_URLのパスワードがテンプレート値。Vercelのpreview/productionにはDATABASE_URLが登録済み（前回のenv runによる不存在判定を訂正）。取得値が伏せ字になるため、Vercelクラウド内の設定で全体ビルドを行う。秘密値・環境変数ファイルは変更していない。
- ブラウザの電話/LINE外部遷移、フォーム等POST、GA4外部送信は抑止してローカルイベントを検証。
- 公開前のiOS実機・GA4受信・独立した別セッションレビュー、commit/push/PR/merge・本番反映・DB投入は未実施。


### 本番反映（2026-09-12 利用者承認）

- [x] 利用者から全体ビルド・コミット・本番反映を承認済み
- [x] 最終ソース10ファイルが型検査・lint・671テスト通過時と同一であることを確認
- [ ] 作業ブランチのコミット・PRとVercelプレビュービルド
- [ ] 本番ブランチへ統合し、本番ビルドと公開URLを確認

ローカルで秘密値を読み出せないため、既存Vercel環境内でのフルビルドで検証する。

## 2026-09-13 社労士トップの依頼方法・料金比較
- [x] 最新mainから作業を分離し、公開ページ・現行料金・実装指示を照合
- [x] 4言語のトップ、標準料金モデル、単独依頼、共有フォルダの説明を実装
- [x] 料金・FAQ・業務案内と構造化データの整合を確認
- [x] 型・lint・テスト・build、4言語とスマートフォンの実表示を検証
- [x] 差分とローカルプレビューを提出（マージ・本番公開は別途）

検証：689テスト、変更箇所lint、型チェック、本番ビルド（387ページ）、4言語20ページのHTTP検証を通過。390px幅でも横溢れなし。非公開フラグは独立チェックで404ガード・4言語メタデータ非表示を確認（5件）。非公開設定のdev HTTP検証は既存Googleフォント取得失敗で未完了。ローカルプレビューのみ、マージ・公開・本番DB変更なし。

### 2026-09-13 追加修正
- [x] 標準導入55,000円に、一定期間の顧問契約で無料になる場合がある旨を4言語で追加。比較表・内訳・プラン料金・FAQを共通文言で統一。
- [x] キャッチコピー「小さな会社にも、人事部を」をロゴのピンクと同系統の濃色にし、文字を拡大。
- [x] 給与計算の包含範囲を「給与計算対象３名まで含む（1〜3名の人数帯）」に4言語で変更。
- [x] 初期費用を191,700円（136,700円）と併記し、括弧内の適用条件を近接表示。

追加修正後も対象35テスト・対象6ファイルのlint・型検査を含む本番形式ビルド・20ページのHTTP検証を通過。PCと390px幅で実表示を確認。

### マージ承認と最終検証（2026-09-13）

利用者が最終画面を確認し、コミット・PR作成・マージまで明示承認。最新origin/main（3373fa8）との差分に競合なし。最終版で689テスト、変更15ファイルのlint、本番形式ビルド（387ページ）、20ページHTTP確認、4言語の確定文言・料金・FAQの照合を通過。承認された差分をsquashマージする。


## 2026-09-13 トップ公開後レビューの追補
- [x] 相談例の給与計算文・外国人雇用カードを4言語で簡潔にし、冒頭の「まとめて」を「含めて」に変更
- [x] 冒頭CTA直下に初回60分無料を4言語で明記
- [x] 利用者の判断に従い、在留資格の基本相談無料と既存の受任条件を維持
- [x] lint・型・既存689テスト・387ページの本番形式ビルド・4言語20ページのHTTP確認・日本語390px幅の実表示を確認
- [x] 既存の公開承認に基づきPR #344を作成。統合・本番公開の最終状態はPRと公開検証記録を参照。


## 2026-09-13 スマホ冒頭の表示速度・文字色
- [x] PageSpeedの診断内訳を確認（スマホLCP4.3秒、Style/Layout1.8秒、淡色背景上の主色文字）
- [x] 社労士のスマホ表示で、装飾用フォントを主要画像の読み込み・初回描画後に読み込む
- [x] 冒頭画像の画質・表示幅指定と、社労士ヘッダーロゴの寸法指定を適正化
- [x] 社労士の依頼導線・比較表・手順の緑文字を濃色に変更
- [x] スケジューラ7テストを含む696テスト、型検査、変更箇所lint、本番形式ビルド387ページ、4言語20ページのHTTP検証を通過
- [x] 日本語・英語の390px幅と日本語PCの実表示を確認。緑文字のコントラスト比4.40→6.37、冒頭画像750pxのWebP容量23,850→19,726 bytes（17.3%削減）
- [ ] 本番へ反映し、同条件のPageSpeed測定で効果を確認

改善前の同一URL再測定は20:08が78点・LCP4.3秒、20:40が98点・LCP1.8秒。測定の変動が大きいため、初回との単純比較を今回の速度改善効果とは扱わない。既存の料金・相談条件・ピンクのキャッチコピーを維持。公開・公開後測定の結果はPRと検証記録を参照。

### 小型スマホ幅の補正
- [x] 320px幅でヘッダーロゴがメニューボタンを圧迫する問題を修正。狭い画面では縦横比を保ってロゴを縮小
- [x] 型・変更箇所lint・387ページビルド通過。4言語320pxでヘッダー右端289pxが表示領域305pxに収まり、日本語のメニュー開閉も確認。390px幅でも横溢れなし

## 2026-09-13 ゼヒトモ公式タグ
- [x] 認証済みの公式設定画面で発行タグと同一ページURLの登録条件を確認
- [x] 指定コラムと料金ページの日本語版2ページへの設置・公開を利用者が承認
- [x] 公式ID・リンク3本・表示文・targetを維持し、問い合わせ帯の下へ限定配置
- [x] 原稿・料金・他言語・共通フッター・本番DBは変更なし
- [x] 全696テスト、型チェック、全体lint（エラー0）、コラムdry-run検査を通過
- [x] 別セッションのコードレビューで具体的な不具合指摘なし（レビュー環境でのVitestは権限制限。本セッションでは全件通過）
- [x] 本番形式ビルド763ページ、対象2ページ・対象外9ページのHTTP検査、PC・390pxの目視と320pxの部品幅を確認
- [ ] PR・squashマージ・本番の2ページを確認
- [ ] 料金ページURLのゼヒトモ登録を確認（掲載対象としての受理は未確認）

## 2026-09-13 ヘッダー・フッターの翻訳キー露出
- [x] 利用者のスクリーンショットで、文字崩れの実体が翻訳キーの露出と確認
- [x] 翻訳DB取得失敗が空辞書になり、共通レイアウトの文字列へそのまま届く経路を特定
- [x] 社労士ナビ・フッター・共有連絡先の4言語の予備辞書をサーバーで補完。正常なDB文言・意図的な空文字・現在言語と日本語だけの配信を維持
- [x] 両言語のDB取得失敗を再現し、実ヘッダー・フッターの翻訳、電話リンク、欠損・不正型・開業前ゲートを検証する9テストを追加
- [x] 効果を確認できなかった追加フォント遅延を撤回。画像圧縮・文字色・小型スマホのロゴ補正は維持
- [x] 698テスト・型・lint・本番形式387ページビルド・4言語20ページの翻訳キー検査を通過。PCの4言語切替と320px日本語メニューを実表示で確認
- [ ] 既存の公開承認に基づきマージ・本番反映、公開ヘッダー・フッターを再確認

レビュー：DBの書き換えは行わない。予備データは本日取得した公開UIから、共通レイアウトで必要な項目だけを採用。本文・料金・相談条件は変更しない。速度は変更前3回の中央値96点/LCP2.3秒に対し変更後75点/LCP4.4秒で、追加フォント遅延の効果は確認できず。原因と断定せず、未確認の最適化を撤回する。

## 2026-09-14 社労士トップ刷新・問い合わせ受任フロー

- [x] 統合指示書、共有メモリ、最新main、既存差分・共通部品・正本を確認
- [x] 4言語の変更前PC/SP画面とローカル性能を記録
- [x] 代表実写真4候補を比較し、人物画素を保持して生成背景と合成
- [x] 新ヒーロー → 3依頼方法 → 4区分フローバナー → 既存料金比較
- [x] /labor/nagareを8段階・3例・資料区分・6FAQ・相談導線へ更新
- [x] 4言語の本文・metadata・リンク、既存gaEventを利用する計測
- [x] 型検査・lint・関連テスト・build
- [x] 5幅・4言語、操作・計測・アクセシビリティ・性能検証
- [x] 独立レビュー用資料と未追跡ファイルを含む差分パック

基準HEAD: 04c28cd2e33d4fa7a0b1b484066180b1b7600d84。開始時clean。
作業場所は専用worktree。料金正本・フォーム送信処理・proxy・他事業は変更しない。
当初はローカルレビューで停止。後続の明示指示により、検証後のPR・マージまで進める（末尾参照）。本番DB更新は行わない。

### 追加修正：代表写真の選び直し・ヒーロー右余白
- [x] プロフィール撮影の「1」「2」をFinderで開く
- [x] ヒーローを本文の右280px予約領域から独立させ、写真を画面右端まで広げる
- [x] 代表名を左コピー下へ移し、追従案内との重なりを避ける。後の指定で写真加工注記・トップ上部の事務所名と地域肩書きは削除
- [x] 型検査・変更部品lint・関連36テスト
- [x] ユーザー指定0169に差し替え、ズボンを上着と同色・控えめな顔補正・靴を写さない構図・植物背景を反映
- [x] ユーザー確定コピー「仕事が楽しい。そんな職場に」を2行配置、4言語を同趣旨へ更新
- [x] 追加修正後の最終build（2ワーカー、371/371ページ）・4言語5幅の実画面・最終buildの5条件確認・レビュー一式を更新

0169の人物補正はユーザーの明示的な追加依頼による。初回0079の画素保持の検証を0169に流用しない。

- [x] 追加指定のトップ説明文を4言語に反映し、STEP 5の未装飾リストをPC2列・狭幅1列の箇条書きへ修正（4言語5幅確認）。

### 追加指示：実装完了後のマージ
- ユーザーの「全部終わったら実装してマージしてください」により、当初のローカル停止指定を更新。検証完了後はcommit・push・PR・squash mergeまで進める。
- [x] 最新mainとの競合なし、変更全体の型検査・lint・706テストを確認
- [x] 最新コピー・肩書き・STEP 5の修正を含む最終build（371ページ）と4言語40条件の実表示・操作を確認
- [x] 変更差分を確認し、PR #349 のチェック成功後にマージ（f028b56）

## 2026-09-14 社労士フッターのサービスリンク修正

- [x] 公開フッターの4リンクがすべて業務案内ページを指し、同ページでは移動しないことを再現
- [x] 助成金は専用ページ、保険手続き・給与計算・就業規則は対応する説明箇所へ接続
- [x] 4言語共通のアンカーと固定ヘッダー用の移動余白を設定
- [x] 型検査・lint（既存warning 1件・error 0）・710テスト・ローカル本番形式ビルド（371ページ）・4言語のクリック動作を確認
- [x] 同じアンカーを再度押しても目的箇所へ戻るよう、社労士フッターのアンカー3件はブラウザ標準のリンクを使用
- [ ] 既存の実装・マージ指示に従いPR・マージ、公開リンクを確認

## 2026-09-14 三本線メニューからグループサイトへ移動

- [x] 3サイト共通のメニューと正式なリンク先・4言語表示を確認
- [x] 他の2サイトと士業ドットコムを三本線メニューに追加
- [x] 小型画面でメニュー内スクロールと下部の言語切替・お問い合わせの表示、開閉時のスクロール制御を確認
- [x] 3サイト×4言語の実表示、公開フラグの両状態の回帰テスト、型検査・lint（error 0、既存warning 1）・730テスト・build（371ページ）を確認
- [x] 三本線メニューから4つの公式サイトへ実際に移動できることを確認
- [ ] 検証資料を保存し、既存の指示に従ってPR・マージ

## 2026-09-14 日次コラム6本（Issue #350）の復旧

- [x] 引継ぎパックのハッシュ照合、最新 main（489fd2c）とパッチ基点の一致確認、パッチ適用（適用後ツリー e5e9f80a 一致）
- [x] 原稿6本×4言語の修正点（対抗要件の施行日、協定24か国の出典、令和8年法律第45号の公布日、着手前に、事業体名の日本語統一、日付2026-09-13）を確認
- [x] 英語版3か所の文末ピリオド欠落を補正し、不動産・行政書士の seed を再生成
- [x] seed dry-run／emit-ts（3分野、NG 0・no-op）、lint（error 0）、tsc、730テスト、使い捨てDBでの本番ビルド（371ページ）、Actions 条件7ケースを確認
- [x] `recover/columns-20260914` で draft PR を作成（マージ・デプロイ・DB投入は浦松の指示待ち）
- [ ] 資格者レビュー（法務省通知の本文確認を含む）→ マージ → デプロイ → 管理画面から3分野を投入 → 24URLの200・言語・canonical・sitemap を確認 → Issue #350 を閉じる


## 2026-09-15 Daily Columns 修復経路
- [x] 実行34877853793・PR #353・原稿artifactを照合
- [x] 検証ログが隠しディレクトリ除外で消える不具合を修正
- [x] PR #353のfix条件修正を先行して適用（原稿は含めない）
- [x] GitHub公式glob・式評価器で旧動作と修正後を検証
- [x] actionlint・差分検査
- [ ] mainへのマージと修正後workflowの実走（承認後）


## 2026-09-18 お客様の声（依頼済み範囲）

- [x] 元会話の21件と既存構成を確認、origin/mainから独立worktreeを作成
- [x] 各事業のトップに3件の全文と全7件の専用ページへの導線を実装
- [x] 原文・匿名表記維持、4言語、参考訳と原文の区別、成果保証を避ける注記
- [x] フッター・sitemap・llms.txt・canonical/hreflang・CollectionPage/ItemList
- [x] 原文一致、型、lint、775テスト、ビルド（隔離ローカルDB）、公開フラグ両状態
- [x] 12ページ×320/768/1440pxの36ケース、12トップ×390px、84リンク、原文開閉（クリック・Enter）を確認
- [x] 変更内容・検証結果・確認画像をレビュー用に整理

レビュー：本件はコラム制作ではなく、依頼済み顧客体験談の掲載。日本語本文は編集せず、翻訳は参考訳として併記する。評価点・星・Review/AggregateRatingは生成しない。現在の実体は1リポジトリ内の3事業ルートであり、その構成を維持する。

検証結果：日本語21件完全一致・3言語参考訳63件。775テスト成功。既存フッターimg警告1件のみ。初回ビルドは既存環境のDB認証で停止したため、公開UI辞書のみの隔離DBで383ページの静的生成まで通過。社労士公開オフ時は4言語404/noindex、RSC本文漏出なし、sitemap/llms.txt非掲載を実測。


## 2026-09-18 グループ紹介を3事業に統一

- [x] 最新main・公開ページ・4言語の翻訳DBを確認
- [x] 不動産・行政書士・社労士・士業ドットコムの現行グループ説明を調査
- [x] 未適用の開業パッチを確認し、共通紹介・概要表の追加パッチを用意
- [x] llms.txtの構成見出し・説明・表と共通metadataを開業状態に合わせる
- [x] 対象翻訳28項目のみ更新し、DB再読込と対象外JSONの一致を確認
- [x] 公開表示をキャッシュ再検証後に確認（8ページ・24表示項目）
- [x] 型検査・lint・775件の既存テスト・コラムdry-run・変更差分を確認
- [x] PR提出用の差分・検証記録・本番適用状況を整理（mergeは指示後）

### 検証記録

- 型検査・変更3ファイルのlint: 成功。vitest: 50ファイル・775件成功。
- 開業パッチの既存43件も最終修正後に成功。28項目のfrom/toが更新実績と一致。
- llms.txtを開業前後で評価し、見出し・説明・構成表が2事業/3事業で一致、分離受任表現も維持。
- 社労士コラムdry-run: 106本、終了0。FAQ数の既存警告2件（5件・8件）あり。生成previewは変更前に戻した。
- 士業ドットコムの最新mainと本番llms.txtは3事業表記済みのため変更なし。
- 公開3サイト×4言語の概要ページと士業ドットコム/about・llms.txtはHTTP 200。
- 本番翻訳28項目を更新。対象外JSONのハッシュが4言語すべて変更前後で一致。
- Vercelで本番の/about・/legal/about×4言語の8パスタグを再検証し、公開HTML内の24表示項目が修正値と完全一致。
- llms.txtと共通metadataはソース修正のためPRのmerge・デプロイ待ち。


## 2026-09-18 3サイトの健全性・パフォーマンス改善

- [x] 最新mainを分離worktreeに取得し、公開Lighthouseトレースで初期処理を切り分け
- [x] 未使用JS/CSSの内訳と既存チャット遅延読み込みを確認
- [x] フォントの連続レイアウトを抑え、画像配信を軽量化
- [x] 共通CSP・埋め込み制限と4言語FAQ見出しを修正
- [x] 同条件の修正前後計測、4言語表示・操作、型・lint・テスト・ビルドを確認
- [x] PR提出用の差分と検証記録を整理（merge・本番反映は指示後）

検証記録：`docs/performance-20260918.md`。モバイルTBTは3サイトで改善。LCPは概ね横ばい、行政書士PCのTBT改善は未確認。本番ビルド・型・778テスト成功。未使用JS/CSSを字種や機能ごと削除せず、描画とフォント適用順序を変更した。

## 2026-09-20 賃貸自動取込
- [x] 共有メモリ・既存物件機能・実メール・ITANDI BB詳細の確認
- [x] 賃貸項目・月額表示・公開鮮度判定
- [x] メール候補抽出・検証・画像・冪等取込
- [x] 管理画面の導線・実行手順
- [x] テスト・型・lint・build確認
- [x] 実データdry-run・本番反映待ち事項を整理

検証：型・変更ファイルlint・858テスト成功。全体buildはコンパイル・型工程に成功し、既存ローカルDB接続のプレースホルダーによりページデータ取得で停止。追加指示の広告可・画像・厳しい条件・多いペット頭数を反映。3ポータルの号室別確認を実施し、実物件はHOME’Sで同一001号室の掲載終了を確認して除外。四葉管理画面の認証を確認。本番反映・別セッションレビュー・本番の通し検証は未実施。定期実行は毎日9時で停止状態。

## 2026-09-20 物件探しの流れ・公開サンプル
- [x] 既存導線・共通メモリ・公開権利を確認
- [x] 公開用架空サンプルへの差替えをユーザーが承認
- [x] 9ページPDFとトップ・流れ・介護ページの導線を実装
- [x] PDF・画面・型・lint・テストの検証（ホーム全体は公開環境で確認）
- [ ] 公開・最終確認
## 2026-09-22 物件比較サンプルの用途別展開

- [x] 既存の通所系福祉施設サンプルを3ページに限定する
- [x] グループホーム・オフィス・飲食店・投資物件の比較PDFを4言語で生成する
- [x] 通所系福祉施設サンプルも4言語で揃え、ロケールごとのPDFへ接続する
- [x] 各ページの内容・CTA・PDFを同じ用途に揃える
- [x] 全PDFの全ページを描画し、文字欠け・重なり・内容を検査する
- [ ] 型検査・lint・関連テスト・本番ビルドを実行する

### レビュー

- 20PDF・180ページを画像化。全ファイル9ページ、テキスト抽出可能、文字欠け・重なり・表のはみ出しなし。
- 既存の通所系資料は `/nagare`・`/kaigo`・`/toushi/shitei-shinsei` の3ページ。専用版は `/group-home`・`/office`・`/inshokuten`・`/toushi` に配置。トップページからは削除。
- ローカルbuildはコンパイル・TypeScript成功。DATABASE_URL未設定のため、既存コラム取得でページデータ収集時に停止。Vercel Previewで全体buildと実画面を確認する。

## 2026-09-22 既存挿絵によるコラム詳細の先行修正

- [x] 公開ページ監査・既存20テーマ画像・3詳細テンプレートを確認
- [x] 既存画像だけを使う選択規則とレスポンシブ配置を設計
- [x] 画像1枚あたりの使用上限を設けない方針を確定
- [x] 日本語正本から画像を一度決める共通resolverを実装
- [x] 不動産・行政書士・社労士の共通コラムヒーローを実装
- [x] visible image・OG/Twitter・BlogPosting JSON-LDの画像を統一
- [x] resolver・使用上限なし・4言語alt・画像実在性のテストを通す
- [x] 型検査・変更ファイルlint・全テスト・buildを通す
- [x] 4言語・390/768/1440pxの実画面とHTMLメタデータを確認
- [x] 差分・検証結果を整理しPRを作成

### レビュー

- 記事固有`ogImage`→slug指定→テーマ一致→事業別フォールバックの順で解決する。日本語正本から一度だけ決め、4言語で同じsrcを使う。
- 画像1枚あたりの使用上限は設けない。同一テーマ25記事が同じ最適画像を選ぶ回帰テストを追加した。
- 20テーマ画像の実在、危険な`ogImage`スキームの除外、相対・絶対URL、4言語alt、JSON-LD絶対URLの二重連結防止を含む1,031テストが成功した。
- TypeScript、変更ファイルeslint、Next.js 16.3.5の本番ビルドが成功。使い捨てDBに3事業の代表記事を入れ、417ページを静的生成した。本番DBは変更していない。
- 3事業×4言語の12ページで、visible image、OG、Twitter、BlogPosting JSON-LDが同じ画像を指すことを確認した。390px・768px・1440pxで画像は16:9を維持して表示された。
- 768pxの不動産ページに既存ヘッダーナビ由来の横溢れが76pxある。挿絵は705×397pxでviewport内に収まり、今回の変更によるものではないため対象外とした。

## 2026-09-22 /gakku に 3S1K 通学区域マップを設置

- [x] 同梱の地図（自己完結・noindex）と埋め込み部品をリポジトリの置き場所・エイリアスに合わせて配置
- [x] 導入文の直後・H2「「3S1K」とは何を指しますか？」の直前に強調セクションを挿入（日本語のみ）
- [x] 既存の強調ブロックのデザイントークンで組み、新しい色を足さない
- [x] iframeの高さ追従を修正し、内部スクロールを出さない
- [x] 型検査・変更ファイルlint・全テスト・本番ビルドを通す
- [x] PC幅1280pxとスマホ幅390pxで実画面を確認し、地図内リンクの遷移先を確認
- [ ] PRレビュー・マージ・本番反映（浦松の指示を待つ）

### レビュー

- 地図は `public/gakku/3s1k-map.html`（自己完結・noindex・sitemap未収載）。埋め込みは `src/components/gakku/GakkuMapEmbed.tsx`。
- 設置は日本語の `/gakku` のみ。地図の注記・凡例・校名が日本語のため en / zh-tw / zh には出さない（実測：ja=1参照、他3ロケール=0参照）。
- セクションは既存の強調ブロックと同じ `rounded-xl border border-border bg-surface-dim`＋`font-serif text-xl font-semibold text-ink` の見出し。色の追加なし。
- **高さ追従のバグを修正**。地図側の `postMessage` はhydrationより前に飛ぶため初回を取りこぼし、iframeが640pxのまま内部スクロールが出ていた（実測：中身はPC 992px・スマホ 1122px）。同一オリジンなので `ResizeObserver` で中身を直接見る方式に変えた。修正後はiframe高さ＝中身の高さで一致し、学校一覧を開くと 992→1222px（PC）・1122→1352px（スマホ）と追従する。
- 1280px・390pxとも地図内の横スクロールなし。凡例はPCのみ（スマホは右一覧が凡例を兼ねる設計どおり非表示）。地図内「番・号の表と取扱物件を見る」から `target="_top"` で `/gakku/seishi` へ親ページごと遷移することを確認。
- CSPは `base-uri 'self'; object-src 'none'; frame-ancestors 'self'` のみ。script-src等を足していないため、同一オリジンiframe・cdnjs・国土地理院タイル・Google Fontsはいずれも許可範囲内（配信ヘッダを実測）。
- 検証環境の制約：この作業環境の外向き通信ではcdnjsと国土地理院タイルが遮断されるため、Leafletは同一バージョン（1.9.4）をnpmから、タイルはダミー画像を差し込んで描画確認した。区域ポリゴン8件（全域4・号分かれ4）・校名ラベル4件・学校カード4件は実物で確認済み。**本番のタイル画像そのものはPreview/本番で要確認。**
- ローカルbuildは使い捨てPostgresを立てて完走（417ページ）。本番DBは触っていない。

## 2026-09-22 /labor の多言語ずれ是正（指示書の事実確認＋PR-1・PR-2）

- [x] 指示書「社労士サイト（/labor）の多言語ずれの是正 2026-09-22」の事実関係をコードで突合
- [x] 不具合A（hreflang）：joseikin・jinin-kijun-roumu に `availableLocales: ["ja"]` を付ける
- [x] 不具合Aの取りこぼし：ja 限定3ページの canonical を `locale: "ja"` に固定
- [x] 不具合B（sitemap）：/labor/about・/labor/contact を4ロケールに是正
- [x] 指示書の誤り訂正：/labor/column も4ロケールに是正（記事はjaのみ、は事実に反する）
- [x] STATIC_LABOR の locales とページの availableLocales の一致をテストで固定
- [x] 型検査・変更ファイルlint・全テスト1050件・本番ビルドを通す
- [x] ビルド成果物のHTMLで hreflang と canonical を4ロケール分実測
- [x] PR-3（3ページの4言語化）＝①shogai-nenkin ②joseikin ③jinin-kijun-roumu の順で実施（浦松の指示：訳案を作り浦松が校閲）
- [ ] 訳文の校閲（浦松）
- [ ] PRレビュー・マージ・本番反映（浦松の指示を待つ）

### レビュー

**指示書の事実確認（コードで突合）**

| 指示書の主張 | 判定 | 根拠 |
|---|---|---|
| joseikin・jinin-kijun-roumu が `availableLocales` 未指定＝4言語のhreflangを広告 | 正しい | `src/lib/seo.ts` の `buildHreflang`：未指定＝`HREFLANG_ORDER` 全件 |
| 3ページとも本文がJSX直書きの日本語 | 正しい | `COPY: Record<LangCode, …>` を持たない |
| saiyo・kaigo-roumu が手本 | 正しい | saiyo＝同一ファイル内COPY、kaigo-roumu＝`src/lib/labor/kaigo-service-copy.ts` |
| /labor/about・/labor/contact は訳済みなのに sitemap が ja 限定 | 正しい | contact＝`CONTACT_LABELS`/`CONTACT_INTRO` が4ロケール（ローカルビルドのHTMLで実測：H1が Contact／聯絡我們／联系我们）。about＝`scripts/backup/translations-*.json` の `labor.aboutPage` が4ロケール |
| shogai-nenkin は「宣言は正しい」 | **誤り（半分）** | hreflangは正しいが、`locale`（リクエストロケール）を渡しており /en/・/zh/・/zh-tw/ が自己canonicalの重複URLになっていた |
| /labor/column は「労務コラムは日本語のみ。現状で正しい」 | **誤り** | `labor-columns-seed.ts` の全114本が en / zh-tw / zh の訳を持ち、`locales: []`＝全ロケール公開。記事URLは既に4ロケールで sitemap に出ている |
| /legal にも同じずれがあるか（未検証事項） | **ずれ無し** | ja先行の3ページとも `availableLocales: ["ja"]` ＋ `locale: "ja"` 済み |
| hreflang は `hrefLang`（キャメルケース）で出力される | 正しい | ビルド成果物で `hrefLang="ja"` を確認（`hreflang=` は0件） |

**やったこと**

- ja限定3ページ（joseikin・jinin-kijun-roumu・shogai-nenkin）に `availableLocales: ["ja"]` と `locale: "ja"` を入れた。
  指示書は `availableLocales` だけを足す指示だったが、それでは canonical の重複が残る。
  リポジトリには2026-08-10（PR#210・#211）に確立した型があり、/legal・/toushi・/minpaku 等の ja 限定ページは
  いずれも `locale: "ja"` を明示している。同じ型に揃えた。**本文は1字も変えていない。**
- sitemap の /labor/about・/labor/contact・/labor/column を4ロケールに是正。
- `sitemap-labor.test.ts` に、STATIC_LABOR の `locales` とページ側 `availableLocales` の一致を全エントリで突合する番人を追加した。
  ja限定ページが `locale: "ja"` を持つことも同時に検査する。**人間の注意力に頼らない形にしたのが今回の本体。**

**検証**

- `tsc --noEmit` ＝ 0件／変更5ファイルの `eslint` ＝ 0件／`vitest run` ＝ 72ファイル1050件すべて通過
- 追加テストが効くことを確認：/labor/about を `["ja"]` に戻すと2件が落ちる
- 使い捨てPostgres（migrate deploy 済み・本番DBは未接触）で `NODE_ENV=production npm run build` を完走
- ビルド成果物のHTMLで実測（ja・en・zh-tw・zh の12通り）：3ページとも `hrefLang="ja"` と `hrefLang="x-default"` の2つだけ、canonical は接頭辞なしの ja URL

**未了・申し送り**

- **PR-3（3ページの4言語化）は着手していない。** 指示書自身が「判断留保:有（3ページを訳すか ja 限定で確定させるかの最終判断）」としており、
  §4が「機械翻訳をそのまま入れない」としているため、訳文の作成方針を浦松に確認してから行う。
  本PRの `availableLocales: ["ja"]` は4言語化の前提工程でもあり、訳を入れる際は4言語に置き換える（sitemapと同時に）。
- /labor トップの非日本語版にかなが残る件（指示書§5）は未検査。

### 追記（PR-3：3ページの4言語化）

**やったこと**

指示書の順序どおり ①`shogai-nenkin` ②`joseikin` ③`jinin-kijun-roumu` の3ページを en / zh-tw / zh に展開した。
方式は手本B（`src/lib/labor/*-copy.ts` に COPY を切り出す・既存＝`kaigo-service-copy.ts`）に統一し、新しい方式は発明していない。
sitemap の `locales` もページの `availableLocales` と同時に4言語へ直した。

**日本語版は1字も変えていない（実測）**

3ページとも、移行前のビルド成果物と移行後のビルド成果物で可視テキストを差分比較し、**差分0**。
移行前のJSXがソース改行で出していた半角スペース（`shogai-nenkin` 2か所・`joseikin` 5か所）も、
テキストノードの分かれ方（`最終更新：`＋日付）も、そのまま保存した。
かな文字数も指示書の実測値（ja＝1,271／793／820）と一致した。

**翻訳の規律**

- 日本語版にない事実・数値は足していない。見出し数・段落数・表の行数・箇条書きの数は日本語版と同じ
- 制度名・法令名は日本語の原名を残し、各言語の説明を併記（障害年金／助成金・補助金／常勤換算／社会保険労務士法／障害者総合支援法 ほか）
- 事務所名は全ロケールで日本語表記のまま。分離受任は既存表記（另行簽訂契約承辦／另行签订合同承办）
- 禁止語（`COMPLIANCE_SCAN_TERMS` 62語）は4ロケールとも0件
- 報酬額・年金額・等級表・時効は `shogai-nenkin` の訳でも書いていない。`joseikin` の成功報酬20%・顧問契約限定は訳でも落としていない

**翻訳して初めて分かった問題（`jinin-kijun-roumu`）**

このページは日本語版にしか存在しない2ページへリンクしていた。

| リンク先 | 実態 | 対処 |
|---|---|---|
| `/legal/column/group-home-sewanin-seikatsushienin-haichi` | コラムの `locales` が `["ja"]`。`[slug]/page.tsx` が `isLocaleAllowed` で弾くため**ロケール接頭辞つきURLは404** | 訳文では接頭辞を付けず日本語版URLへ送り、ラベルに「日文」を添えた |
| `/reasons` | `availableLocales:["ja"]`。接頭辞つきでも日本語本文を返す | 同上 |

そのまま `addLocalePrefix` を通していたら、英語版・中国語版から404へのリンクを出すところだった。
`ja` では `addLocalePrefix` が恒等なので、日本語版の出力とリンク先URLは変わっていない（実測で一致を確認）。

**浦松の判断をお願いしたい点**

`joseikin` の日本語リードは「社会保険労務士の**独占業務**です」と業務独占を断定している。
一方 `shogai-nenkin` は、石井弁護士の確認前であることを理由に意図的に「社会保険労務士の**業務**です」へ弱めている
（同ファイル冒頭コメント）。日本語を書き換えない方針（指示書§4）に従って日本語のまま忠実に訳したが、
2ページの強さを揃えるかどうかは判断を仰ぎたい。`joseikin-copy.ts` 冒頭にも同じ申し送りを書いた。

**検証**

- `tsc --noEmit` 0件／変更ファイルの `eslint` 0件／`vitest run` 1050件通過／本番ビルド完走（405ページ）
- ビルド成果物で12通り（3ページ×4ロケール）実測：hreflang は4言語＋x-default、canonical は各ロケール自身、
  内部リンクはロケール接頭辞つきでリンク先が全てビルド済み、禁止語0件
- 非日本語版のかな＝en 26〜43／zh-tw・zh 30〜49。基準線（26〜28）を上回る分は、
  原名を残した日本語の制度名（障害年金・親なき後・キャリアアップ助成金・正社員化コース・
  サービス管理責任者・世話人）によるもので、未翻訳の残留ではない（実測で内訳を確認）

## 2026-09-22（続き） 送信完了ページの多言語化とフォーム遷移の是正

指示書§5の申し送り「/labor トップの非日本語版にかなが残る（285前後）」を確認した結果の作業。

- [x] `/labor` トップの残留を確認 → **未翻訳の残留なし**（設計どおり）
- [x] `/labor` 配下18ページ×4ロケールを一巡し、残る実害を洗い出し
- [x] `ContactForm` の遷移にロケール接頭辞を付ける
- [x] `/labor/thanks`・`/legal/thanks` を4言語化（既存訳に統一）
- [x] `/labor/thanks` の `<title>` 二重を修正
- [x] 3つとも番人テストで固定し、戻すと落ちることを確認
- [ ] 訳文の校閲（浦松）
- [ ] PRレビュー・マージ・本番反映（浦松の指示を待つ）

### レビュー

**指示書§5の申し送りは空振り（/labor トップは設計どおり）**

`/en/labor` のかな285の内訳を実測した。

| 内訳 | かな |
|---|---:|
| `<details>` の中（開閉できる日本語原文・PR #367 の設計） | 248 |
| 共通レイアウト（四葉グループ・士業ドットコム・浦松丈二） | — |
| 匿名のお客さま名（Wさん（50代・女性）／P社（サービス業・従業員6名）） | — |
| **上記以外（＝未翻訳の残留）** | **0** |

`<details>` の外に残る日本語は共通レイアウトと匿名名だけで、ページ自身が
"The Japanese originals and the anonymous names supplied by clients are retained." と明示している。
指示書が「仕様どおり」と判断した `/labor/voices`（かな460）と同じ設計が、トップの声セクションにも適用されているだけだった。
**別PRは不要。**

**代わりに見つけた3つの実害（連鎖していた）**

| # | 不具合 | 影響範囲 |
|---|---|---|
| 1 | `ContactForm` の `router.push(thanksPath)` がロケール接頭辞を付けていない | 3レーン全部。/en/・/zh-tw/・/zh/ から送信した人が一律で日本語版URLに落ちる |
| 2 | `/labor/thanks`・`/legal/thanks` の本文がJSX直書きの日本語 | 4ロケールとも日本語の完了画面 |
| 3 | `/labor/thanks` の `title` に事務所名 → layout の template と二重 | 実測「送信完了 \| 四葉社会保険労務士事務所｜四葉社会保険労務士事務所」 |

**1が2を隠していた。** 誰も非日本語版の完了画面URLに到達しないので、日本語のままでも気づけなかった。
1だけ直すと非日本語版URLに到達するようになり、そこが日本語という状態が露出する。**2つを同時に直す必要があった。**
3は 2026-09-05 月次点検 NEW-TECH-1 が `/labor/contact`・`/labor/about` で直した型と同じで、本ページだけ漏れていた。

不動産レーンの `/thanks` は翻訳辞書方式で4ロケールとも訳済みのため、1の修正は改善のみで影響なし（実測で確認）。

**訳文は既存訳に統一した**

不動産レーンの翻訳辞書 `thanks.*` に同じ日本語からの訳が既にあったため、title・body はそれに合わせた
（同じ日本語の訳が3レーンで食い違うのを避ける）。1つだけ合わせていないのが戻り先のラベルで、
辞書の `common.backToTop` は「トップに戻る」を Back to top／返回頂部／返回顶部 としているが、
このリンクの遷移先はページ先頭へのスクロールではなく各レーンのトップページなので、
`CONTACT_LABELS.home`（Home／首頁／首页）に合わせた。**辞書側はDBの値なので本PRでは触っていない。**

**日本語を1か所だけ意図的に変えた**

`/labor/thanks` の `title` から事務所名を外した（`送信完了 | 四葉社会保険労務士事務所` → `送信完了`）。
本文の文言は変えていない。2026-09-05 に同じ判断が兄弟ページで下されている型に揃えただけだが、
`<title>` の表示は変わる（noindexページのためSEO影響はない）。

**検証**

- `tsc` 0件／変更5ファイルの `eslint` 0件／`vitest run` **1099件**通過（+49件）／本番ビルド完走
- 番人テストが3つとも効くことを確認：title に事務所名を戻すと5件、接頭辞を外すと2件、本文を日本語直書きに戻すと4件が落ちる
- ビルド成果物で実測：`/labor/thanks`・`/legal/thanks` とも4ロケールで H1・本文・戻り先が訳され、
  かなは 58/60/60 → **26/28/28**（共通レイアウトの基準線ちょうど）。`/labor/thanks` の title 二重も解消

**申し送り**

- 翻訳辞書の `common.backToTop`（Back to top／返回頂部／返回顶部）は、遷移先がトップページであることを踏まえると誤訳。DBの値のため別途の判断。
- 翻訳辞書の `thanks.metaTitle` に旧ブランド名「四葉パートナーズ」が残っている（不動産レーン）。本PRの対象外。

## 2026-09-23 物件画像の修正と自動化

- [x] 不鮮明画像と重複の原因確認（72×96サムネイル・同一画像の反復取得）
- [x] 掲載元拡大ギャラリー19点取得、帯入り募集図面1点除外
- [x] プレミスト文京千石205を18点に差し替え、DB条件維持・公開全点確認
- [x] 原画像検査・画素重複除外・バックアップ・同時更新防止を共通化
- [x] Browser取得/アップロード関数、通常CLIと認証済みコネクター経由の代替手順
- [x] 全1,110テスト・型検査・変更箇所lintを通過。Sharp 0.35.4でも画像回帰11件と実画像18点を確認
- [ ] PR作成

## 2026-09-24 GSC点検の是正（canonical・hreflang・言語切替）

2026-09-23 に GSC のエクスポート（全既知ページ／送信済みページ）と本番 sitemap 全1,615URLの取得で確認した3件を直す。
未登録1万件の84%はフォント（robots.txt ブロック）で、sitemap 内の実ページは「クロール済み - 未登録」28件・登録済み778件＝構造上の問題なし。
本PRは登録率そのものではなく、canonical の矛盾と404リンクの発生源を止めるもの。

- [x] `/funin`：en・zh は ja 本文のフォールバックなのに canonical がリクエストロケール（/en/funin・/zh/funin が自己canonical）→ `locale:"ja"`（/kaigo・/kikoku の型）
- [x] `/reasons`・`/network`：sitemap は ja のみなのに hreflang が4言語 → `availableLocales:["ja"]`
- [x] 言語切替：日本語のみ公開の物件で EN・繁體・简体 が404へのリンク → 記事と同じ表に `bukken/<slug>` で公開ロケールを載せる（`getPropertyLanguageIndex`）。写真ページ（/photos）も対象
- [x] 番人テスト：STATIC_REALESTATE・STATIC_LEGAL の locales とページの availableLocales の突合（sitemap-labor.test.ts の型を拡張）＋ /funin・/reasons・/network の canonical/hreflang 実行検査＋物件の言語切替
- [ ] PR作成（マージは指示を受けてから）

**検証**：tsc 0件／変更9ファイルの eslint 0件／vitest 1,316件通過／番人テストは修正前の状態に戻すと3件とも落ちることを確認（/reasons 2件・/funin 1件・レイアウトの配線1件）

**申し送り（本PR対象外）**
- `/nagare` のヒーロー画像 `/hero/realestate-souzoku-16x9.webp` が404（2026-09-23 点検 #1）。既存画像への差し替えは別途
- 学区賃貸一覧84URLは force-dynamic（no-store）。空室鮮度が要らなければ ISR に戻す判断は浦松
- Vercel Skew Protection（`?dpl=`）がフォントURLを増殖させる根本原因。切るかどうかは浦松判断（現状はブロック維持を推奨）

## 2026-09-23 難あり土地（狭小地・再建築不可・共有・借地）出口相談コーナー Phase 1 — claude/pensive-babbage-x4to85

企画書：難あり土地出口相談_AIO-LLMO-SEO実装プラン v1.0（2026-09-24）。第12章の決定は推奨案で仮置き（/wakeari・買取は案B・文京区を中心に東京23区・ja のみ・定点#34〜#39と/jirei 2事例は Phase 3 で別途）。

- [x] 着手前確認：git pull（origin/main c36a605）／本番 /wakeari 配下は404／既存コラム19本の200を実測（4本は接続断で未確認）
- [x] 法令の一次確認：建築基準法6条・42条・43条・53条の2・88条／施行令2条・138条／民法251・252・256・258・262の2・262の3・572・612条／借地借家法3・10・13・19・22・23条／宅建業法32・34・34の2・46条／不動産登記法76条の2（e-Gov API）／東京都建築安全条例3条・3条の2・6条（都例規集）／報酬告示（令和6年告示第949号・高知県公式）
- [x] Wikidata：借地権=Q2630687／旗竿地=Q109361716／共有=Q1939539（共有持分の完全一致なし）／再建築不可・狭小地=該当なし
- [x] `src/lib/wakeari.ts`（5ページの単一ソース：メタ・固定文言・FAQ・役割表・コラム束ね・チェックリスト）※指示書 v2.0（2026-09-24）の固定文言・FAQ設問・役割表・チェックリスト仕様を反映
- [x] 受け皿5枚（/wakeari・/saikenchiku-fuka・/kyoyu・/shakuchi-sokochi・/kyosho）＝RealestateServicePage 方式・ja先行
- [x] 出口チェックリスト（静的JS・送信なし・留保文必置・指示書 5-5 の6問と分岐）
- [x] JSON-LD：Service（shell＋ハブに種類別4件）＋FAQPage＋BreadcrumbList＋ItemList（ハブ）＋Speakable（.wakeari-answer／.wakeari-who・dateModified）
- [x] knowsAbout 5項目（sameAs はラベル完全一致の旗竿地 Q109361716 のみ。借地権 Q2630687 は ja ラベル不一致で付けない）
- [x] llms.txt 節追加／問い合わせ category=wakeari（通知メール表示名も）／sitemap 5件（ja・実更新日の lastmod）
- [x] 内部リンク：/souzoku（3つの出口の節末＋FAQ 2問の回答直下）／akiya／koishikawa／toushi／ryokin／サービスメガメニュー・フッター／既存コラム19本→受け皿（コード側の対応表・DB本文は不変）
- [x] 番人テスト（wakeari-pages.test.ts・25件）＋ labor-contact-order.test.ts の期待値更新
- [x] tsc 0件／eslint エラー0／vitest 1,376件通過／next build 通過（使い捨てのローカル Prisma Postgres・5ルート SSG）／next start への到達性チェック 5枚 ALL OK（200・canonical・noindex なし・JSON-LD parse・FAQ 文言一致・sitemap 5URL・llms.txt・コラムの受け皿ブロック・各ページのリンク・問い合わせ category）
- [x] PR（draft）#421 https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/421 。マージ・デプロイ・GSC は浦松 → **2026-09-24 07:40 JST 浦松がマージ**（squash d2d2f7b。直前に別セッションが main（#420）を取り込み、共有ファイルの競合を解消）。台帳＝効果待ち・再着手可能日 2026-10-08。本番の到達性チェックと GSC 登録は浦松（デプロイ後）

### レビュー記録（2026-09-23）
- 実装方式：既存の RealestateServicePage シェル（koishikawa と同じ ja のみの作り）。新しい仕組みは作らず、SpeakableJsonLd と shell に任意 prop を足しただけ（既存出力は不変）。
- 指示書 v2.0 を途中で受領し、固定文言（事業者主語の一文・分離受任の一文・直答ブロック・留保1行・チェックリストの留保文）と FAQ 設問・役割表・チェックリストの仕様を差し替えた。「当社が買主となる」の文言は削除。
- 指示書と食い違った点は実査表（docs/wakeari/00_jissa.md）と PR 本文に記載：GeoCircle に @id が無い／Offer は価格なし／固定ページの lastmod は実更新日のみ／md 原稿は作らず TSX を正本に。
- 未検証：改正法の法律番号・施行政令番号・告示原文・条ごとの最終改正日・「提携する買取業者」の書面の有無（U12 と同じ論点）・Rich Results Test。

## 2026-09-24 難あり土地 出口相談コーナー Phase 2 — 新規コラム8本（ja・zh-tw）— claude/pensive-babbage-x4to85（#421 マージ後に main から作り直し）

企画書 v1.0 §3-3 の8本。指示書 v2.0 §11（Phase 2＝sitemap 再取得→第7条の型で md→seed dry-run→--emit-ts→PR。投入・GSC は浦松）。

- [x] 着手前確認：本番 sitemap（449URL）に 狭小地・隣地売却・43条2項の申請主体・セットバック・がけ擁壁・所在不明共有者・同時売却等価交換・再建築不可のリフォーム範囲 の記事なし
- [x] 法令の一次確認（e-Gov XML／API v2）：建築基準法2条13〜15号・6条1項2項・6条の4・19条4項・44条1項／施行令2条・138条／施行規則10条の3（現行版 2026-04-01・令和7年国交省令80号）／民法25・30・209・251・252・262条の2・262条の3・264条の2・264条の3・572・612条／不動産登記法41条・76条の2／借地借家法3・10・13・19・38条／宅建業法32・34・34条の2・35条1項2号・46・47条の2／盛土規制法（昭和36年法律191号・令和4年法律55号 2023-05-26施行）／2025-04-01 施行の建築基準法改正＝**令和4年法律第69号（API v2 で確定＝Phase 1 の未検証事項を解消）**／東京都建築安全条例3・3条の2・6条（例規集 g101RG00001306）／文京区：建築審査会・許可認定申請書・盛土規制法（区全域 2024-07-31 指定）
- [x] 原稿 ja 8本：scripts/realestate-columns/77〜84（各 5,600〜6,800字。結論→疑問文H2→表→誰に相談→FAQ4→出典→※3行→署名）
- [x] ARTICLES に8エントリ（publishedAt 2026-09-24・category「売りにくい土地・建物」・hubLinks＝/wakeari 配下）
- [x] src/lib/wakeari.ts の対応表に8 slug（投入前は DB に無いので表示されない＝404 リンクなし）
- [x] zh-tw 翻訳 8本（frontmatter・絶対URL・四葉不動產株式會社。4サブエージェントで並行作成→構造一致を機械確認・調查士に統一）
- [x] npx tsx scripts/seed-realestate-columns-daily.ts → NG 0（新規8本に注記なし。既存2記事の WARN 6件のみ）→ --emit-ts（73本）
- [x] tsc 0／eslint 0／vitest 94ファイル・1,389件（wakeari-pages.test.ts の対応表 19→27）
- [x] draft PR #423 https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/423 。マージ・管理画面投入（/admin/columns/seed-realestate-daily）・GSC は浦松

## 2026-09-24 難あり土地 出口相談コーナー Phase 3 — 繁体字版2枚・/jirei モデルケース⑤・定点 #34〜#39 — claude/pensive-babbage-x4to85（#429 マージ済み）

- [x] /zh-tw/wakeari/kyoyu・/zh-tw/wakeari/shakuchi-sokochi（日本語版の逐語訳・ja の出力は不変）。/souzoku/taiwan と同じ ja＋zh-tw の型＝en・zh は日本語へフォールバック、sitemap は2枚だけ ["ja","zh-tw"]
- [x] 共通の繁体字文言 src/lib/wakeari-zh-tw.ts、WakeariRoleTable・WakeariSources に locale
- [x] /jirei にモデルケース⑤（再建築不可の旗竿地を貸して持ち続ける）
- [x] docs/wakeari/92_teiten-34-39.md（企画書 §9 の定点6行）
- [x] PR #429 → 浦松がマージ（squash d1180e7）
- 保留（浦松の判断待ち）：/jirei の「共有×相続」モデルケース、/jirei ケース②の「提携する司法書士」の文言（#424 の判断と食い違う）

## 2026-09-24 不具合：出口チェックリストの「この内容で相談する」で回答が消えていた — claude/pensive-babbage-x4to85（浦松報告）

- [x] 再現（ローカル next dev＋Chromium）：6問回答 → CTA → /contact?intent=wakeari。カテゴリは入るが「ご相談内容」は0文字
- [x] 原因：チェックリストは /contact?intent=wakeari へ遷移するだけで、回答を渡す仕組みが無かった（ボタンの文言と実装の食い違い）
- [x] 修正：src/lib/shared/contact-prefill.ts（sessionStorage・intent 一致で1回読んだら消す・30分で失効・URL に載せない）、wakeari.ts に結果の計算と本文の生成、チェックリストの CTA で書き、ContactForm で読む（入力途中の本文は上書きしない）
- [x] ローカルで4通り確認（6問回答／再読み込みで二重に入らない／0問ならカテゴリだけ／通常の /contact は空）
- [x] tsc 0／eslint 0／vitest 115ファイル・1,663件（contact-prefill.test.ts を追加）
- [x] Vercel プレビューの配信 JS に、書く側（/wakeari）と読む側（/contact）の両方が入っていることを確認
- [x] draft PR #431 https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/431 。本番ドメインでの操作確認（このコンテナの Chromium は証明書を検証できない）・マージは浦松
- [x] 浦松の指示でマージ（squash 0034806）。本番の配信 JS に書く側・読む側の両方、/wakeari に新しい説明文を確認。**浦松の端末で本番の操作確認 OK（2026-09-24）**
- 残るもの：フォームから「戻る」でチェックリストに戻ると回答は空（画面の状態は保存しない設計のまま）
  → **浦松判断 2026-09-24：残さなくていい（対応しない）**

## 2026-09-24 /jirei モデルケース⑥（共有×相続・代償分割）— claude/pensive-babbage-x4to85（#431 に同梱）

浦松の決定（2026-09-24）：企画書 v1.0 決定6＝モデルケース化してよい（「モデルケースを追加」）。ケース②の「提携する司法書士をご紹介します」＝「提携います」（提携している、と解釈）→ 文言は据え置き。

- [x] 骨子＝企画書 §3-4（きょうだいの共有で意見が分かれた実家／売った場合と持ち続けた場合の数字を並べる／売らない出口＝代償分割／行政書士は遺産分割協議書のみ別契約／登記は司法書士・税は税理士）
- [x] /jirei の約束どおり：想定形・完了形の事例談なし・地名・金額・人数・期間・人物属性なし・冒頭注記と「※モデルケースです」は不変・分離受任と紹介料の明示
- [x] 文言は /wakeari/kyoyu の本文・FAQ に揃えた（数字を同じ物差しで並べる・代理や交渉はしない・紛争性は弁護士・相談と査定は無料）。査定は不動産鑑定士の鑑定評価ではない旨を明記
- [x] 回答ブロック・description を「6つ／6例」、キーワードに「共有 相続 実家 代償分割 相談」
- [x] リンク先5本は本番で 200 を確認（/wakeari/kyoyu・共有コラム・換価分割コラム・/legal/services/inheritance・/wakeari）
- [x] 番人テスト src/lib/__tests__/jirei-page.test.ts（件数の一致・見出しの連番・注記の確定文言・想定形と紹介料の明示・一体提供の語）。件数と完了形を壊すと落ちることを確認
- [x] tsc 0／eslint 0／vitest 116ファイル・1,668件
- [x] 本番反映（#431・0034806）を確認：/jirei は6事例・ItemList 6件・canonical は自URL・sitemap 収載。GSC は https://luck428.com/jirei を更新として浦松へ
- [x] **⑥の本文は浦松検収 OK（2026-09-24・修正なし）**。⑤は再検収待ちのまま

## 2026-09-24 グループホーム向け物件・大家募集ページ（/group-home/ooya）Phase 1

指示書：「グループホーム向け物件・大家募集ページ Cowork実装指示書 v1.0（2026-09-24）」。受け皿＝新ページ（募集条件・流れ・専用フォーム・誰がやるか）、深掘り＝既存コラム `/column/kodate-akiya-group-home-ni-kasu`。決定欄は全項目既定値。

- [x] Step 0：作業ツリー清浄・sitemap に `/group-home/ooya` なし・7-2 のコラム10本の存在確認
- [x] Step 1：リポジトリ実査表 `docs/gh-owner/00_jissa.md`
- [x] Step 2：法令一次確認 `docs/gh-owner/01_konkyo.md`（e-Gov 法令 API・参照日付き。取得不能は「未検証」）
- [x] Step 3：原稿 `docs/gh-owner/10_page.md`・`20_form.md`・`21_links.md`・`22_llms.md`・`23_events.md`
- [x] Step 4：ルート `/group-home/ooya`（ja のみ）・専用フォーム・`category=gh-owner`・GA4 イベント・JSON-LD・llms.txt・内部リンク（既存ページはリンク追加のみ）・対応表コンポーネント・`cases` 枠・sitemap・`90_pr-body.md`
- [x] Step 5：`npx tsc --noEmit`／eslint／vitest／禁止語 grep 0件／分離受任の判定語／相対パス／整形本文の目視
- [x] Step 6-7：コミット・push・ドラフト PR #420（マージは指示を受けてから）

**検証（2026-09-24）**：`npx tsc --noEmit` 0件／変更・新規ファイルの eslint error 0（警告は既存の `<img>` 4件のみ）／vitest 93ファイル・1,359件通過（新規：`gh-owner-intake.test.ts`・`gh-owner-page.test.ts`、追記：`contact-api-routing.test.ts`・`labor-contact-order.test.ts`）／禁止語 grep 0件（origin/main 基準）／分離受任の判定語あり／内部リンクは相対パス／既存ページの差分はリンク行の追加のみ（削除行なし）／整形本文はテストで期待出力と照合

**レビュー記録**
- 法令一次確認で指示書の2点を訂正：共同生活援助の定義は障害者総合支援法第5条**第18項**（付録Bの第17項は自立生活援助）／宅建業法第34条の2は売買・交換の媒介契約書面の規定で貸借の媒介を含まないため引用せず、第34条（取引態様の明示）・第46条（報酬）に置き換え
- 既存 API `/api/contact` は `category=gh-owner` のときだけ「電話があればメール任意」（他カテゴリは不変）。メール無しは自動返信を送らず replyTo も付けない
- GA4 は既存のイベント名（`contact_submit`・`contact_submit_error`・`cta_contact_click`・`cta_line_click`・`cta_tel_click`）に `page`/`location`/`form_id`/`property_type` を足す方式。`form_start` は GA4 自動収集と名前が重なるため `contact_form_start`
- sitemap の lastmod は固定ページで出さない既存設計（SEO監査 P1-2）に従い出さない（指示書 Step 4-10 からの意図的な逸脱。dateModified は WebPage JSON-LD と可視表示で持つ）
- 姉妹企画 `/wakeari`（PR #421・未マージ）とは対応表コンポーネント（`column-consult-windows.ts`・`RelatedConsultWindows.tsx`）を共用する設計。後にマージする側で競合解消
- 未検証：文京区の近隣説明の運用（区ページに記載なし）／消防法施行令(6)項ロの入居者区分の数値（総務省令未取得）／既存送信経路のスパム対策は無し（本 PR で新設せず）／Wikidata「共同生活援助」の照合（API が 429）／描画確認は Vercel プレビュー


## 2026-09-24 四葉ペット横断プロジェクト Phase 1（調査・設計のみ）— claude/zealous-fermat-t7x0f2

指示書：「四葉ペット横断プロジェクト 改訂版マスター実装指示書」版2.0（2026-09-24）。**Phase 1 はアプリコード・DB・ジョブ・公開サイトを変更せず、報告書を提出して停止する**（第0・20章）。

- [x] 作業場所・Git（clean・origin/main と差分0）・オープンPR（#424・#419 は対象外）を確認
- [x] 4領域を並行調査：学区フィード／フォーム・GA4・GH大家LP／ルート・多言語・SEO・JSON-LD／ペット関連の既存記事
- [x] 報告書 `docs/pet-project/00_phase1-report.md`、別セッション検証用 `docs/pet-project/01_handoff-for-verification.md`
- [x] draft PR #425 https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/425
- [x] 浦松の判断 D-1〜D-5（受付テーブル新設／scope 分離案A／トップへの追加位置／学区「平均2倍以上」／Phase 2 の範囲）＝2026-09-24 決定
- [ ] 別セッションで一次検証（F1〜F14・S1〜S6）
- [x] Phase 2 の実施指示（それまで着手しない）＝2026-09-24 指示

**レビュー記録**
- 監査の「同一アプリ内のルートグループ」は現物と一致（不動産・行政書士・社労士が1アプリ）。統合・移転は不要
- 学区フィードの保存キーは `provider` 単独（scope はスキーマ検査のリテラルのみ）。ペット scope を同テーブルに入れると学区を上書きする
- `/api/contact` は受付を保存しない（メールだけが記録・事務所宛メール失敗で消失・自動返信失敗で重複）。迷惑投稿対策なし。第12章を満たすには受付テーブルが要る
- 既存学区ページの空表示「ご紹介できる物件はありません」（4言語）と「平均2倍以上」（ja・zh-tw・zh）は指示書と不整合。Phase 5 候補
- 未実測：ja 専用ページの `/en/...` が 200 で日本語本文を返す点（コード上の推定。検証項目 F12）

## 2026-09-24 四葉ペット横断プロジェクト Phase 2（保存分離・許諾ゲート・公開集計・表示部品）— claude/zealous-fermat-t7x0f2

浦松判断：D-1 受付テーブル新設（Phase 3）／D-2 学区と別の保存先／D-3 推奨どおり／D-4 「平均2倍以上」削除／D-5 指示書どおり Phase 2 から。計画はプランモードで承認済み。

- [x] 基準線：main `e1d692c` で vitest 94ファイル・1,389件、tsc 0
- [x] D-4：`RentalComparison.tsx` の相談枠から「平均2倍以上」を4言語とも削除（英語版にもあった）＋再発防止テスト（7e5fb21）
- [x] 新テーブル `rental_survey_batches`・`rental_survey_finalizations`（migration＋down.sql。RLS・権限剥奪）
- [x] `src/lib/rental-survey/`（scope・pet-terms・batch・permissions・units・finalize・summary・store）
- [x] 管理API `/api/admin/rental-survey`（save-batch／finalize／rollback・dryRun・GET はメタ情報のみ）
- [x] 表示部品 `SurveyCountsPanel`（4言語・未組込み）
- [x] テスト 10ファイル（T01〜T16 対応）＋学区APIに1件
- [x] ローカル実DB（prisma dev）で migration・T01・T03・down.sql・当て直しを確認（学区の行は全工程で完全一致）
- [x] 検証：vitest 104ファイル・1,532件／tsc 0／eslint error 0
- [x] `docs/pet-project/20_phase2.md`、Phase 1 報告書の訂正、検証依頼書に Phase 2 項目
- [x] PR #425 の更新 → マージ（02affa8）・本番DBに rental_survey を作成（2026-09-24・浦松承認）。許諾台帳・公開フラグは未（別承認）

**レビュー記録**
- `prisma migrate diff` の出力に既存のずれ `DROP INDEX "columns_locales_gin"` が入る。生成SQLをそのまま使わず、2テーブル作成だけに絞った
- `down.sql` は当初「`migrate resolve --rolled-back`」を案内していたが、適用済みの migration には使えなかった（P3012）。適用記録の削除を down.sql に含め、戻す→当て直す→再検証で確認
- 読み返しで2点を修正：管理APIのログに Error オブジェクトを渡さない（Prisma のエラー文はデータを含み得る）／許諾台帳の同時刻の確認済み・撤回は拒否側を採る。どちらも修正前のコードで新テストが失敗することを確認
- 指示書どおりにしない点（少数抑制・広告不可件数・前週比）は `20_phase2.md` 第3章に理由を記載
- 未実施：ローカルの `next build`（Vercel プレビューで確認）／表示部品を組み込んだページの描画（Phase 3・5）

## 2026-09-24 四葉ペット横断プロジェクト Phase 3（住宅LP /pet-housing と借り手・大家の受付）— claude/zealous-fermat-t7x0f2

浦松判断：受付テーブル新設（D-1）／保存期間1年／閲覧は uramatsujoji@luck428.com の所有者だけ／`/services`＋メニュー（D-3）。計画はプランモードで承認済み。

- [x] 基準線：main `2b80c41`（#426 まで）
- [x] 受付テーブル `inquiries`（migration＋down.sql。RLS・権限剥奪）と保存層・受付番号・通知（Resend の `error` を確認）
- [x] 受付API `POST /api/inquiries`（保存成功＝受付成功・同じキーの再送は同じ受付番号・通知失敗は記録のみ・ログはコードだけ）
- [x] 閲覧者の限定 `verifyInquiryOwner`、管理API・管理画面「受付」（一覧・詳細・通知の再送・1年超の削除）
- [x] 借り手・大家フォーム、入口の CTA、完了はその場で受付番号（URL に載せない）
- [x] LP `/pet-housing`（ja のみ・公開フラグ `NEXT_PUBLIC_PET_HOUSING_PUBLISHED` 既定 off）と掲載先（メニュー・/services・sitemap・llms.txt・言語切替）
- [x] テスト：pet-intake・inquiries-mail・inquiries-store・inquiries-api・inquiries-admin・pet-forms・pet-housing-page（フラグ on／off）
- [x] ローカル実DB（prisma dev）で保存・二重送信・1年超の削除・down.sql・当て直し（他テーブルは不変）
- [x] ローカルの `next build`＋`next start` をフラグ on／off の両方で実測
- [x] 検証：vitest 112ファイル・1,628件／tsc 0／eslint error 0
- [x] `docs/pet-project/30_phase3.md`
- [ ] draft PR（マージ・本番DBへの inquiries 作成・公開フラグ・GSC は別承認）

**レビュー記録**
- 隠し欄に値がある送信は、計画の「成功と同じ応答」をやめ 400 にした。偽の受付番号を返すとクライアントが完了の計測を送るため（T19）
- Phase 2 の番人テスト「件数枠をどのページにも組み込まない」を、「組み込むのは /pet-housing だけ」に更新（段階の境界を表すテスト）
- 型付き配列の中の条件付きスプレッドには文脈の型が付かない（`locales: string[]` の型エラー）。型を付けた定数に切り出した
- 範囲外の発見（別途判断）：`/api/contact` が Resend の `error` を見ていない／管理APIはログインできる人なら誰でも通す／本番に `property_publication_events` が無い／本番の `_prisma_migrations` にリポジトリに無い行／既存の ja 先行ページの `/en/...` が 200

## 2026-09-24 ペット調査の開始（台帳の記載・取込画面・独自集計の公表）

浦松指示：「ペット調査はやってください」／台帳は「浦松判断として記載」／REINS も入れる（同席時のみ）／「LPへの件数表示＝集計公表はおこなってください。REINSなどとはかかず、独自集計」

- [x] 許諾台帳：4媒体 × store・aggregate の8行（浦松判断・書面回答なし・2026-09-24 日本時間0時から）。ad・image・sns は記載なし
- [x] 件数枠の注記を「当社が独自に集計したもの」に（4言語・媒体名なし）
- [x] 確定・巻き戻しの成功時に `/ja/pet-housing` を再生成（失敗は記録のみで確定は成功）
- [x] 確認用の純関数 `review.ts`（`summarizeBatch`・`pickFinalizationBatches`）
- [x] 取込画面 `/admin/bukken/rental-survey` と、`/admin/bukken` の「学区別の募集一覧」の隣のリンク
- [x] テスト：permissions・panel・api・review（新規）・admin-page（新規）
- [x] ローカル実DB（prisma dev）で、実際の管理API・実際の台帳を通す（`verify-local.ts exercise-api`・偽の認証サーバー）
- [x] `next build`（公開フラグと `RENTAL_SURVEY_PUBLIC_SCOPES` を有効化）＋ `next start`：件数枠 2件・「当社が独自に集計したものです」・媒体名なし／取込画面 200
- [x] 検証：vitest 114ファイル・1,650件／tsc 0（検証スクリプトも個別に 0）／eslint error 0
- [x] `docs/pet-project/32_pet-survey-start.md`
- [ ] draft PR（マージは浦松の指示後）
- [ ] Vercel の Production に `RENTAL_SURVEY_PUBLIC_SCOPES=bunkyo-rent-pet:1`（浦松。マージ前に設定すれば、マージ時の自動デプロイで反映）
- [ ] 週次スケジュール（リポジトリ外の運用文書）のペット調査を「実施」に

**レビュー記録**
- 計画では集計公表を未確認のまま（LP に出さない）としていたが、計画承認後の浦松指示で aggregate も記載し、独自集計として公表することにした。指示書 第7章の「媒体名の省略・独自集計の表記は許諾確認の代わりにならない」は、台帳のコメントと文書 32 に判断の根拠と並べて残した。
- 取込画面は管理APIの入出力を変えずに作った（dryRun → 本実行の2段階・`expectedSequence`）。許諾・確定の判定はブラウザでは行わず管理APIだけが行う（番人テストで固定）。
- 本番の公開フラグ：本番はまだ #419（07:04Z マージ）のデプロイで、`/pet-housing` は生成時の 404 がキャッシュされている（`x-nextjs-prerender: 1`・`x-vercel-cache: HIT`）。再デプロイ分は本番に出ていない。Vercel コネクタは team が見えず（`list_teams` が空）、状態は浦松の画面で確認してもらう。

## 2026-09-24 「ペットと暮らす」をサービスに見える位置へ（浦松指摘）

浦松指摘：「ペットと暮らすがサービスにでてきません」。公開後の本番で、/pet-housing はヘッダー「サービス」の補助リンクの小さな列（「多頭飼い・大型犬の住まい探し」）と、/services の4枚のカードの下の1行にしか無かった。

- [x] メニュー：`SERVICE_NAV_FEATURES` を新設し、4カテゴリの直下に見出し＋説明の1段で出す（メガメニューとスマホのアコーディオン）。補助リンクの列からは外した
- [x] 表示名を「ペットと暮らす住まい探し」に、説明「多頭飼い・大型犬の賃貸・購入と、大家さんの受入れ相談」を添える（対象の範囲を説明で示す）
- [x] /services：1行の文章を、4領域のカードと同じ体裁の案内カードに
- [x] 4カテゴリ（設計書で固定）とトップの3本柱（D-3）は変えない。ja のみ・公開フラグ off では出さない（従来どおり）
- [x] テスト：pet-housing-page（メニューの位置・表示名・/services のカード・ヘッダーの両メニューでの並び順）
- [x] 検証：vitest 114ファイル・1,652件／tsc 0／eslint error 0／ローカルの本番ビルドで画面を撮影
- [ ] PR（マージは浦松の指示後）


## 2026-10-03 人事部丸投げプランの人数加算変更

- [x] remote・既存作業状態確認、origin/mainから専用worktree作成
- [x] AI共有メモリ・料金の取得経路・Notion報酬表の重複調査
- [x] 共通税込単価3,300円・4言語表示・計算テスト更新
- [x] 関連コラム4本×4言語の原稿修正・seed再生成
- [x] Notion現行管理行作成・旧資料との区別・再取得確認
- [x] lint・型検査・関連/全テスト・build・実画面検証
- [x] コミット・PR提出用の差分確認（merge・本番反映は別途指示待ち）

**レビュー記録**
- 共通定義は税込。11名以上は55,000円＋（給与計算対象人数−10）×3,300円。基本人数帯・初期費用・採用22,000円等は維持。
- 現行の共通計算に合わせ、関連コラム4本×4言語に残る「11〜30名・31名以上個別見積り」を「11名以上」に整合。料金例15名71,500円・20名88,000円・30名121,000円。
- Notion報酬表58行を確認し現行プランの重複なし。現行管理行3ee4a1d1-bc13-81c5-99c9-cec83d286138を作成し、算定方法・備考・本文を実更新。基本月額は税抜30,000円／税込目安33,000円。旧資料37e4a1d1-bc13-8173-a685-fcf752cd0a2dには現行参照のみ追加し旧料金を保持。
- 検証：vitest130ファイル1,839件、tsc成功、eslint error0・既存warning23。column:checkはNG0（既存FAQ件数warning2）。差分チェック成功。
- 本番DB資格情報の認証エラーがあったため、使い捨てローカルPrisma DBで136本を投入しNext16.3.5本番build成功。4言語32ページ・指定10ケース×4言語のJSON-LDをHTTP検証し、料金表・日本語FAQを実画面確認。公開フラグoffは404。
- 公開用seedは136本中4本の料金部分のみ変更。Notionはコードの自動取得元ではないため、再同期で戻る経路なし。コラムは本番DB配信のため、merge・deploy後に既存管理画面/admin/columns/seed-laborの「全件」投入と実ページ・キャッシュ再確認が必要（AGENTS.md§5の手動工程）。
- 本番DB投入・merge・本番deployは未実施。別セッション「粗探し」の一次レビューは未実施。元checkoutの別作業は不変。


## 2026-10-06 非居住者の株式会社設立・銀行手続（非公開レビュー）

- [x] 添付仕様、AI共有メモリ、規程、最新mainと公開HTMLを照合
- [x] 元の未コミット変更を保護した隔離チェックアウトで実装
- [x] 会社設立・報酬額表・日本語office・翻訳済み法人保有記事・新法務記事を4言語対応
- [x] 開発時のみのサーバー側ゲート・本番404・ブランチ自動デプロイ抑止
- [x] e-Gov現行版・金融庁No.112と原稿の条文・改正日を照合
- [x] lockfile通りの依存環境：型検査、lint error 0・既存warning 23、133ファイル／1,866テスト（maxWorkers=2）
- [x] 本番build、55 HTML/RSC等・232 client JS・422 prerender HTMLの漏出なし、4言語32 PC/SP画面とofficeフォールバック
- [x] 実装commit 8f80d0f、Draft PR #469、4言語原稿・34画面・検証JSONと報告を提出（CIチェック未登録）

レビュー記録：本番DBの読み取り認証が失敗したため、未公開CMS記事の重複確認は未検証。新記事は本番404とし、公開前に再確認する。本番DB更新・マージ・公開・送金・外部連絡は行わない。


## 2026-10-06 非居住者の株式会社設立コラム公開（追加承認）

- [x] GSCは既存会社設立サービスページのzh／zh-tw／en 3本で受付完了
- [x] 本番CMSの行政書士136記事に同一記事がないことを確認
- [x] コラムのみ4言語の公開用seedへ抽出。未承認サービス／追加料金のゲート維持
- [x] 通常CMS記事ルートへ移行し、会社設立CTAと4言語構造化データURLを整合
- [ ] 本番デプロイ後に管理画面で1記事を投入、4言語・一覧・サイトマップを確認

## 2026-10-06 銀行関連サービス条件の追補（非公開）

- [x] 銀行了承・振込受領・保管期限方針・資本金のみ返還／報酬不返金を記録
- [x] 開設不成立でも88,000円・返金なし、再申請44,000円を4言語へ反映
- [x] 合計預り残高の月中最大額、2億円以下／超、翌月16,500円／33,000円とATM業務を反映
- [x] 型検査、対象3ファイル10テスト、変更対象lint、ローカル4言語8ページ確認
- [x] 金融庁No.112と法務省公式案内を再確認し、規制と払込証明の確認内容を説明
- [ ] 個別の資金の流れへの規制適用・登記資料、契約の具体的権限／集計範囲／解約等を確認
- 本番CMS・公開コラムseed・merge・deploy・GSCの追加操作は実施しない。
# 2026-10-12 Daily Columns 証跡・通知訂正

承認範囲・実装・検証・残る運用制約は [columns-proof-notice-20261012.md](columns-proof-notice-20261012.md) と `docs/reviews/columns-proof-notice-20261012/README.md` で管理する。前日Draft PR480と対象を分け、マージ・本番反映は行わない。

## 2026-10-25 物件同期 unit14（ローカル）

- [x] 指標定義版・端末・媒体公開先・期間の境界、欠測と0の分離を実装
- [x] 独立レビュー・最終回帰と差分保存（unit14、全2,496試験）
- 外部計測接続・実媒体データ取得・改善の自動実行なし。詳細はdocs/property-sync/measurement-summary.md。

## 2026-10-25 物件同期 unit15（ローカル）

- [x] 端末/母集団/計上期間/pair版と設定閾値を固定した率計算、独立レビュー
- [x] 最終回帰・差分保存（unit15、全2,533試験）
- 実業務閾値/attribution未確認。詳細はdocs/property-sync/measurement-ratio.md。

## 2026-10-25 物件同期 unit16（ローカル）

- [x] 事前計画のslotと会社/店舗/端末/掲載版を固定し、観測充足率と先頭割合を分離
- [x] 独立レビュー47件と型検査
- [x] unit16最終回帰・差分保存（全2,580試験）
- 実媒体観測・業務閾値未確認。詳細はdocs/property-sync/placement-coverage.md。

## 2026-10-25 物件同期 unit17（ローカル）

- [x] 学区年度/適用日・住所体系・範囲表完全性と未解釈/一部境界を保留する契約
- [x] 公表日のtimezoneを明示しJST/UTC境界を回帰
- [x] unit17最終レビュー・回帰・差分保存（全2,629試験）
- 実学区表/住所や既存公開表示には接続しない。詳細はdocs/property-sync/school-evidence.md。

## 2026-10-25 物件同期 unit18（ローカル）

- [x] 読取りretryの停止条件/単一予算/待機・期限・履歴を提案契約に固定
- [x] 独立指摘の二重slash pathを拒否
- [x] unit18最終レビュー・回帰・差分保存（全2,682試験）
- 送信・待機・認証更新は実行しない。詳細はdocs/property-sync/read-retry.md。

## 2026-10-25 物件同期 unit19（ローカル）

- [x] retryの開始予約・一度だけ完了・CAS/全履歴監査をprivatefileへ保存
- [x] 競合・保存応答喪失・fsync・部分書込・監査終端枠を検証、独立関連79件成功
- [x] unit19最終回帰・差分保存（全2,708試験）
- 外部readerや実送信には接続しない。詳細はdocs/property-sync/read-attempt-registry.md。

## 2026-10-25 物件同期 unit20（ローカル）

- [x] 同じ計画参照にsource/許諾/素材/容量を結合し最終再読取りと時刻で診断
- [x] 29合成試験、独立関連135件と型検査成功、重大指摘なし
- [x] unit20最終回帰・差分保存（全2,737試験）
- 実行gateを維持し全false。詳細はdocs/property-sync/plan-diagnostics.md。

## 2026-10-25 物件同期 unit21（合成デモ）

- [x] 外部入力なしの合成5ケースと期待結果、private report/manifestを生成
- [x] CLI・書込障害11試験、独立指摘のargvテストを修正し再検証/全体型検査成功
- [x] 71仕様追跡数を実ファイルから再集計し47部分/24未検証へ訂正
- [x] unit21最終回帰・最終デモ・差分保存（全2,748試験、合成5ケース期待一致）
- 実設定/許諾/媒体接続の検証ではない。詳細はdocs/property-sync/synthetic-diagnostic-demo.md。

## 2026-10-25 物件同期 unit22（ローカル受領file）

- [x] 実体・完成状態・byte長・hash・形式入口を検査。cloud参照/HTML/途中fileを保留
- [x] 22試験、独立レビューでtestmock型を修正し全体型検査/対象lint成功
- [x] unit22最終回帰（全2,770試験）・差分保存
- 実取得・完全なPDF解析・内容安全性検査は未実施。詳細はdocs/property-sync/local-artifact-check.md。

## 2026-10-25 物件同期 unit23（賃貸条件の限定照合）

- [x] 現行rule/意味設定historyとhashを固定し賃料・居室・kitchen・借家を照合
- [x] 面積希望/欠測・内部値非返却を分離、35試験/関連47試験、型/lint成功
- [x] unit23最終回帰（全2,805試験）・差分保存
- 業務値と真正性未確認、全体適合は常に未確認。詳細はdocs/property-sync/rental-field-evaluation.md。

## 2026-10-25 物件同期 unit24（保存後の依存page失効）

- [x] 通常CRUDのブラウザ追加通信依存を解消しroot sitemap/記事/学区/逆リンクを失効要求
- [x] 保存後失効失敗を503+mutationSucceededで区別し再保存を案内しない
- [x] 新規12/関連47試験、独立39試験/型検査、最終全2,817試験・差分保存
- 実cache伝播/画面/他writerは未検証。詳細はdocs/property-sync/property-publication-cache.md。

## 2026-10-25 物件同期 unit25（評価ファイル固定）

- [x] 独立lock hashで期待値/policy/harnessのbytes/hashを検査、改変時比較を無効化
- [x] 末尾slash等root経路のsymlink抜けを修正。新規20/関連42、独立20/型成功
- [x] unit25最終回帰（全2,837試験）・差分保存
- holdout隔離/評価実行/採用は未実装。横断レビューP2（保存済みmessage消失）は次unit26で修正する。

## 2026-10-25 物件同期 unit26（横断レビューP2修正）

- [x] 一覧成約handlerで保存済みmessageを保持しGET再読取、PATCH再送なし
- [x] 実page handler/API clientの4合成試験、独立4試験、型/CLI型/lint成功
- [x] 最終全2,841試験/190file、diff check・段階保存
- 未検証16仕様の着手条件をremaining-acceptance-gates.mdに整理。朝までの連続運転達成や全受入合格を意味しない。

## 2026-10-25 物件同期 unit27（再開・計測入口）

- [x] 既知CTA/相談category/20学区×3経路だけをcustom intentへ通す
- [x] 任意の英数字氏名/電話/IDの除外と既存導線を検証、対象8/独立8成功
- [x] 全体/CLI型・対象lint/diffcheck、最終全2,846試験/190file・段階保存
- GA4送信/設定変更なし。page URL全体/CRM/受任の照合は未実施。

## 2026-10-25 物件同期 unit28（媒体監査fileの耐久性）

- [x] rename/create後のdirectory同期と同一request再送の耐久性確認を共通storeへ統一
- [x] 既存throw/result/監査時刻契約を維持。新規5・関連/独立79試験、型/CLI型/lint成功
- [x] 独立レビューの文書精度指摘を修正。最終全2,851試験/190file、差分保存。実DB/媒体/本番操作なし

## 2026-10-25 物件同期 unit29（合成1物件の接続フロー）

- [x] 既存合成fixture/計画/診断/容量/監査/公開DTOを再利用し確認→模擬反映→照合を接続
- [x] 12独立ケース期待一致。新規15試験、独立25＋修正後CLI9成功
- [x] 既存CLIでunit29-workflow-finalを保存、hash/0700・0600検証、運用確認差分表を保存
- [x] 独立の軽微な証跡分類指摘を修正。最終全2,866試験/191file、型/CLI型/lint成功。元13保持・段階patch、外部実行不可

## 2026-10-25 物件同期 unit30（既存PGliteで結合検証）

- [x] unit29の媒体監査保存/読取を既存DB adapterへ接続し、模擬媒体は閉じたまま保持
- [x] SQL8項目成功、最終1物件/2媒体/監査8行。物件本体/他媒体不変、明示rollbackとcommit応答喪失を区別
- [x] 新規6/関連32/独立32＋SQL8成功、最終全2,872試験/192file。型/CLI型/lint/diffcheck成功、証跡/元13保持/段階保存。実Postgres並列接続・Supabase実接続は未検証

## 2026-10-25 物件同期 unit31（実接続準備・依存更新待ち）

- [x] 専用Postgres導入の承認範囲でdry-runを実行。既存3依存更新が対象外と判明し導入停止、版の証跡を保存
- [x] 専有clientのtransaction portを追加。COMMIT後の不明応答とcallback失敗時の確認済みrollbackを分離、再送なし
- [x] 新規8/関連15/独立15の擬似client試験、型/CLI型/対象lint成功
- [x] 最終全2,880試験/193file、失敗0・skip0。実接続未実施を明記して段階差分保存
- [x] 既存ca-certificates/readline/xzの更新承認後、実Postgres導入・独立2接続/最小権限/復旧・停止/清掃を検証（unit32で完了）

## 2026-10-25 物件同期 unit32（専用Postgres実接続）

- [x] 既存3更新の追加承認後、Postgres17.11/pg8.23.1を導入。予定外のOpenSSL共通リンク切替を旧3.6.2へ復元、既定DBを作らず公式include/lib/share参照を補完
- [x] 実行前独立指摘2件（PGOPTIONS混入/既存log清掃）を修正。負試験2項目成功
- [x] 実SQL10項目成功。1物件/2媒体/監査8行、別backendのlock待ち、切断取消、実サーバ再起動、最小role/RLSを確認
- [x] 0行清掃/DB停止/秘密・data・socket削除。最終独立レビュー追加指摘なし、清掃6パス不存在も独立確認
- [x] 最終全2,880試験/193file、型/CLI型/構文/対象lint/diffcheck成功。SQL10/負試験2は別計数。元13保持・段階差分/証跡保存


## 2026-10-25 物件同期 unit33（全Propertyスキーマ・Prisma）

- [x] 本番singletonから既存repositoryを注入可能に分離し、既存export/変換を保持
- [x] 固定時計で旧CAS版再利用等の6失敗を再現、単調版/不正日時拒否へ修正
- [x] 実schema22列/4enumを隔離DBだけへ生成適用、合成1物件/2媒体/監査9行でSQL18項目成功
- [x] 物件lock中の媒体観測保存、実Prisma2接続競合、旧版/二重要求/rollback/応答喪失、公開canary/既知語検査を確認
- [x] 独立のスキーマ抽出不備1指摘修正、最終重大指摘なし。schema hashと清掃6パス不存在を独立確認
- [x] 全2,886試験/194file、型/CLI型/対象lint成功。全体lint0error/23warning。実DB/秘密/合成行を清掃し停止
- [ ] 無条件writer/seed並行の版再利用、物件要求ID復旧、画像画素/実媒体/本番固有接続は今回範囲外
- [x] 通信遮断/資格情報なしの全体buildを実行。コンパイル/型成功、コラム静的生成のDATABASE_URL未設定で未完了と記録


## 2026-10-25 物件同期 unit34（更新版必須・物件要求ID復旧）

- [x] 無条件repo更新とseedの直upsertを除去。期待版必須、nullはcreate-only、unique競合で更新へfallbackしない
- [x] 物件ID/actor/版/正規化patch hashに結び付く要求ID記録と同一Prisma transactionで保存。proposalはlocalだけ適用
- [x] 同ID/別ID競合、途中失敗両方rollback、commit返答喪失、新接続照合、後続編集changed、公開拒否とrestartを最終実SQL11項目で確認
- [x] 1物件/2媒体/監査合計9行。初回拒否検査で停止後清掃、既存slug先行拒否を追加し第2回成功
- [x] 独立指摘の旧モードscopeとUUID表記を修正。旧SQL18回帰成功、清掃パスも独立確認
- [x] 新規17/関連23/全2,903試験195file成功。全体型・CLI型・seed型/dry-run・構文成功、全体lint0error23warning
- [ ] 本番API/本番schema適用、生成/削除要求ID、receipt保持/削除方針、通知/cache副作用の復旧は別工程
- [x] 画像差替えSQL生成の版後退を修正し、zone無しsnapshot日時互換/実生成SQL再送拒否を確認
- [x] 全体buildは通信遮断/資格情報なしでコンパイル/型後にコラム静的生成DB不足で未完了。最終追加後は型/回帰成功

## 2026-10-25 物件同期 unit35（管理編集の要求照合・ローカルAPI結合）

- [x] 既存PropertyFormを再利用する要求ID付き編集部品と注入HTTP handlerを接続。本番route/既存画面への有効化・環境flag・DB migrationは追加しない
- [x] 応答不明時は内容/期待版/要求IDを固定し、照合後の明示同ID再送のみ許可。過去保存と現在状態、公開反映を分離
- [x] 認証由来actor・payload/response検査・漏洩・二重操作を合成試験。既存SQL harnessで通信境界も通して最大10監査以内
- [x] 独立レビュー、全体回帰/型/lint、証跡・段階差分・元13保持確認

- [x] 独立3指摘を修正、最終SQL12/全2924試験198file。buildはDB未設定の静的生成で未完了。本番route/pageは未配線、再読込後復旧とcache/通知は次工程

## 2026-10-25 物件同期 unit36（保存後の公開処理復旧）

- [x] 既存公開差分判定を再利用し、opt-in local保存だけに原子的な公開処理予定を追加。本番route/旧queueは変更しない
- [x] キャッシュ更新/通知を物件再保存なしで再開。二重実行/不明応答はattemptと対象hashの確定照合で保留/復旧、実送信なし
- [x] 隔離SQLで合成1物件2媒体/監査最大10を維持し、途中失敗/並行worker/再起動/漏洩/後続編集を検証
- [x] 同隔離DBの空コラムschemaと既存一時認証で全体buildのDB依存を検証。外部通信/TCP待受なし
- [x] 独立レビュー、全体回帰/型/lint、DB清掃・差分保存・元13保持確認

- [x] native通信隔離とnc診断出力を修正。最終OS隔離build成功、公開生成物3375件canary検査。実cache/通知adapterと管理画面の再開入口は未配線

## 2026-10-25 物件同期 unit37（管理画面の公開処理再開）

- [x] 操作者/物件/要求IDに結び付く状態照合・再開APIとEditorパネルをローカル構成へ接続。保存前にIDのみ保持
- [x] 独立指摘のheld後再編集不能を修正。未解決refを保持しfresh editorの新版CASを許可
- [x] ロジック/React静的表示/部品callback、新SQL8＋旧SQL12、全2949試験201file、型/CLI型/lint0errorを確認
- [x] フォントをNext既存テスト用mockへ限定した隔離build成功。実フォント表示は未検証
- [ ] 実ブラウザDOM6ケース：ChromeのSingletonSocketがOS隔離で拒否、試験開始前に停止。別ルートへ切替しない
- [x] DB/一時認証/profile/生成build清掃、独立最終レビュー重大残件なし、元13保持と段階差分を保存
- [ ] 本番配線・DDL/権限・実cache/通知・運用条件は別承認。詳細はdocs/property-sync/admin-publication-recovery.md

## 2026-10-25 物件同期 unit38（UI実行前の隔離・清掃準備）

- [x] 前回の拒否対象を既存ログ/getconf/Chromium公式sourceと照合。Chromeは今回未起動
- [x] fixtureを実sessionStorageへ変更、再mountとページreloadの未検証を区別、6ケースの成功条件を厳密化
- [x] prepare-onlyでHTMLだけ生成。新規所有process groupの停止とpipe排出待機を制限し、不明ならprofile保持
- [x] 独立レビューのpipe無期限待機を修正、合成process lifecycle5件・型/lint確認
- [ ] 一時Chrome内部socketだけのbind/inbound許可案について本人確認後にUI試験。安全制限の自動解除なし

## 2026-10-25 物件同期 unit39（承認済み限定IPC例外の事前検査）

- [x] 本人承認・一時保留解除後、自作試験profileへ指定SingletonSocketのbind/inboundだけ追加。outbound例外なし
- [x] 事前検査初回と、本人続行指示・標準設定の新根拠に基づく1回の再確認。双方最初のUnix待受でEPERM、検査子終了/一時物不存在を確認
- [ ] Chrome起動/実DOM6ケース：事前検査未通過のため未実施。許可範囲の拡大なし、根拠付き再確認後は追加実行を停止
- [x] 独立指摘に従い、所有profile清掃とChromeの外側IPC清掃を区別する出力へ修正
- [ ] 自作filter不一致か他の強制制限かは未確定。まず読取りで切り分ける。本番・DB・外部媒体は非対象

## 2026-10-25 物件同期 unit40（停止原因の切分け・承認済みUI再開）

- [x] ソケットなしの実SBPL照合で、counted {6} が不一致、6個の文字クラス明記が対象だけ一致することを確認
- [x] 許可対象集合・bind/inbound操作を変えずに自作filterの表記を修正
- [x] 通信隔離事前検査7項目成功。Chrome起動1回は自身のsandbox初期化EPERMで停止、DOM未検証として例外拡大なし
- [x] 独立レビュー・構文/lint。所有group/profile清掃、Chrome外側IPCは未確認と区別。証跡/段階差分/元13保持を記録

## 2026-10-25 物件同期 unit41（確定保留受付の安全な整理）

- [x] 新規receiptだけに認証由来ownerを原子的に保持し、IDだけで確定保留を読取り照合。旧owner不明/不明結果/appliedは整理不可
- [x] recovery状態照合と管理部品に明示整理を追加。端末refのみ除外、DB監査保持・生編集値保存なし
- [x] 保留/喪失/他owner/他物件/旧receipt/上限/保存失敗を合成ロジック・HTTP・SSR・隔離SQL9項目で確認
- [x] 独立レビュー重大指摘なし。全2957試験/関連59/型/lint0error23既存warning/隔離build成功。清掃・段階保存。実DOMはChrome拒否で未検証を維持

## 2026-10-26 物件同期 unit42（復旧状態の因果整合・残件文書）

- [x] cache未受領なのに通知attemptありという不整合の受理を再現し、正常状態を保った最小拒否条件を確認
- [x] 共通検証器・HTTP/表示境界の安全停止を検証し、独立レビュー/回帰/型/lint
- [x] 残件文書の旧『DB未指定』『確定held整理未実装』を現状へ更新。DOM/実媒体/本番との区別を維持
- [x] 段階差分・証跡・元13変更保持を保存

## 2026-10-26 物件同期 unit43（契約資料と正規連携経路の照合）

- [x] 仕事メールの署名済み資料2件・担当者回答を読取り。契約記載/現適用/占有を分け、具体値は非公開証跡へ隔離
- [x] 公式連携機能と利用アカウントの権利を分離。未確認adapter・容量configを有効化しない
- [x] 差分の独立レビュー・秘密情報混入検査・段階保存。コード変更なしのため回帰を重複実行しない

## 2026-10-26 物件同期 unit44（公式学区表との再照合）

- [x] 文京区公式HTML1件を読取り。rowspan展開後の326行/20校が既存TSVとbyte/hash一致
- [x] 入学年度/旧町名例外/個別物件判定との違いを明記。静的データ・判定処理は変更しない
- [x] 独立読取りレビュー・段階差分保存。新しいコード変更や同じ回帰の再実行は行わない

## 2026-10-26 物件同期 unit45（本人条件の追加判定と版管理）

- [x] 確認済み条件/訂正順/未確認差分を私有入力へ分離。条件・配分は評価付きで変更する方針を記録
- [x] 既存policyへ間取り別最低面積・元掲載の更新期間・AD込み当社総額の判定を追加。旧契約互換と内部証拠分離を保持
- [x] 1LDK例の一般化・定借全域許可・配分目標による条件免除をしない
- [x] 独立レビュー・関連/全回帰・型/lint・段階保存・元13保持。実ルール/本番は未有効化

## 2026-10-26 物件同期 unit46（総額基準と限定学区例外）

- [x] 管理費別・価格は例示・報酬総額基準を新入力版へ保存。自社ページで4学区を確認し、個別物件の学区根拠と分離
- [x] 明示した総額モードだけ賃料範囲を不要とし、1LDK/2DK以上の集合・限定定借例外を既存判定へ接続
- [x] 学区根拠の再照合、別物件/source/年度/範囲外・欠測・旧互換・生情報非返却を検証
- [x] 独立レビュー・関連119/全2982回帰・型/変更lint・段階保存・元13保持。本番未適用

## 2026-10-26 物件同期 unit51（保存直前の完全source照合）

- [x] 任意expectedSourceHashを既存writerへ追加。省略時の旧request hash・receipt・ブラウザ契約は維持
- [x] 同じ行lock内でDBの22列を正規化し照合。NULL・JSONB数値精度を失わず、無効値は保留
- [x] 保存済receiptを先に復旧。同一日時編集、別hash再送、応答喪失、公開漏洩を合成試験
- [x] 独立レビューで日時範囲を修正。結合試験で既存sourceのネスト確認記録を誤って文字列処理する不具合をRED→GREENで解消
- [x] 全3096試験/205files、型/CLI型/lint、隔離SQL7工程/build成功。清掃・元13保持・差分と残件を保存
- [ ] 本番の名寄せ→実保存ルートは未接続。episode・採用・広告許諾をhashだけで承認しない

## 2026-10-26 物件同期 unit52（採用・許諾確認から更新writerへ接続）

- [x] 確認済みの参照だけを受け取る更新専用serviceを接続。物件ID/slug/statusを維持、旧storeへのfallbackなし
- [x] writerの行lock内で最新reviewを再読取りし既存検査を統合。authority/募集回/実素材の真正性は本番store実装待ちを維持
- [x] source hashとreview hashを要求へ固定し、過去receipt復旧を優先。通常編集/旧importから保護された取込を迂回できないようにする。安全な掲載終了は保持
- [x] 全3128試験/206files・型/CLI型/lint、隔離SQL7工程/build成功。独立レビューの期限と閉鎖P2をRED→GREENで修正、DB清掃
- [x] 本番readerとschema前提の未確認を明記し、元13変更・差分・証跡を保存

## 2026-10-26 物件同期 unit53（確認記録のDB readerと撤回競合）

- [x] 正本を増やさず私有review recordとauthority headの2table案を追加。公開roleは既定拒否、本番適用なし
- [x] 既存serviceへ渡せるDB readerを実装。元command復旧と現行write権限/個別review撤回を分離、根拠headを固定順でlock
- [x] 権限・募集回・rule/policy履歴・許諾・素材のscope/内容/期限を照合。外部画像の取得/実権利判定や信頼された投入経路は未実装として保留
- [x] 合成unit/実SQLで権限撤回、履歴差替え、row lock競合、読取りroleの更新禁止、応答喪失復旧を検証
- [x] 独立レビューのNULL経由撤回復活P2をRED→GREENで修正。全3165/207files、型/CLI型/lint、隔離SQL9工程/build/清掃、元13保持・段階保存

## 2026-10-26 物件同期 unit54（配信元の用途別禁止）

- [x] 広告掲載・顧客転送・サイト再配信の禁止を分離し、通常の採用/許諾記録による禁止上書きを防ぐ
- [x] 旧候補のhash/照合復旧を保持し、未検査の旧候補からの新規保存は保留
- [x] 合成メール→候補→名寄せ→保存直前の検査、独立レビュー、全回帰・型・lint、元13保持と証跡保存
- [x] 別件の送信状態訂正を私有作業記録へ保存。外部メール操作や本番変更は行わない
- [x] 独立レビューの見出し/用途混入/列挙P2をRED→GREENで修正。全3190件・隔離SQL9工程/build成功、実メール/本番変更なし

## 2026-10-26 物件同期 unit56（確認記録の登録・撤回と監査）

- [x] 管理者本人の参照要求だけを受け、サーバー側準備記録と既存根拠headで登録を検査。権限/許諾/素材根拠は自動作成しない
- [x] 不変record・review head・追記監査を同transactionへ保存し、撤回CAS・同時要求・応答喪失・期限切れ後の停止/結果照合を検証
- [x] 既存認証へ注入するHTTP境界、SQL/RLS案、独立レビュー、隔離SQL/回帰/build、元13保持と清掃
- [x] 本番適用・復旧手順と未接続箇所を具体化。本番DB/外部媒体を変更しない

- 完了: 全3,216件/208files、型/CLI型/lint、隔離SQL8工程/build。独立レビューP2（撤回中の時計逆行）を修正。元13変更保持・DB/一時資格情報/ビルド出力清掃。本番未接続。

## 2026-10-26 物件同期 unit57（確認記録の管理画面接続）

- [x] 現在headの読取り照合と既存管理者認証への接続を追加。準備記録や7根拠をクライアント入力で生成しない
- [x] 既存ローカル編集部品へ登録/撤回/照合panelを接続。要求参照だけ保持し、再表示・二重操作・失応答・別物件/本人切替を検証
- [x] 独立レビュー、全回帰/型/lint、隔離SQL/buildと清掃。実ブラウザは既存拒否により未実施と区別
- [x] 元13変更保持・差分/証跡と本番未接続の境界を保存

- 完了: 全3,249件/212files、型/CLI型/lint、隔離SQL9工程/build。独立レビュー重大指摘なし。元13変更保持・DB/一時情報/build清掃。実DOM未実施・本番route未登録を維持。

## 2026-10-27 行政書士報酬額表：海外相続の追加報酬

- [x] 既存作業を変更せず独立クローン・ブランチを用意し、最新main（9c087d1）を取得。
- [x] checkoutの`.agents/skills`不在を確認し、AGENTS.md・CLAUDE.md・士業コンプライアンス・サイト編集規程を参照。
- [x] 88,000円（税込）／人と38,500円（税込）／解約元口座を相続欄へ追加。既存55,000円／行を保持。
- [x] 日本語・英語・繁体字・簡体字とPC・SP表示、JSON-LDの算定単位を整合。
- [x] 対象30テスト、全213ファイル3,258テスト、型チェック成功。lintはerror 0（既存warning 23）。npm run build成功（480静的ページ）。ローカル本番サーバーで4言語の390pxカード・640px表を確認し横はみ出しなし。
- [ ] 別セッションで独立レビュー（親担当へ差分・証跡を引き渡す）。
- [ ] commit／push／ドラフトPRの権限と実行状況を記録。merge・本番公開は本人の指示後。

対象は公開報酬額表のみ。Notion・本番DB・認証設定・相続コラムは変更しない。

### 追加：社労士の死亡後年金手続支援（本人採用・同一改定）

- [x] 一式55,000円（税込）／1事案、返納事務のみ16,500円（税込）〜／件を4言語で追加。既存障害年金・脱退一時金等の報酬は維持。
- [x] 一式の対象・通常業務・別途費用、請求可否の個別確認、支給保証なし、行政書士業務との分離受任と重複請求なしを明示。
- [x] 一式55,000円を1事案の税込単価としてJSON-LDへ追加。16,500円〜は既存方針どおり確定額Offerにしない。
- [x] 行政書士2項目を含め対象70テスト、全214ファイル3,270テスト、型チェック成功。全lintはerror 0（既存warning 23）、追加社労士ファイルのlintはwarningも0。ゲートfalse/trueの本番build成功、falseは4言語404、trueは両報酬表8URLが200。4言語PC/SPに横はみ出しなし。
- [ ] 最終差分を親担当の別チャットレビューへ引き渡す。
- [ ] 本人の明示承認を受領。レビュー後、拒否が未実行と判明しているpushを一度だけ再試行し、ドラフトPRを作成。merge・本番公開は含まない。

一次確認：日本年金機構「年金を受けている方が亡くなったとき」（2026-04-01更新、2026-10-27参照）。料金採用は本人指示。個別の請求可否・給付額の判定や届出提出・資金移動は行わない。

## 2026-10-31 本番ビルドのGoogle Fonts取得失敗（ローカル修正のみ）

- [x] 指定Chromeプロフィールで失敗デプロイのBuild Logsと最新mainを確認。
- [x] 既存未コミット変更を保持し、e520d02を隔離コピーへ取得。
- [x] 変更前のエラーを再現し、ビルド時のGoogle Fonts取得を同梱フォントへ置換。
- [x] CJK全字種、可変ウェイト、unicode-range分割、公開ページの遅延読み込みを維持。
- [x] 使い捨てローカルDBでbuild（社労士公開フラグon/off）、型・変更ファイルlint・全3,276 tests成功。
- [x] 差分・検証結果・制限を報告。push／PR／merge／deployは実行していない。

レビュー：VercelはGoogle Fontsの2書体取得タイムアウト。現在の稼働版はfc58113（Ready）。固定版Fontsourceを同梱し、248フォントを自己配信。onの4言語12ページ200、公開HTMLの初期CSSにフォント本体なし・preloadなし、管理・facilitatorは従来どおり即時読み込み。offのbuildも外部HTTP(S)を使えないプロキシ設定で成功。全体lintは変更していないfooter-partner-banners.test.ts:39,41の既存2エラーと24警告で失敗し、今回の2変更TS/TSXはerror/warningとも0。空のローカルDBによる検証のため、本番の翻訳・記事データ表示とVercel環境自体の再buildは未検証。反映には別途本人の明示承認が必要。

## 2026-11-05 認定経営革新等支援機関の認定情報（本人承認済み・PR準備）

- [x] 公的個別ページと通知メールの認定主体・ID・第100号・認定日・期限を照合。
- [x] Mac の未コミット作業に触れず、一時クラウド checkout の最新 main で準備。
- [x] 会社概要・トップの4言語に認定情報とクリック可能な中小企業庁の個別認定ページを追加。
- [x] 法人識別子・hasCertification と llms.txt を同じ認定情報へ揃え、個人・別事務所への混入を防止。認定記録を法人 sameAs として扱わない。
- [x] 関連テスト・変更箇所lint・型検査・全テスト・build・8ページHTTP表示と差分を検証。全体lintの既存エラーと視覚確認の制限は下記に記録。
- [x] 最新mainへ適用可能なパッチと検証記録を準備。
- [x] 許可済みの GitHub 書込経路で draft PR #502 を作成。マージ・本番公開は本人確認待ち。

認定情報の記録のみ。業務範囲・成果保証・新サービスは追加しない。公的個別URLを全対象言語に必ず表示する。

検証：最終差分の全217ファイル3290テスト・関連27テスト・変更箇所lint・型検査・空の使い捨てローカルDBによる本番build（社労士公開フラグtrue）・git diff --check が成功。4言語のトップと会社概要の計8ページをHTTPで確認し、全200・公的リンク・認定主体・ID/日付・JSON-LDの分離が成功。全体lintは変更していない footer-partner-banners.test.ts の既存2エラーと24警告。視覚ブラウザ確認はこの環境のUnix socket制約で未完了。パッチ適用チェックは最新main e9e4bc6のクリーンな展開先で成功。

Mac再検証：独立cloneを最新main e9e4bc6から作成し、パッチのSHA256を照合して適用。元checkoutの13変更はファイルハッシュまで保持。全217ファイル3290テスト、型検査、変更9ファイルのlint、build、git diff --checkが成功。buildは検証用DBの接続数を2・生成ワーカーを2に制限して実施し、本番DB・認証情報は使用していない。4言語8ページ、/legal、/labor、/llms.txtの計11URLは全200で、公的リンク・認定データ・主体分離を確認。GRDXのChromeで日本語会社概要のPC表示、英語会社概要とトップの390px幅を視覚確認し、認定欄とリンクの折り返しに問題なし。空DBのため既存翻訳本文・記事・物件の本番表示は対象外。全体lintは既存2エラー・24警告のまま。

## 2026-11-08 社労士の事務所概要・FAQ整合
- [x] 最新main・承認済みの単独依頼方針と表示経路を確認する。
- [x] 事務所概要の4言語の受任条件だけを正本・描画経路で整合する。
- [x] 障害年金FAQに別制度の料金を連結する位置依存を除去する。
- [x] 4言語・既存DB値・欠損辞書の回帰テスト、型・lint・全テスト・build・表示確認を行う。
- [x] 本人から専用ブランチへのpush・PR作成・マージ・公開の明示承認を受領。検証済み変更をcommit・pushし、Draft PRのCI確認後に通常のsquash merge・自動公開を行う。本番DBは更新しない。

### レビュー・検証結果（2026-11-08）
- 専用worktreeを最新main `19b78b5` から作成し、元の作業ブランチの未コミット変更は保持した。
- 受任条件の正本と描画を共通化。旧DB値・日本語フォールバック・欠損行でも現在の条件を表示し、他の事務所情報は維持する。
- 障害年金FAQの末尾料金節連結だけを除去。料金表・他FAQ・助成金の顧問先限定・監査独立性条件は変更していない。
- 最終全テスト221ファイル・3,329件成功（追加36件）。型検査・変更ファイルlint・diff check成功。
- 全体lintは既存 `footer-partner-banners.test.ts` の `react/no-children-prop` 2件と既存warning24件。今回の変更ファイルには指摘なし。
- 全テスト再実行中、未変更の `property-sync/local-plan-store.test.ts` の競合writerテストが1回失敗。単独17件と最終全3,329件の再実行は成功した。
- コラムdry-run成功（既存warning6件）。生成された対象外preview JSONは元に戻した。
- 本番情報を使わない使い捨てローカルPostgreSQLでNext 16.3.8のproduction build成功（481ページ）。SR公開ゲートtrue/falseは既存テストで成功。
- 4言語のabout/FAQを1180px・390pxで確認。旧DB条件の非表示、横はみ出しなし、FAQの開閉3回と表示回答・JSON-LD一致を確認。公開コピーから作った検証用辞書を使用し、他項目の不足表示はfixture由来として区別した。
- 独立した読み取り専用レビューで修正を止める指摘なし。本番DB更新・merge・deployは未実施。

- 最初のcommit・push・Draft PR作成コマンドは権限審査で未実行のまま拒否された。その後、本人から「承認します。マージして公開して」と明示承認を受領。リモートbranch/PR未作成とmainが検証開始時点のままであることを確認し、承認対象の操作を一度だけ再開する。公開後は4言語の事務所概要・FAQを確認する。
