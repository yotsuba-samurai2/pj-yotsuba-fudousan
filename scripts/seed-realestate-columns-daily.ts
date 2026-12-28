/**
 * 不動産コラム 追記型シード（2026-08-22 新設）
 *
 * ■ これは「追記型」のスクリプトです。
 *   不動産コラム（luck428.com /column・business=realestate）を1本足すたびに
 *   枝番スクリプト（-p2 …… -p6）と専用の管理画面ページを新規作成する方式をやめ、
 *   このファイルの ARTICLES に1エントリ追記するだけで済む形にしたもの。
 *   枝番方式は1本あたり seed 約294行＋管理画面 約121行＝約415行の新規作成が必要だった。
 *   毎日2本の運用では1か月で -p66 まで増えるため、ここで止める。
 *
 * ■ 新しい枝番スクリプト（seed-realestate-columns-p7.ts 等）を作らないこと。
 *   管理画面も /admin/columns/seed-realestate-daily で固定。記事が増えてもページを増やさない。
 *
 * ■ 1本追加する手順
 *   1. 原稿 scripts/realestate-columns/NN-<slug>.md を書く
 *      （H1なし／「**結論（先に要点）**：」開始／H2は疑問文／FAQ4問以上／
 *        「## この記事の出典（一次情報）」節／「一般的な情報提供」の判断留保／
 *        分離受任の明示／紹介料の扱い／禁止語を使わない）
 *   2. 翻訳する言語だけ scripts/realestate-columns/{en,zh-tw,zh}/NN-<slug>.md を書く
 *      （frontmatter に title / excerpt / category。内部リンクは絶対URL。相対パスはNG）
 *   3. 下の ARTICLES に1エントリ追記する（publishedAt と category は記事ごとに持たせる）
 *   4. npx tsx scripts/seed-realestate-columns-daily.ts → 「OK: 全チェック通過」を確認
 *   5. npx tsx scripts/seed-realestate-columns-daily.ts --emit-ts
 *      → src/lib/data/realestate-columns-daily-seed.ts を再生成（忘れると管理画面に並ばない）
 *   6. PRを出す（マージは浦松の指示を受けてから）
 *   7. マージ・デプロイ後に /admin/columns/seed-realestate-daily から投入
 *
 * ■ 既存記事をここへ移管しないこと。
 *   scripts/gh-columns/06-youto-henko.md は2つのスクリプトから同一slugを生成しており、
 *   片方だけ再emitすると本文が巻き戻る事故の種になっている。同じ轍を踏まないため、
 *   ARTICLES には「このスクリプトで新規に足した記事」だけを入れる。
 *   既存の枝番スクリプトと生成物（realestate-columns{,-p2..-p6}-seed.ts）は触らない。
 *
 * 使い方:
 *   npx tsx scripts/seed-realestate-columns-daily.ts            # dry-run（scripts/realestate-columns-daily.preview.json）
 *   npx tsx scripts/seed-realestate-columns-daily.ts --emit-ts  # src/lib/data/realestate-columns-daily-seed.ts を生成
 *
 * 本番投入は /admin/columns/seed-realestate-daily（管理者セッション経由・冪等upsert）を正とする。
 * --write は用意しない（このスクリプトはDBに書き込まない）。
 */

import { readFileSync, writeFileSync } from "fs";
import { resolve } from "path";

import { AKIYA_GH_TENYO_SEED } from "../src/lib/data/akiya-gh-tenyo-seed";
import { HIKYOJUSHA_GAITAMEHO_COLUMN } from "../src/lib/data/hikyojusha-gaitameho-column-seed";
import { LEAVING_JAPAN_COLUMNS_SEED } from "../src/lib/data/leaving-japan-columns-seed";
import { REALESTATE_COLUMNS_P2_SEED } from "../src/lib/data/realestate-columns-p2-seed";
import { REALESTATE_COLUMNS_P3_SEED } from "../src/lib/data/realestate-columns-p3-seed";
import { REALESTATE_COLUMNS_P4_SEED } from "../src/lib/data/realestate-columns-p4-seed";
import { REALESTATE_COLUMNS_P5_SEED } from "../src/lib/data/realestate-columns-p5-seed";
import { REALESTATE_COLUMNS_P6_SEED } from "../src/lib/data/realestate-columns-p6-seed";
import { REALESTATE_COLUMNS_SEED } from "../src/lib/data/realestate-columns-seed";
import { SOUZOKU_JIKKA_SEED } from "../src/lib/data/souzoku-jikka-seed";
import { TAIWAN_COLUMNS_SEED } from "../src/lib/data/taiwan-columns-seed";
import { TOCHINE_YOSEKIRITSU_SEED } from "../src/lib/data/tochine-yosekiritsu-seed";

type Faq = { question: string; answer: string };

type Translation = {
  title: string;
  excerpt: string;
  content: string;
  category?: string;
  faq?: Faq[];
};

type SeedColumn = {
  business: "realestate";
  slug: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  content: string;
  status: "published";
  author: { name: string; title: string };
  keywords: string[];
  tags: string[];
  locales: string[];
  faq: Faq[];
  translations?: { en?: Translation; "zh-tw"?: Translation; zh?: Translation };
};

const AUTHOR = {
  name: "浦松 丈二",
  title: "代表取締役・宅地建物取引士（四葉不動産株式会社）",
} as const;

// 2026-10-10公開前修正稿。対象外記事の従来検査・生成内容は維持する。
// SEO規程のlocale相対リンクと、翻訳本文に対応するFAQ JSON-LDを同期する。
const REVIEWED_COLUMNS_20261010 = new Set<string>([
  "jinko-toseki-clinic-bukken-youken-kyusuihaisui",
  "chugokugo-buyer-kanri-kiyaku-shuzen-keikaku-check",
  "ninka-hoikusho-20nin-bukken-youto-engei",
  "keieikanri-zairyu-jimusho-bukken-youken-chugokugo",
  "ginou-tokutei-ginou-ryo-shukusha-bukken-menseki-shobo",
  "karaoke-box-tenpo-bukken-youto-shoubou-soon",
  "souzoku-bunke-nouka-jutaku-zokujinsei-baikyaku"
]);

function isReviewedLocaleLink(slug: string, locale: string, href: string): boolean {
  return REVIEWED_COLUMNS_20261010.has(slug) && href.startsWith(`/${locale}/`) &&
    new URL(href, "https://luck428.com").pathname.startsWith(`/${locale}/`);
}

const FORBIDDEN_WORDS = ["ワンストップ", "一括対応", "一体で", "一気通貫", "one-stop", "一站式"];

/**
 * 社会保険労務士の開業（2026-09-01）。**開業を前提にしていた検査**だけをこのフラグで切る。
 *
 * 正本は src/lib/shared/office.ts の SR_LAUNCHED（NEXT_PUBLIC_SR_LAUNCHED 由来）だが、
 * ここから import しない：
 *   - office.ts は `@/` エイリアスを使うサーバ専用モジュールで、このseedスクリプトの
 *     相対import（../src/lib/data/*）とは解決経路が違う
 *   - **CI は NEXT_PUBLIC_SR_LAUNCHED を設定していない**（.github/ 全体で0件＝2026-09-01実測）。
 *     env だけを見ると validate ジョブで常に false になり、切ったつもりが切れていない
 * そのため env があればそれを優先し、無ければ開業日（JST）で判定する。
 * 開業日は過ぎているので以後は常に true。ローカルで開業前の挙動を再現したいときだけ
 * NEXT_PUBLIC_SR_LAUNCHED を使わずに SR_LAUNCH_DATE を未来日へ差し替える。
 */
const SR_LAUNCH_DATE = "2026-09-01";
const SR_LAUNCHED =
  process.env.NEXT_PUBLIC_SR_LAUNCHED === "true" ||
  new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Tokyo" }) >= SR_LAUNCH_DATE;

/**
 * 内部リンク先（/column/<slug>）の許可リスト。
 *
 * 手で維持しない。既存の realestate 系シード生成物から実行時に集める。
 * /column は business=realestate 専用ルート（社労士は /labor/column、行政書士は /legal/column）なので、
 * business で絞ってから slug を取る。記事を1本追加するときにこのリストを触る必要はない。
 *
 * ここに並ぶのは「realestate のコラムを1本でも含む src/lib/data の生成物」。
 * 枝番スクリプトを新設しない限り増えない（増やさないのが本スクリプトの目的）。
 *
 * ■ ただしリポジトリ由来だけでは足りない（2026-08-23 追記）
 *   管理画面から直接作られてリポジトリに原稿が無い記事が本番に実在する。
 *   例: /column/inuki-bukken-keiyakumae-hokenjo は本番で200を返すが、
 *   どの seed 生成物にも定義がないためこの Set に載らない。
 *   その結果 2026-08-23 に GitHub Actions の検証が
 *   「NG: shinya-shurui-inshoku-bukken-tekihi → 不明slug inuki-bukken-keiyakumae-hokenjo」
 *   で落ちた（2026-08-22 にも同じNGが出て、そのときは記事側のリンクを
 *   差し替えて回避している。原因が消えていないので再発した）。
 *   実在するURLを弾くのは検査の誤りなので、main() で本番 sitemap 由来の
 *   /column/<slug> を union して埋める（下の fetchPublishedColumnSlugs）。
 *   これは緩和ではない。実在しない slug は今までどおり NG で落ちる。
 *
 * union するので const ではなく let。
 */
let EXISTING_COLUMN_SLUGS: Set<string> = new Set(
  [
    REALESTATE_COLUMNS_SEED,
    REALESTATE_COLUMNS_P2_SEED,
    REALESTATE_COLUMNS_P3_SEED,
    REALESTATE_COLUMNS_P4_SEED,
    REALESTATE_COLUMNS_P5_SEED,
    REALESTATE_COLUMNS_P6_SEED,
    SOUZOKU_JIKKA_SEED,
    AKIYA_GH_TENYO_SEED,
    TOCHINE_YOSEKIRITSU_SEED,
    LEAVING_JAPAN_COLUMNS_SEED,
    TAIWAN_COLUMNS_SEED,
    HIKYOJUSHA_GAITAMEHO_COLUMN,
  ]
    .flat()
    .filter((c) => c.business === "realestate")
    .map((c) => c.slug),
);

const SITEMAP_URL = "https://luck428.com/sitemap.xml";
const SITEMAP_TIMEOUT_MS = 15_000;

/**
 * 他士業ルートに実在する slug（slug → その士業のルート接頭辞）。
 *
 * 用途は「NGメッセージに理由を添える」ことだけ。許可リストには入れない。
 * /column は business=realestate 専用ルートなので、行政書士・社労士の記事へ
 * /column/<slug> でリンクしたものは今までどおり NG で落とす（緩和しない）。
 *
 * 2026-08-24 の Daily Columns はこれで落ちた。slug は実在するのに
 * ルート接頭辞だけ間違っている、というのは NG 文面からは読み取れなかった。
 */
let OTHER_BUSINESS_COLUMN_SLUGS: Map<string, { prefix: string; label: string }> = new Map();

/** sitemap から拾う他士業ルート（/column は realestate 専用なのでここには入れない）。 */
const OTHER_BUSINESS_ROUTES = [
  { prefix: "/legal/column", label: "行政書士側" },
  { prefix: "/labor/column", label: "社労士側" },
] as const;

type PublishedSlugs = {
  /** 許可リストに union する realestate の slug。 */
  realestate: string[];
  /** ヒント専用。他士業ルートに実在する slug → そのルート接頭辞。 */
  other: Map<string, { prefix: string; label: string }>;
};

/**
 * 本番 sitemap に実在する /column/<slug> を集める。
 *
 * 拾うのは日本語の実体URL（`<loc>https://luck428.com/column/<slug></loc>`）だけ。
 * - ロケール接頭辞つき（/en/column/ /zh-tw/column/ /zh/column/）は拾わない。
 *   記事本文の内部リンクは日本語URLで書く決まりなので、許可リストに入れる意味がない。
 * - 他士業の /legal/column/ /labor/column/ は許可リストには入れない
 *   （/column は business=realestate 専用ルート）。ただし「slug は実在するが
 *   ルート接頭辞が別士業」という取り違えを NG 文面で言い当てるために、
 *   別枠（other）で集めて返す。許可リストが緩むわけではない。
 * - `<xhtml:link rel="alternate" href="…">` は `<loc>` ではないので、この正規表現には入らない。
 *
 * 取得に失敗しても検証は止めない。sitemap が引けないのは記事の不備ではないので
 * NG ではなく WARN を出し、リポジトリ由来の許可リストだけで続行する
 * （実在しない slug はその場合も NG のまま落ちる）。
 *
 * @returns realestate= 許可リストに union する slug、other= 他士業ルートに実在する
 *   slug の対応表（ヒント専用、許可リストには入れない）。取得できなかったときは null。
 */
async function fetchPublishedColumnSlugs(): Promise<PublishedSlugs | null> {
  let res: Response;
  try {
    res = await fetch(SITEMAP_URL, { signal: AbortSignal.timeout(SITEMAP_TIMEOUT_MS) });
  } catch (e) {
    const reason = e instanceof Error ? `${e.name}: ${e.message}` : String(e);
    console.log(`WARN: sitemap を取得できませんでした（${reason}）。リポジトリ由来の許可リストだけで検証を続行します。`);
    return null;
  }
  if (!res.ok) {
    console.log(`WARN: sitemap の取得に失敗（HTTP ${res.status}）。リポジトリ由来の許可リストだけで検証を続行します。`);
    return null;
  }
  let xml: string;
  try {
    xml = await res.text();
  } catch (e) {
    const reason = e instanceof Error ? `${e.name}: ${e.message}` : String(e);
    console.log(`WARN: sitemap の読み出しに失敗（${reason}）。リポジトリ由来の許可リストだけで検証を続行します。`);
    return null;
  }
  const re = /<loc>https:\/\/luck428\.com\/column\/([a-z0-9-]+)<\/loc>/g;
  const realestate = [...xml.matchAll(re)].map((m) => m[1]);

  // 他士業ルートは許可リストではなくヒント用に集める（用途の違いは上の宣言のコメント参照）。
  const other = new Map<string, { prefix: string; label: string }>();
  for (const route of OTHER_BUSINESS_ROUTES) {
    const rx = new RegExp(
      `<loc>https://luck428\\.com${route.prefix.replace(/\//g, "\\/")}/([a-z0-9-]+)</loc>`,
      "g",
    );
    for (const m of xml.matchAll(rx)) {
      if (!other.has(m[1])) other.set(m[1], route);
    }
  }
  return { realestate, other };
}

type ArticleSpec = {
  /** scripts/realestate-columns/ 配下のファイル名（翻訳も同名で {en,zh-tw,zh}/ 配下に置く） */
  file: string;
  slug: string;
  title: string;
  /** 記事ごとの公開日（YYYY-MM-DD）。バッチ共通の定数にしない */
  publishedAt: string;
  /** 記事ごとのカテゴリ。バッチ共通の定数にしない */
  category: string;
  excerpt: string;
  keywords: string[];
  tags: string[];
  locales: string[];
  localesWithTranslations?: Array<"zh" | "zh-tw" | "en">;
  /** 本文に必ず出す送出先（/office など）。全件の存在を verify で確認する */
  hubLinks: string[];
};

/**
 * 追記していく配列。ここに1エントリ足すのが「1本追加する」の実体。
 *
 * テンプレート（コピーして使う）:
 *   {
 *     file: "12-<slug>.md",
 *     slug: "<slug>",
 *     title: "……",
 *     publishedAt: "2026-08-23",
 *     category: "投資・事業用不動産",
 *     excerpt: "……",
 *     keywords: ["……"],
 *     tags: ["……"],
 *     locales: ["ja"],
 *     localesWithTranslations: [],
 *     hubLinks: ["/toushi"],
 *   },
 */
const ARTICLES: ArticleSpec[] = [
  {
    file: "12-clinic-bukken-youto-chiiki-kaisetsu-todokede.md",
    slug: "clinic-bukken-youto-chiiki-kaisetsu-todokede",
    title: "クリニックの物件は、契約前に何を確認するのか──用途地域・用途変更・開設届の順番",
    publishedAt: "2026-08-22",
    category: "投資・事業用不動産",
    excerpt:
      "診療所は用途地域の制限では13地域すべてで建てられます。物件で詰まるのは用途地域ではなく、有床か無床か、用途変更の確認申請の要否、消防用設備の現況、そして開設者が個人か医療法人か。東京都文京区の宅地建物取引士兼行政書士が、契約前に確認できることを条文と自治体の案内から順に整理します。",
    keywords: [
      "クリニック 物件",
      "診療所 用途地域",
      "診療所 用途変更 確認申請",
      "診療所開設届",
      "医療法人 診療所 開設許可",
    ],
    tags: ["事業用不動産", "許認可", "用途地域", "消防法"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "13-souzoku-shakuchi-jinushi-shodaku-baikyaku.md",
    slug: "souzoku-shakuchi-jinushi-shodaku-baikyaku",
    title: "相続した家が借地だった──地主の承諾がいる場面・いらない場面と、売るときの順番",
    publishedAt: "2026-08-22",
    category: "相続",
    excerpt:
      "相続で借地上の建物を引き継ぐこと自体に、地主の承諾は要りません。承諾が要るのは売るときです。旧法と新法の分かれ目、建物の登記が対抗力の土台になること、売る前に集める書類まで、東京都文京区の宅地建物取引士兼行政書士が条文から整理します。",
    keywords: [
      "借地権 相続",
      "借地 地主 承諾",
      "借地権 売却",
      "借地非訟 承諾に代わる許可",
      "旧借地法 借地借家法 違い",
    ],
    tags: ["相続", "借地権", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "14-unsou-eigyosho-shako-bukken-yoken.md",
    slug: "unsou-eigyosho-shako-bukken-yoken",
    title: "運送業を始めるなら、営業所と車庫の物件はどこを見て選ぶか",
    publishedAt: "2026-08-23",
    category: "投資・事業用不動産",
    excerpt:
      "運送業（緑ナンバー）の物件で詰まるのは用途地域ではありません。営業所と車庫が市街化調整区域でないか、両者の直線距離が公示の範囲内か、車庫が全車両を収容でき前面道路が通れる幅員か、休憩施設を営業所か車庫に併設できるか。東京都文京区の宅地建物取引士兼行政書士が、契約前に確認できることを条文と公示から順に整理します。",
    keywords: [
      "運送業 物件",
      "一般貨物 営業所 車庫",
      "運送業 車庫 要件",
      "営業所 車庫 距離",
      "運送業 市街化調整区域",
    ],
    tags: ["事業用不動産", "許認可", "運送業", "市街化調整区域"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "15-souzoku-nochi-baikyaku-kashidashi-nagare.md",
    slug: "souzoku-nochi-baikyaku-kashidashi-nagare",
    title: "相続した農地を売る・貸すときに最初に確認すること",
    publishedAt: "2026-08-23",
    category: "相続",
    excerpt:
      "相続した農地は、売る・貸す前に「農地のままか、宅地などに転用するか」で手続きが分かれます。農地のまま耕作目的で売買・貸借するには農業委員会の許可（農地法第3条）、転用して売るには都道府県知事等の許可（第4条・第5条）が要り、市街化区域内なら届出で足ります。東京都文京区の宅地建物取引士兼行政書士が、契約前に確認できることを条文と農林水産省の資料から順に整理します。",
    keywords: [
      "農地 相続 売却",
      "農地 貸す 農業委員会",
      "農地法 3条 4条 5条",
      "農地 転用 市街化区域 届出",
      "相続 農地 3条の3 届出",
    ],
    tags: ["相続", "農地", "農地法", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "16-chugokugo-buyer-juyojiko-check-toushi-bukken.md",
    slug: "chugokugo-buyer-juyojiko-check-toushi-bukken",
    title: "中国語圏の買主に日本の収益物件を紹介する前に読む重要事項説明の要点",
    publishedAt: "2026-08-23",
    category: "投資・事業用不動産",
    excerpt:
      "日本の収益物件を中国語圏の買主に紹介する前に読むべきは、宅地建物取引業法第35条の重要事項説明です。登記された権利・法令上の制限・私道負担・供給施設が並び、非居住者が買主になるときは外為法の報告と税務の確認が先に重なります。東京都文京区の宅地建物取引士兼行政書士が、買主側デューデリの観点を条文と公的資料から整理します。",
    keywords: [
      "重要事項説明 宅建業法35条",
      "収益物件 買主 デューデリ",
      "非居住者 不動産 外為法 報告",
      "非居住者 賃料 源泉徴収",
      "中国語圏 買主 日本 不動産",
    ],
    tags: ["投資・事業用不動産", "重要事項説明", "非居住者", "外為法"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi"],
  },
  {
    file: "17-hoiku-shoukibo-bukken-youto-chiiki.md",
    slug: "hoiku-shoukibo-bukken-youto-chiiki",
    title: "小規模保育事業の物件を貸す・探すとき、用途地域と面積で何を確認するのか",
    publishedAt: "2026-08-24",
    category: "投資・事業用不動産",
    excerpt:
      "小規模保育の物件は用途地域では詰まりません。保育所は最も厳しい第一種低層住居専用地域でも建てられます。詰まるのは居室の面積（満2歳未満は1人3.3㎡、満2歳以上は1人1.98㎡）、用途変更の確認申請の要否、消防用設備、2階以上の避難の4点。東京都文京区の宅地建物取引士兼行政書士が、契約前に確認できることを条文と省令から順に整理します。",
    keywords: [
      "小規模保育 物件",
      "保育所 用途地域",
      "保育所 用途変更 確認申請",
      "小規模保育 面積 基準",
      "保育所 消防設備",
    ],
    tags: ["事業用不動産", "許認可", "用途地域", "保育"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "18-souzoku-saikenchiku-fuka-baikyaku.md",
    slug: "souzoku-saikenchiku-fuka-baikyaku",
    title: "相続した再建築不可の物件は、売る前に何を確かめるのか",
    publishedAt: "2026-08-24",
    category: "相続",
    excerpt:
      "相続した再建築不可の物件は、まず接道を確かめます。建築基準法第43条は敷地が道路に2m以上接することを求め、幅員4m未満のみなし道路（2項道路）ではセットバックが要ります。接道が足りなくても、隣地の買い増しや第43条第2項の認定・許可という道があります。東京都文京区の宅地建物取引士兼行政書士が、売る前に確認できることを条文から整理します。",
    keywords: [
      "再建築不可 相続 売却",
      "接道義務 建築基準法 43条",
      "43条2項 認定 許可 建築審査会",
      "2項道路 セットバック",
      "無道路地 評価 財産評価基本通達",
    ],
    tags: ["相続", "再建築不可", "接道義務", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "19-chuka-souzoku-akiya-shodo-genchi.md",
    slug: "chuka-souzoku-akiya-shodo-genchi",
    title: "中華圏の相続人が日本の空き家を相続したとき、不動産会社が最初にできることは何か",
    publishedAt: "2026-08-24",
    category: "相続",
    excerpt:
      "中華圏の相続人が日本の空き家を相続したとき、不動産会社が相続直後にできるのは現地確認・査定・維持管理・売却準備の4つです。日本にいなくても現地を見て査定を出せ、相続登記や遺産分割の前でも並行できます。東京都文京区の宅地建物取引士兼行政書士が、不動産会社の範囲と他士業に振る境目を条文から整理します。",
    keywords: [
      "海外 相続人 日本 空き家",
      "相続登記 義務化 3年 不動産登記法",
      "空き家 固定資産税 住宅用地特例",
      "管理不全空家 特定空家 勧告",
      "在外相続人 署名証明 印鑑証明",
    ],
    tags: ["相続", "空き家", "中国語圏", "非居住者"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "20-biyoshitsu-riyojo-bukken-hokenjo-todokede.md",
    slug: "biyoshitsu-riyojo-bukken-hokenjo-todokede",
    title: "美容室・理容所を開くための物件は何を確認する？──保健所の構造設備基準と用途地域",
    publishedAt: "2026-08-25",
    category: "投資・事業用不動産",
    excerpt:
      "美容室・理容所の物件で保健所が見るのは、作業場と待合を明確に区分できるか、洗場・消毒・採光照明換気が整うかの2点です。飲食店やクリニックと違い、美容院・理髪店は建築基準法の用途地域制限を受けます。開設届はあらかじめ出し、構造設備の検査・確認を受けてからでなければ使えません。東京都文京区の宅地建物取引士兼行政書士が、契約前に確認できることを条文と厚生労働省の要領から整理します。",
    keywords: [
      "美容室 物件 保健所",
      "美容所 構造設備基準",
      "理容所 開設届",
      "美容院 用途地域 兼用住宅",
      "美容所 検査確認 使用",
    ],
    tags: ["事業用不動産", "許認可", "用途地域", "美容師法"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "21-souzoku-kyutaishin-mansion-baikyaku.md",
    slug: "souzoku-kyutaishin-mansion-baikyaku",
    title: "相続した旧耐震マンションは売れる？──新耐震基準と買主の住宅ローンの壁",
    publishedAt: "2026-08-25",
    category: "相続",
    excerpt:
      "相続した旧耐震マンションは売れます。境目は1981年6月1日で、この日以降に建築確認を受けた建物が新耐震です。売却の鍵は買主が住宅ローンを組めるか。買主の住宅ローン控除は登記簿上の建築日付が昭和57年1月1日以降かで変わり、旧耐震では耐震基準適合証明が要りますが区分マンションでは取得が難しいことが多い点まで、東京都文京区の宅地建物取引士兼行政書士が条文と国税庁の資料から整理します。",
    keywords: [
      "旧耐震 マンション 相続 売却",
      "新耐震基準 1981年6月1日",
      "耐震基準適合証明書 住宅ローン控除",
      "空き家 3000万円控除 区分所有 対象外",
      "旧耐震 住宅ローン 買主",
    ],
    tags: ["相続", "旧耐震", "マンション", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "22-doubutsu-toriatsukai-bukken-youken.md",
    slug: "doubutsu-toriatsukai-bukken-youken",
    title: "トリミング・ペットショップの物件、開業前に何を確認する？──第一種動物取扱業の飼養施設と物件の条件",
    publishedAt: "2026-08-26",
    category: "投資・事業用不動産",
    excerpt:
      "トリミングサロン・ペットショップの物件で先に詰まるのは、飼養施設の基準（ケージ・洗浄・消毒・換気・排水）を満たせるか、臭気・鳴き声で近隣とぶつからないか、賃貸借契約で「動物の飼養」が禁じられていないかの3点です。第一種動物取扱業の登録は事業所ごとで、物件が飼養施設の基準を満たせることが前提。東京都文京区の宅地建物取引士兼行政書士が、動物の愛護及び管理に関する法律の条文と環境省・自治体の案内から、契約前に確認できることを整理します。",
    keywords: [
      "トリミングサロン 物件",
      "ペットショップ 開業 物件",
      "第一種動物取扱業 登録 飼養施設",
      "動物取扱業 ケージ 数値規制",
      "動物取扱業 用途地域 賃貸",
    ],
    tags: ["事業用不動産", "許認可", "動物取扱業", "用途地域"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "23-sakoju-bukken-youken-toroku.md",
    slug: "sakoju-bukken-youken-toroku",
    title: "サ高住にできる物件の条件は？各戸25㎡・バリアフリーの実際──高齢者住まい法の登録基準",
    publishedAt: "2026-08-26",
    category: "投資・事業用不動産",
    excerpt:
      "サービス付き高齢者向け住宅（サ高住）として登録できる物件の骨格は、各戸原則25㎡以上（共用部分が十分なら18㎡以上）、各戸または共用部分の台所・便所・洗面・浴室・収納、廊下幅・段差・手すりのバリアフリー、少なくとも安否確認と生活相談の提供の4つです。既存建物でも満たせますが、床面積と共用設備の作りで可否が決まります。東京都文京区の宅地建物取引士兼行政書士が、高齢者の居住の安定確保に関する法律と国交省・厚労省の案内から物件条件を整理します。",
    keywords: [
      "サ高住 物件 条件",
      "サービス付き高齢者向け住宅 登録基準",
      "サ高住 25㎡ 18㎡ 床面積",
      "サ高住 バリアフリー 既存建物 改修",
      "高齢者住まい法 登録",
    ],
    tags: ["事業用不動産", "許認可", "サ高住", "バリアフリー"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "24-houkago-day-bukken-youto-chiiki-1kai.md",
    slug: "houkago-day-bukken-youto-chiiki-1kai",
    title: "放課後等デイサービスの物件は、用途地域・1階・面積・採光で決まる",
    publishedAt: "2026-08-27",
    category: "投資・事業用不動産",
    excerpt:
      "放課後等デイサービスに使える物件は、用途地域（工業専用地域では児童福祉施設等を建てられず、それ以外の12地域は原則可）、指導訓練室と面積、避難（児童の活動室を2階以上に置くなら要確認）、消防（消防法施行令別表第一(6)項ロ・ハ）、耐震の5点で決まります。東京都文京区の宅地建物取引士兼行政書士が、貸主・借主が物件を選ぶ段階で確認できる適合条件を条文と自治体の運用から整理します。",
    keywords: [
      "放課後等デイサービス 物件",
      "児童発達支援 用途地域",
      "放課後等デイ 訓練室 面積",
      "放課後等デイ 用途変更 確認申請",
      "児童福祉施設等 消防 (6)項ロ",
    ],
    tags: ["事業用不動産", "許認可", "用途地域", "障害福祉"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "25-souzoku-akiya-kaitai-koyatsuki-dochira.md",
    slug: "souzoku-akiya-kaitai-koyatsuki-dochira",
    title: "相続した空き家は、解体して更地で売るか古家付き土地で売るか",
    publishedAt: "2026-08-27",
    category: "相続",
    excerpt:
      "相続した空き家を「解体して更地」で売るか「古家付き土地（現況）」で売るかは、解体費と更地後に上がる固定資産税、買主層、契約不適合責任と解体費の負担、空き家3000万円特別控除（租税特別措置法35条3項）の適用のさせ方で決まります。控除は令和6年から買主が引渡し後に除却する形でも使える余地があり、解体のタイミングが手取りを左右します。東京都文京区の宅地建物取引士兼行政書士が売り方の比較を整理します。",
    keywords: [
      "相続 空き家 解体 更地",
      "古家付き土地 売却",
      "空き家 3000万円 特別控除",
      "更地 固定資産税 住宅用地特例",
      "契約不適合責任 現況渡し",
    ],
    tags: ["相続", "空き家", "売却", "税制特例"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "26-yakkyoku-bukken-youken-kozo-setsubi.md",
    slug: "yakkyoku-bukken-youken-kozo-setsubi",
    title: "調剤薬局を開くための物件は何が必要？──用途地域と構造設備基準（面積・調剤室・清潔区域）の確認点",
    publishedAt: "2026-08-28",
    category: "投資・事業用不動産",
    excerpt:
      "調剤薬局の物件で先に効くのは、①用途地域（薬局は「店舗」扱いで、診療所と違い用途地域の制限を受ける）②薬局等構造設備規則が求める面積おおむね19.8㎡以上・調剤室6.6㎡以上・清潔な区画、の2点です。医療モールやクリニック併設なら処方箋の応需と動線も見ます。東京都文京区の宅地建物取引士兼行政書士が、契約前に確認できることを薬機法と構造設備規則の条文から整理します。",
    keywords: [
      "調剤薬局 物件",
      "薬局開設許可 構造設備規則",
      "薬局 調剤室 6.6平方メートル",
      "薬局 用途地域 店舗",
      "医療モール 薬局 併設",
    ],
    tags: ["事業用不動産", "許認可", "用途地域", "薬機法"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "27-kanka-bunkatsu-fudosan-baikyaku-nagare.md",
    slug: "kanka-bunkatsu-fudosan-baikyaku-nagare",
    title: "相続した不動産を換価分割で売る流れは？──名義・登記・譲渡税の按分まで",
    publishedAt: "2026-08-28",
    category: "相続",
    excerpt:
      "相続した不動産を「売って現金で分ける」のが換価分割です。代表者名義で登記して売る場合でも、換価のための便宜で代金を協議どおりに分けるなら贈与税は問題にならず（国税庁の質疑応答事例）、売却益にかかる譲渡所得税は各相続人が持分に応じて申告します。相続登記は2024年4月1日から義務化され、売る前提でも避けて通れません。東京都文京区の宅地建物取引士兼行政書士が、民法・所得税法・不動産登記法の条文から実務の順序を整理します。",
    keywords: [
      "換価分割 不動産 売却",
      "換価分割 代表者名義 贈与税",
      "換価分割 譲渡所得税 按分",
      "相続登記 義務化 3年 売却",
      "現物分割 代償分割 換価分割 違い",
    ],
    tags: ["相続", "換価分割", "譲渡所得税", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "28-shinkyu-seikotsuin-bukken-youto-hokenjo-todokede.md",
    slug: "shinkyu-seikotsuin-bukken-youto-hokenjo-todokede",
    title: "鍼灸院・整骨院の物件を探すとき、用途地域と保健所の開設届で何を確認する？",
    publishedAt: "2026-08-29",
    category: "投資・事業用不動産",
    excerpt:
      "鍼灸院・整骨院（あはき・柔整の施術所）の物件で先に効くのは、①用途地域（施術所は診療所と違い「サービス業を営む店舗」に準じて扱われるのが一般的で、用途地域の制限を受ける）②施術所の構造設備基準（専用施術室6.6㎡以上・待合室3.3㎡以上・換気・消毒設備）を満たせるか、の2点です。開設届は「開設後10日以内」に施術者本人が保健所へ出すもので、届出書類の作成は行政書士が承ります。東京都文京区の宅地建物取引士兼行政書士が、契約前に確認できることをあはき法・柔道整復師法の条文と省令から整理します。",
    keywords: [
      "鍼灸院 物件",
      "整骨院 接骨院 開業 物件",
      "施術所 構造設備基準 6.6平方メートル",
      "施術所 用途地域 サービス業を営む店舗",
      "あはき法 柔道整復師法 施術所 届出 10日以内",
    ],
    tags: ["事業用不動産", "許認可", "用途地域", "施術所"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "29-taiwan-senmonka-nihon-fudosan-touki-kenrisho-chigai.md",
    slug: "taiwan-senmonka-nihon-fudosan-touki-kenrisho-chigai",
    title: "台湾の専門家が日本の不動産取引で戸惑う登記と権利証の違いはどこ？",
    publishedAt: "2026-08-29",
    category: "相続",
    excerpt:
      "台湾の「權狀（権利証）」と日本の「登記識別情報」は、どちらも所有者の本人性を示す道具ですが性格が違います。日本は2004年の不動産登記法改正で紙の権利証（登記済証）を廃止し、英数字12桁の登記識別情報に切り替えました。所有権を公示する正本は登記簿で、権利証や識別情報を失っても事前通知や資格者代理人の本人確認情報で売れます。所有権移転登記を代理できるのは日本では司法書士で、台湾の地政士は代理できません。東京都文京区の宅地建物取引士兼行政書士が、専門家間の前提知識として条文から整理します。",
    keywords: [
      "台湾 地政士 日本 不動産 登記",
      "登記識別情報 登記済証 権利証 廃止",
      "権利証 なくても 売れる 事前通知",
      "司法書士 登記申請 代理 地政士",
      "台湾 相続人 日本 不動産 相続登記",
    ],
    tags: ["相続", "登記", "非居住者", "中国語圏"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "30-gakudou-houkago-jido-club-bukken-youken.md",
    slug: "gakudou-houkago-jido-club-bukken-youken",
    title: "放課後児童クラブ（学童保育）に使える物件は？用途地域と面積・避難の目安",
    publishedAt: "2026-08-30",
    category: "投資・事業用不動産",
    excerpt:
      "放課後児童クラブ（学童保育＝放課後児童健全育成事業）に使える物件は、用途地域（工業専用地域では児童福祉施設等を建てられず、それ以外の12地域は原則可）、専用区画の面積（放課後児童健全育成事業の設備及び運営に関する基準〈平成26年厚生労働省令第63号〉第9条＝児童1人おおむね1.65㎡以上・静養区画を含む）、避難、消防、耐震の5点で決まります。放課後等デイサービスとは別制度です。東京都文京区の宅地建物取引士兼行政書士が、契約前に確認できることを条文と省令から整理します。",
    keywords: [
      "放課後児童クラブ 物件",
      "学童保育 物件 用途地域",
      "放課後児童健全育成事業 面積 1.65平方メートル",
      "学童 届出 市町村 34条の8",
      "放課後児童クラブ 放課後等デイ 違い",
    ],
    tags: ["事業用不動産", "許認可", "用途地域", "学童保育"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "31-chousei-kuiki-souzoku-tochi-baikyaku.md",
    slug: "chousei-kuiki-souzoku-tochi-baikyaku",
    title: "相続した市街化調整区域の土地は売れる？既存宅地・開発許可の見分け方",
    publishedAt: "2026-08-30",
    category: "相続",
    excerpt:
      "相続した市街化調整区域の土地は、売ること自体はできます。所有権の移転に開発許可は要りません。価格を左右するのは「買主がそこに建てられるか」です。かつての既存宅地制度は2001年に廃止されており、建て替え可否は今は条例区域（都市計画法34条11号）や個別の開発許可（29条）・建築許可（43条）で決まります。東京都文京区の宅地建物取引士兼行政書士が、売る前に確認できることを条文と自治体の運用から整理します。",
    keywords: [
      "市街化調整区域 相続 売却",
      "既存宅地 廃止 2001年",
      "都市計画法 34条 43条 建築許可",
      "市街化調整区域 開発許可 29条",
      "調整区域 土地 査定 建て替え",
    ],
    tags: ["相続", "市街化調整区域", "都市計画法", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "32-jidosha-tokutei-seibi-ninsho-koujou-bukken-youken.md",
    slug: "jidosha-tokutei-seibi-ninsho-koujou-bukken-youken",
    title: "自動車整備工場（特定整備の認証工場）に使える物件の要件は？──面積・天井高・用途地域",
    publishedAt: "2026-08-31",
    category: "投資・事業用不動産",
    excerpt:
      "特定整備の認証工場（道路運送車両法第78条）に使える物件は、①用途地域で自動車修理工場を建てられる区域か②認証基準（第80条）の車両整備作業場・点検作業場が取れる広さと天井高か③リフト作業に耐える床と前面道路か、の3点で決まります。認証基準の作業場と用途地域の作業場床面積は別の物差しで、準工業・工業系が向くのはこのため。東京都文京区の宅地建物取引士兼行政書士が、契約前に確認できることを道路運送車両法・建築基準法の条文から整理します。",
    keywords: [
      "自動車整備工場 物件",
      "特定整備 認証工場 要件",
      "認証工場 作業場 面積 天井高",
      "自動車修理工場 用途地域 建築基準法",
      "認証工場 指定工場 民間車検場 違い",
    ],
    tags: ["事業用不動産", "許認可", "用途地域", "自動車整備"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "33-baibai-keiyaku-teppukin-loan-tokuyaku-chugokugo-buyer.md",
    slug: "baibai-keiyaku-teppukin-loan-tokuyaku-chugokugo-buyer",
    title: "中国語圏の買主が日本の売買契約で誤解しやすい条項（手付・ローン特約・契約不適合）は？",
    publishedAt: "2026-08-31",
    category: "投資・事業用不動産",
    excerpt:
      "中国語圏の買主が日本の売買契約でつまずきやすいのは、①手付が中国の「定金」と役割が違うこと（民法第557条＝解約手付）②ローン特約で契約が無条件に白紙へ戻る仕組み③契約不適合責任を「知った時から1年以内の通知」で行使する期間（民法第566条）、の3つです。東京都文京区の宅地建物取引士兼行政書士が、中国の商習慣との違いをふまえ、契約書と重要事項説明書のどの条項を先に読むかを条文から整理します。",
    keywords: [
      "日本 不動産 売買契約 手付 定金 違い",
      "ローン特約 融資利用の特約 白紙解除",
      "契約不適合責任 民法566条 1年 通知",
      "宅建業法 35条 37条 重要事項説明",
      "中国語圏 買主 非居住者 売買契約",
    ],
    tags: ["投資・事業用不動産", "売買契約", "非居住者", "中国語圏"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi"],
  },
  {
    file: "34-inshokuten-skeleton-bukken-haiki-grease.md",
    slug: "inshokuten-skeleton-bukken-haiki-grease",
    title: "スケルトン物件で飲食店を開くとき、排気・グリストラップ・防火で物件選びはどこまで決まるか",
    publishedAt: "2026-09-02",
    category: "投資・事業用不動産",
    excerpt:
      "スケルトン（内装なし）物件で飲食店を開けるかは、契約前の4点でほぼ決まります。①用途地域（第一種低層住居専用地域・工業専用地域では原則不可）②排気ダクトを外壁・屋上まで通せる経路と貸主の許可③グリストラップを後付けできる給排水の素地④防火区画・スプリンクラー・避難経路が階数と面積で成立するか。東京都文京区の宅地建物取引士兼行政書士が、契約前に確認できることを食品衛生法・建築基準法・消防法・風営法の条文から順に整理します。",
    keywords: [
      "スケルトン物件 飲食店",
      "飲食店 排気ダクト 物件",
      "グリストラップ 後付け",
      "飲食店 用途地域 工業専用地域",
      "深夜酒類提供飲食店営業 届出",
    ],
    tags: ["事業用不動産", "許認可", "用途地域", "消防法"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi"],
  },
  {
    file: "35-souzoku-kyoyu-fudosan-uru-doui.md",
    slug: "souzoku-kyoyu-fudosan-uru-doui",
    title: "相続した共有の不動産を売る——全員の同意が要る場面と、自分の持分だけを売る場合の実務",
    publishedAt: "2026-09-02",
    category: "相続",
    excerpt:
      "相続した共有の不動産を「まるごと」売るには共有者全員の同意が要ります（民法第251条第1項）。一方、自分の持分だけなら他の共有者の同意なしに第三者へ売れますが、使い道が限られるため価格が下がりやすく買主も限られます。話し合いがまとまらないときは共有物分割（民法第256条・第258条）に進み、争いになれば弁護士へ。売る前提として相続登記（2024年4月から義務）を先に済ませます。東京都文京区の宅地建物取引士兼行政書士が条文から整理します。",
    keywords: [
      "共有 不動産 売却",
      "共有持分 売却",
      "共有物分割 民法258条",
      "相続 共有 全員同意",
      "相続登記 義務化 2024",
    ],
    tags: ["相続", "共有", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "36-homon-kango-station-bukken-youken.md",
    slug: "homon-kango-station-bukken-youken",
    title: "訪問看護ステーションを開くとき、物件にはどんな条件が要りますか──専用の事務室・感染予防・用途地域",
    publishedAt: "2026-09-03",
    category: "投資・事業用不動産",
    excerpt:
      "訪問看護ステーションの物件で法令がまず求めるのは、専用の事務室と、訪問看護の提供に必要な設備・備品の2つです（指定居宅サービス等基準〈平成11年厚生省令第37号〉第62条）。利用者宅へ出向くため居室は要らず、用途地域も訪問介護・看護の事務所は技術的助言（国住街第107号・平成27年11月13日）で「老人福祉センターその他これに類するもの」として扱われ住居専用地域でも設置できる余地があります。東京都文京区の宅地建物取引士兼行政書士が、契約前に確認できることを条文と国の資料から整理します。",
    keywords: [
      "訪問看護ステーション 物件",
      "訪問看護 事務室 設備基準",
      "訪問看護 用途地域 老人福祉センター",
      "指定居宅サービス基準 第62条 事務室",
      "訪問看護 指定 都道府県 地方厚生局",
    ],
    tags: ["事業用不動産", "許認可", "用途地域", "訪問看護"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "37-kaigai-souzokunin-owner-change-baikyaku-gensen.md",
    slug: "kaigai-souzokunin-owner-change-baikyaku-gensen",
    title: "海外に住む相続人が、賃貸中のマンションを売るにはどう進めますか──オーナーチェンジ売却と源泉徴収10.21％",
    publishedAt: "2026-09-03",
    category: "相続",
    excerpt:
      "賃貸中のマンションを相続した海外居住の相続人が売るときは、相続・賃貸中・非居住者売主の3条件が重なります。オーナーチェンジ売却は賃貸借契約と敷金・賃借人をそのまま買主へ引き継ぎ（賃貸人たる地位の移転＝民法第605条の2）、売る前提でも相続登記（不動産登記法第76条の2・2024年4月1日施行）を先に済ませ、非居住者が売主だと買主が譲渡対価の10.21％を源泉徴収して確定申告で精算します。東京都文京区の宅地建物取引士兼行政書士が、条文と国税庁の資料から手順を整理します。",
    keywords: [
      "海外 相続人 オーナーチェンジ 売却",
      "非居住者 不動産 譲渡 源泉徴収 10.21%",
      "賃貸人たる地位の移転 民法605条の2 敷金",
      "相続登記 義務化 2024 非居住者",
      "賃貸中 マンション 売却 賃借人 通知",
    ],
    tags: ["相続", "オーナーチェンジ", "非居住者", "中国語圏"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "38-jutakugata-yuryo-roujin-home-bukken-youken.md",
    slug: "jutakugata-yuryo-roujin-home-bukken-youken",
    title: "住宅型有料老人ホームの物件を探す：用途地域・消防・面積の要件",
    publishedAt: "2026-09-04",
    category: "投資・事業用不動産",
    excerpt:
      "住宅型有料老人ホームの物件で先に効くのは、①用途地域（有料老人ホームは「老人ホーム」として児童福祉施設等に含まれ、工業専用地域を除くすべての用途地域で建てられる）②消防（消防法施行令別表第一(6)項ロか(6)項ハかで、スプリンクラー設備が延べ面積に関わらず要るか6,000㎡以上で要るかが変わる）③居室の面積（老人福祉法上の一律基準はないが、標準指導指針は個室・1人13㎡以上を目安とする）の3点です。東京都文京区の宅地建物取引士兼行政書士が、契約前に確認できることを条文と国の資料から順に整理します。",
    keywords: [
      "住宅型有料老人ホーム 物件",
      "有料老人ホーム 用途地域 児童福祉施設等",
      "有料老人ホーム スプリンクラー 6項ロ 6項ハ",
      "有料老人ホーム 届出 老人福祉法29条",
      "住宅型 サ高住 介護付 違い",
    ],
    tags: ["事業用不動産", "許認可", "用途地域", "消防法"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "39-souzoku-fudosan-kyoukai-kakutei-sokuryo-baikyaku.md",
    slug: "souzoku-fudosan-kyoukai-kakutei-sokuryo-baikyaku",
    title: "相続した土地、境界が未確定のまま売れる？確定測量が要る場面",
    publishedAt: "2026-09-04",
    category: "相続",
    excerpt:
      "相続した土地は、境界が未確定でも売ること自体はできます。ただし買主・金融機関は確定測量図を求めることが多く、ないと価格が下がったり引渡しが遅れたりします。境界が争いになれば筆界特定制度（不動産登記法第123条以下・平成18年施行）や分筆の登記へ進み、これらは土地家屋調査士が担います。確定測量図・現況測量図・地積測量図の読み分けから、相続登記・譲渡税と測量の順番まで、東京都文京区の宅地建物取引士兼行政書士が条文と国の資料から整理します。",
    keywords: [
      "相続 土地 境界 未確定 売却",
      "確定測量図 現況測量図 地積測量図 違い",
      "筆界特定制度 不動産登記法 123条",
      "確定測量 土地家屋調査士 費用 期間",
      "取得費加算 租税特別措置法39条 相続 売却",
    ],
    tags: ["相続", "境界確定", "確定測量", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "40-kensazumisho-nashi-bukken-fukushi-youto-henko.md",
    slug: "kensazumisho-nashi-bukken-fukushi-youto-henko",
    title: "検査済証のない中古物件を福祉施設に転用できるか──物件選びで先に見る点",
    publishedAt: "2026-09-05",
    category: "投資・事業用不動産",
    excerpt:
      "検査済証のない中古物件でも、障害福祉やデイの施設に転用できることはあります。物件を選ぶ段階で見るのは、その用途に使う部分の床面積が200㎡を超えるか（用途変更の確認申請の要否）、検査済証がなければ法適合状況調査で建築時の適法性を確かめられるか、既存不適格か違反建築か、の3点です。東京都文京区の宅地建物取引士兼行政書士が、内見の前に書類で絞り込める点を条文と国の資料から整理します。",
    keywords: [
      "検査済証 ない 物件 福祉 用途変更",
      "用途変更 確認申請 200平方メートル 建築基準法87条",
      "既存不適格 違反建築 違い",
      "法適合状況調査 既存建築物 現況調査ガイドライン",
      "障害福祉 デイサービス 物件 転用",
    ],
    tags: ["事業用不動産", "許認可", "用途変更", "検査済証"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "41-hikyojusha-shisan-kanri-hojin-shuueki-bukken.md",
    slug: "hikyojusha-shisan-kanri-hojin-shuueki-bukken",
    title: "中国・台湾の買主は日本の収益物件を法人で持つべきか個人で持つべきか",
    publishedAt: "2026-09-05",
    category: "投資・事業用不動産",
    excerpt:
      "中華圏の非居住者が日本の収益物件を持つとき、法人（日本の資産管理会社）で持つか個人で持つかは買う前に決めておく論点です。分かれ目は、非居住者本人が受け取る賃料の源泉徴収と確定申告、内国法人が受け取る賃料が非居住者源泉の対象外になること、どちらでも要る納税管理人の3つ。最終的な有利不利は税理士の領域で、東京都文京区の宅地建物取引士兼行政書士が物件取得と管理の実務の側から整理します。",
    keywords: [
      "非居住者 日本 収益物件 法人 個人",
      "資産管理会社 設立 非居住者 不動産",
      "非居住者 賃料 源泉徴収 所得税法212条",
      "納税管理人 国税通則法117条",
      "中華圏 投資家 日本 不動産 保有",
    ],
    tags: ["投資用不動産", "非居住者", "中国語", "税務"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi"],
  },
  {
    file: "42-ninchisho-taiogata-grouphome-bukken-youken.md",
    slug: "ninchisho-taiogata-grouphome-bukken-youken",
    title: "認知症グループホームはどんな物件なら開設できる？用途地域・面積・消防の要件",
    publishedAt: "2026-09-06",
    category: "投資・事業用不動産",
    excerpt:
      "認知症グループホーム（認知症対応型共同生活介護）は、どんな物件でも開設できるわけではありません。効くのは、市町村の日常生活圏域ごとの必要利用定員総数の空き（総量規制）、消防法施行令別表第一(6)項ロとしてのスプリンクラー等、1ユニット5〜9人という規模、既存建物の用途変更の要否の4点です。東京都文京区の宅地建物取引士兼行政書士が、内見の前に書類で絞り込める点を条文と公的資料から整理します。",
    keywords: [
      "認知症グループホーム 物件 要件",
      "認知症対応型共同生活介護 開設",
      "地域密着型サービス 総量規制 日常生活圏域",
      "グループホーム スプリンクラー 消防法施行令 6項ロ",
      "グループホーム 用途変更 確認申請 200平方メートル",
    ],
    tags: ["事業用不動産", "許認可", "介護", "消防法"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "43-souzoku-mitouki-tatemono-hyodai-touki-baikyaku.md",
    slug: "souzoku-mitouki-tatemono-hyodai-touki-baikyaku",
    title: "相続した実家に未登記の建物がある。そのまま売れる？表題登記からの流れ",
    publishedAt: "2026-09-06",
    category: "相続",
    excerpt:
      "相続した実家に未登記の建物があっても、売ること自体はできます。ただし買主・金融機関は登記を求めるため、売る前に表題登記（土地家屋調査士）と所有権保存登記（司法書士）を入れ、相続の名義に整えるのが実務です。固定資産税は払っているのに未登記、という状態がなぜ起きるかも含め、東京都文京区の宅地建物取引士兼行政書士が条文から整理します。",
    keywords: [
      "未登記建物 相続 売却",
      "表題登記 所有権保存登記 不動産登記法47条 74条",
      "未登記家屋 固定資産税 家屋補充課税台帳",
      "相続登記 義務化 76条の2 令和6年4月1日",
      "未登記 建物 土地家屋調査士 司法書士",
    ],
    tags: ["相続", "登記", "未登記建物", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "44-souzoku-sublease-master-lease-chii-shokei.md",
    slug: "souzoku-sublease-master-lease-chii-shokei",
    title: "サブリース中の賃貸物件を相続したら、契約と賃料はどう引き継がれるか",
    publishedAt: "2026-09-07",
    category: "相続",
    excerpt:
      "サブリース（一括借上げ）中の賃貸物件を相続すると、貸主の地位はそのまま相続人に承継されます（民法第896条）。相続を理由に契約をすぐ解約することはできず（借地借家法第28条）、賃料保証が付いていてもサブリース業者からの賃料減額請求はあり得ます（借地借家法第32条第1項・最高裁平成15年10月21日判決）。サブリース新法で確認すべき書面と登録業者の調べ方まで、東京都文京区の宅地建物取引士兼行政書士が条文から整理します。",
    keywords: [
      "サブリース 相続",
      "一括借上げ 相続 賃貸人たる地位",
      "サブリース 中途解約 正当事由 借地借家法28条",
      "サブリース 賃料減額請求 借地借家法32条",
      "賃貸住宅管理業法 重要事項説明 特定賃貸借契約",
    ],
    tags: ["相続", "サブリース", "賃貸経営", "借地借家法"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "45-souzoku-haiguusha-kyojuuken-tatemono-baikyaku.md",
    slug: "souzoku-haiguusha-kyojuuken-tatemono-baikyaku",
    title: "配偶者居住権が設定された相続建物は売れるのか──評価・買い手・消滅の実務",
    publishedAt: "2026-09-08",
    category: "相続",
    excerpt:
      "配偶者居住権が付いた相続建物も、所有権を相続した人は売れます。ただし居住権が登記されていれば買主に対抗でき（民法第1031条）、居住権は第三者に譲渡できない（民法第1032条第2項）ため、実務では配偶者に放棄・合意消滅してもらい抹消登記を入れてから売るのが通例です。抹消登記は司法書士、消滅の対価にかかる譲渡所得やみなし贈与は税理士、遺産分割の紛争は弁護士に振り分けます。東京都文京区の宅地建物取引士兼行政書士が、売却の可否と段取りを条文と国税庁の資料から整理します。",
    keywords: [
      "配偶者居住権 建物 売却",
      "配偶者居住権 登記 対抗 民法1031条",
      "配偶者居住権 譲渡できない 民法1032条",
      "配偶者居住権 合意 消滅 抹消登記",
      "配偶者居住権 消滅 譲渡所得 みなし贈与",
    ],
    tags: ["相続", "配偶者居住権", "売却", "登記"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "46-hikyojusha-buyer-apart-loan-yushi-kanou.md",
    slug: "hikyojusha-buyer-apart-loan-yushi-kanou",
    title: "非居住者の中華圏バイヤーは日本の収益物件でアパートローンを組めるか",
    publishedAt: "2026-09-08",
    category: "投資・事業用不動産",
    excerpt:
      "海外に住む非居住者（中国・台湾）が日本の収益物件を買うとき、国内金融機関のアパートローン・プロパーローンは、日本国内の住所・永住資格・国内の連帯保証人などを求めることが多く、本人が単独で使える先は限られます。可否は各金融機関の審査次第。このため現金決済が中心になり、海外送金の着金から決済日を逆算する段取りが要点です。融資は各金融機関、送金は取引銀行、源泉・確定申告・納税管理人は税理士、在留資格は行政書士に振り分けます。東京都文京区の宅地建物取引士兼行政書士が、購入時の融資と現金決済の実務を条文と公的資料から整理します。",
    keywords: [
      "非居住者 日本 収益物件 ローン",
      "外国人 アパートローン 非居住者 融資",
      "非居住者 不動産 現金決済 海外送金",
      "非居住者 不動産取得 外為法 報告 20日",
      "非居住者 不動産 譲渡 源泉徴収 10.21%",
    ],
    tags: ["投資・事業用不動産", "非居住者", "融資", "中国語圏"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi"],
  },
  {
    file: "47-eigyo-souko-touroku-bukken-youken.md",
    slug: "eigyo-souko-touroku-bukken-youken",
    title: "営業倉庫にできる物件の条件は？倉庫業登録の施設基準から逆算する",
    publishedAt: "2026-09-09",
    category: "投資・事業用不動産",
    excerpt:
      "営業倉庫にできる物件は、まず「他人の物品を寄託されて保管する倉庫業か、単に倉庫スペースを貸す不動産賃貸か」で分かれます。倉庫業を営むには国土交通大臣の登録が要り（倉庫業法第3条）、倉庫の施設・設備が種類ごとの基準に適合していることが登録の要件です（第6条第1項第4号、施行規則）。東京都文京区の宅地建物取引士兼行政書士が、契約前に確認できることを条文と国土交通省の資料から整理します。",
    keywords: [
      "営業倉庫 物件 条件",
      "倉庫業登録 施設設備基準",
      "倉庫業法 第3条 第6条",
      "倉庫の種類 一類 冷蔵倉庫",
      "貸倉庫 倉庫業 違い",
    ],
    tags: ["事業用不動産", "許認可", "倉庫業", "用途地域"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "48-souzoku-sanrin-genya-baikyaku-nagare.md",
    slug: "souzoku-sanrin-genya-baikyaku-nagare",
    title: "相続した山林・原野は売れるのか？境界不明と規制の壁をどう越えるか",
    publishedAt: "2026-09-09",
    category: "相続",
    excerpt:
      "相続した山林・原野は売ること自体はできますが、宅地とは違います。詰まる理由は、境界も地番もあいまいで面積が確定しないこと、保安林（森林法第34条）や林地開発の規制、伐採前の市町村長への届出（森林法第10条の8）です。売れないと判断したら相続土地国庫帰属（令和3年法律第25号）を検討する道もあります。東京都文京区の宅地建物取引士兼行政書士が、条文と公的資料から順に整理します。",
    keywords: [
      "相続 山林 原野 売却",
      "森林法 第10条の8 伐採届",
      "保安林 森林法 第34条 都道府県知事 許可",
      "相続土地国庫帰属 山林 要件",
      "山林 境界 未確定 測量 土地家屋調査士",
    ],
    tags: ["相続", "山林", "森林法", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "49-shika-gikoujo-kaisetsu-bukken-youken.md",
    slug: "shika-gikoujo-kaisetsu-bukken-youken",
    title: "歯科技工所を開くには、どんな物件が要る？──用途地域・構造設備基準と保健所への開設届",
    publishedAt: "2026-09-10",
    category: "投資・事業用不動産",
    excerpt:
      "歯科技工所の物件で先に効くのは3点です。①用途地域——歯科技工所は診療所と違い、原動機を使う「作業場（工場）」として建築基準法の用途制限を受けうる。②構造設備基準——歯科技工士法施行規則第13条の2が、十平方メートル以上の面積・適切な照明換気・じんあいや微生物汚染の防止を求める。③開設届——歯科技工士法第21条は開設後10日以内に保健所（都道府県知事等）へ届け出る事後届出。東京都文京区の宅地建物取引士兼行政書士が、契約前に不動産の側から確認できることを条文と保健所の案内から整理します。",
    keywords: [
      "歯科技工所 物件",
      "歯科技工所 開設届 保健所 10日以内",
      "歯科技工士法施行規則 13条の2 構造設備基準",
      "歯科技工所 用途地域 工場 作業場",
      "歯科技工所 換気 防塵 給排水",
    ],
    tags: ["事業用不動産", "許認可", "用途地域", "歯科技工"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "50-souzoku-shido-mochibun-ichitei-doro-baikyaku.md",
    slug: "souzoku-shido-mochibun-ichitei-doro-baikyaku",
    title: "相続した『私道の持分（位置指定道路）』は、どう売る？──宅地との一体売却・通行掘削承諾・評価",
    publishedAt: "2026-09-10",
    category: "相続",
    excerpt:
      "相続した私道の持分は、原則として前面の宅地と一体として売ります。持分だけを切り離すと買主の使い道が狭まり価格が下がりやすいからです。売却では、買主が求める通行・掘削の承諾を私道の共有者から取れるか、位置指定道路（建築基準法第42条第1項第5号）か2項道路（同第2項）かで説明が変わること、私道の相続税評価（財産評価基本通達24）は不特定多数が通るか特定の者だけかで扱いが分かれること、を押さえます。東京都文京区の宅地建物取引士兼行政書士が、条文と国の資料から整理します。",
    keywords: [
      "私道 持分 相続 売却",
      "位置指定道路 建築基準法 42条1項5号",
      "2項道路 セットバック 42条2項",
      "私道 通行 掘削 承諾書",
      "私道 評価 財産評価基本通達24 30%",
    ],
    tags: ["相続", "私道", "位置指定道路", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "51-shoukibo-takino-kaigo-bukken-youken.md",
    slug: "shoukibo-takino-kaigo-bukken-youken",
    title: "小規模多機能型居宅介護の物件要件｜宿泊室・登録定員・用途地域の見方",
    publishedAt: "2026-09-11",
    category: "投資・事業用不動産",
    excerpt:
      "小規模多機能型居宅介護（小多機）に転用できる物件は、①宿泊室を確保できるか（定員1人・床面積7.43㎡以上）②登録定員29人以下・通い最大18人・泊まり最大9人という規模を満たせるか③用途地域と用途分類（宿泊機能があるため寄宿舎か児童福祉施設等か・工業専用地域は不可）④宿泊機能がある分の消防用設備（スプリンクラー・自動火災報知）の4点で絞られます。ふつうの介護事業所と違い『泊まり』があることが物件条件を一段厳しくします。東京都文京区の宅地建物取引士兼行政書士が、契約前に確認できることを条文と省令から順に整理します。",
    keywords: [
      "小規模多機能 物件",
      "小多機 宿泊室 7.43平方メートル",
      "小規模多機能 登録定員 29人 通い 泊まり",
      "小多機 用途地域 寄宿舎 児童福祉施設等",
      "小規模多機能 消防 6項ロ スプリンクラー",
    ],
    tags: ["事業用不動産", "許認可", "介護", "消防法"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "52-souzoku-bessou-resort-mansion-shobun.md",
    slug: "souzoku-bessou-resort-mansion-shobun",
    title: "相続した別荘・リゾートマンションの処分｜買手が付かないときの選択肢",
    publishedAt: "2026-09-11",
    category: "相続",
    excerpt:
      "相続した別荘・リゾートマンションは売れますが、居住用の実家とは事情が違います。詰まるのは、遠方でアクセスが悪く需要が薄い、管理費・修繕積立金が高く滞納が積み上がる、その滞納は買主（特定承継人）が引き継ぐ（区分所有法第8条）、買手が付かず負動産化する、の4点。手段は値付けの見直し・買取・引取業者・管理組合への相談に分かれ、相続放棄や相続土地国庫帰属は建物付きでは使いにくい点も押さえます。東京都文京区の宅地建物取引士兼行政書士が、処分の選択肢を条文と国税庁の資料から整理します。",
    keywords: [
      "相続 別荘 リゾートマンション 処分",
      "リゾートマンション 管理費 滞納 売却",
      "区分所有法 8条 特定承継人 管理費 滞納",
      "リゾート 負動産 引取業者",
      "相続土地国庫帰属 建物 対象外",
    ],
    tags: ["相続", "リゾートマンション", "管理費滞納", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "53-hikyojusha-buyer-torihiki-kakunin-hanshuho.md",
    slug: "hikyojusha-buyer-torihiki-kakunin-hanshuho",
    title: "中国語圏の非居住バイヤーの取引時確認（犯収法）｜宅建業者の本人確認と実質的支配者",
    publishedAt: "2026-09-12",
    category: "投資・事業用不動産",
    excerpt:
      "非居住のバイヤーでも、宅地建物の売買を締結・代理・媒介する宅建業者は犯罪収益移転防止法第4条の取引時確認を省けません。本人特定事項・取引の目的・職業または事業の内容を確かめ、法人が買主なら実質的支配者まで確認し、確認記録・取引記録を7年間保存します。東京都文京区の宅地建物取引士兼行政書士が、宅建業者自身が犯収法で行う取引時確認の実務を条文と国の資料から整理します。",
    keywords: [
      "犯罪収益移転防止法 宅建業者 取引時確認",
      "非居住者 買主 本人確認 パスポート",
      "実質的支配者 議決権 25% 法人買主",
      "疑わしい取引の届出 宅建業者 国土交通大臣",
      "確認記録 取引記録 7年 保存",
    ],
    tags: ["投資・事業用不動産", "非居住者", "犯収法", "中国語圏"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi"],
  },
  {
    file: "54-tokku-minpaku-bukken-youken-nintei.md",
    slug: "tokku-minpaku-bukken-youken-nintei",
    title: "特区民泊（国家戦略特区・外国人滞在施設経営事業）の物件要件と認定の流れ",
    publishedAt: "2026-09-12",
    category: "投資・事業用不動産",
    excerpt:
      "特区民泊（国家戦略特別区域外国人滞在施設経営事業）に使える物件は、自治体が認める区域・用途地域か、一居室おおむね25㎡以上で台所・浴室・便所・洗面などの設備が整うか、近隣への周知と苦情対応の体制を置けるかの3点でほぼ決まります。滞在は原則2泊3日以上。東京都文京区の宅地建物取引士兼行政書士が、物件の用途地域・居室面積・設備を条文と自治体の資料から整理します。",
    keywords: [
      "特区民泊 物件 要件",
      "国家戦略特別区域法 13条 外国人滞在施設経営事業",
      "特区民泊 居室 床面積 25平方メートル",
      "特区民泊 2泊3日 用途地域 大田区",
      "特区民泊 民泊 旅館業 違い",
    ],
    tags: ["事業用不動産", "許認可", "民泊", "用途地域"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "55-chuko-sha-kobutsusho-tenjijo-hokan-bukken.md",
    slug: "chuko-sha-kobutsusho-tenjijo-hokan-bukken",
    title: "中古車販売店・古物商の展示場と保管場所──賃貸物件を探すときの用途地域と車庫の届出",
    publishedAt: "2026-09-13",
    category: "投資・事業用不動産",
    excerpt:
      "中古車販売や古物商の展示場に使える物件は、まず用途地域で絞られます。物品を売る店舗は建築基準法別表第二の用途制限を受け、第一種低層住居専用地域と工業専用地域では原則建てられません。整備を伴えば自動車修理工場としての作業場床面積制限が別に効きます。東京都文京区の宅地建物取引士兼行政書士が、契約前に確認できることを建築基準法・古物営業法・車庫法の条文から順に整理します。",
    keywords: [
      "中古車販売 物件",
      "古物商 展示場 用途地域",
      "中古車 展示場 建築基準法 別表第二",
      "車庫証明 販売 在庫車",
      "古物商 営業所 賃貸 契約",
    ],
    tags: ["事業用不動産", "許認可", "用途地域", "古物営業法"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "56-souzoku-sokochi-jinushi-baikyaku.md",
    slug: "souzoku-sokochi-jinushi-baikyaku",
    title: "相続した底地（そこち）を売るには──借地人との関係・地代・売却ルート",
    publishedAt: "2026-09-13",
    category: "相続",
    excerpt:
      "底地（そこち）とは借地権が付いた土地の所有権です。相続で引き継ぐこと自体に借地人の承諾は要りません（民法第896条）。売る相手は主に借地人・第三者で、借地人が買えば借地関係は解消します。価格は地代の水準・残存期間・借地権割合で変わり一律ではありません。東京都文京区の宅地建物取引士兼行政書士が、売る相手・価格の考え方・進める順番を条文と国税庁の資料から整理します。",
    keywords: [
      "底地 相続 売却",
      "底地 借地権 違い",
      "底地 借地人 売る",
      "底地 評価 財産評価基本通達 25",
      "底地 地代 借地権割合",
    ],
    tags: ["相続", "底地", "借地権", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "57-shuro-keizoku-shien-b-bukken-youto-chiiki-shobo.md",
    slug: "shuro-keizoku-shien-b-bukken-youto-chiiki-shobo",
    title: "就労継続支援B型・就労移行の物件、用途地域と面積・消防はどこを見る？",
    publishedAt: "2026-09-15",
    category: "投資・事業用不動産",
    excerpt:
      "就労継続支援B型・就労移行支援の物件で先に効くのは、①用途地域（建築基準法施行令第19条第1項でこれらの事業所は「児童福祉施設等」に含まれ、工業専用地域では建てられず他12地域は原則可）②建築基準法上の用途と用途変更の確認申請（事務所→児童福祉施設等で200㎡超なら必要）③消防（消防法施行令別表第一(6)項ロ・ハで自動火災報知設備・スプリンクラーの要否が変わる）④内装改修とバリアフリー、の4点です。指定基準の充足判定と指定申請は行政書士に振ります。東京都文京区の宅地建物取引士兼行政書士が、契約前に確認できることを条文と省令から整理します。",
    keywords: [
      "就労継続支援B型 物件",
      "就労移行支援 物件 用途地域",
      "障害福祉サービス 児童福祉施設等 建築基準法施行令19条",
      "就労継続支援 消防 6項ロ 6項ハ",
      "就労継続支援B型 用途変更 確認申請",
    ],
    tags: ["事業用不動産", "許認可", "用途地域", "障害福祉"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "58-souzoku-koujou-souko-dojou-osen-baikyaku.md",
    slug: "souzoku-koujou-souko-dojou-osen-baikyaku",
    title: "相続した工場・倉庫を売る、土壌汚染とアスベストは誰がどこまで調べる？",
    publishedAt: "2026-09-15",
    category: "相続",
    excerpt:
      "相続した工場・倉庫・作業場だった不動産を売るとき、土壌汚染とアスベストは「誰がどこまで調べるか」で段取りが変わります。土壌汚染は有害物質使用特定施設の使用廃止時に土地所有者等へ調査・報告の義務が生じ（土壌汚染対策法第3条）、アスベストは石綿使用調査の記録があるときその内容が重要事項説明の対象になり（宅建業法第35条）、解体・改修では施工者に事前調査結果の報告義務があります（大気汚染防止法・令和4年4月1日〜）。調査は指定調査機関、相続登記は司法書士、譲渡所得税は税理士、紛争は弁護士へ振り分けます。東京都文京区の宅地建物取引士兼行政書士が条文から整理します。",
    keywords: [
      "相続 工場 倉庫 土壌汚染 売却",
      "土壌汚染対策法 3条 有害物質使用特定施設 使用廃止",
      "アスベスト 重要事項説明 宅建業法35条 石綿",
      "石綿事前調査結果報告制度 大気汚染防止法 令和4年",
      "工場跡地 売却 土壌汚染 アスベスト 誰が調べる",
    ],
    tags: ["相続", "土壌汚染", "アスベスト", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "59-koshu-yokujo-sauna-bukken-youken.md",
    slug: "koshu-yokujo-sauna-bukken-youken",
    title: "サウナ・銭湯（公衆浴場）を開くための物件要件は？——公衆浴場法と用途地域",
    publishedAt: "2026-09-16",
    category: "投資・事業用不動産",
    excerpt:
      "サウナ・銭湯・スパの物件で最初に効くのは、①用途地域（公衆浴場は個室付浴場業に係るものを除き幅広い用途地域で建てられ、ここは詰まりにくい）②公衆浴場法が求める構造設備の基準（都道府県の条例で定まり自治体で違う）③用途変更の確認申請（公衆浴場は建築基準法の特殊建築物なので当該用途200㎡超では原則必要）④給排水・換気・レジオネラ対策、の4点です。物件選びの本当の関門は用途地域ではなく構造設備と用途変更・消防にあります。東京都文京区の宅地建物取引士兼行政書士が、契約前に確認できることを条文と厚生労働省の要領から順に整理します。",
    keywords: [
      "サウナ 物件 公衆浴場法",
      "銭湯 スパ 開業 物件",
      "公衆浴場 用途地域 個室付浴場業",
      "公衆浴場 用途変更 確認申請 特殊建築物",
      "サウナ 消防法施行令 別表第一 9項",
    ],
    tags: ["事業用不動産", "許認可", "用途地域", "公衆浴場法"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "60-souzoku-tsukigime-coin-parking-tochi-baikyaku.md",
    slug: "souzoku-tsukigime-coin-parking-tochi-baikyaku",
    title: "相続した月極駐車場・コインパーキングの土地は売れる？——契約引継ぎと売却の順序",
    publishedAt: "2026-09-16",
    category: "相続",
    excerpt:
      "相続した稼働中の駐車場は、今の契約が付いたままでも売れます。月極もコインパーキング運営委託も契約上の地位は相続で承継され（民法第896条）、そのまま買主に引き継ぐことも、解約して更地で売ることもできます。月極は建物所有目的でない土地の賃貸借なので借地借家法の保護がなく、貸主からの解約に正当事由は要りません。駐車場用地は原則「自用地」評価で、貸宅地のような借地権割合の控除はありません。東京都文京区の宅地建物取引士兼行政書士が、契約引継ぎと売却の順序を条文と国税庁の資料から整理します。",
    keywords: [
      "相続 駐車場 土地 売却",
      "月極駐車場 借地借家法 適用外 解約",
      "コインパーキング 運営委託 一括借上げ 相続",
      "駐車場 相続税評価 自用地 財産評価基本通達",
      "駐車場 遺産分割前 売却 換価分割",
    ],
    tags: ["相続", "駐車場", "コインパーキング", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "61-trunk-room-bukken-youto-chiiki-youken.md",
    slug: "trunk-room-bukken-youto-chiiki-youken",
    title: "トランクルーム物件はどこに開ける？用途地域と建築基準法の要件",
    publishedAt: "2026-09-17",
    category: "投資・事業用不動産",
    excerpt:
      "トランクルーム（レンタル収納スペース）を開けるかは、まず用途地域で絞られます。建築基準法上は「倉庫」として扱われ、第一種・第二種低層住居専用地域と第一種中高層住居専用地域では原則建てられません。屋外のコンテナ型は、随時かつ任意に移動できないものは建築基準法第2条第1号の建築物に当たり確認申請が要り、既存の店舗・倉庫を転用して用途部分が200㎡を超えれば用途変更の確認申請（第87条）が要ります。収納スペースの賃貸自体は許認可制ではありませんが、可否は用途地域・構造・消防で分かれます。東京都文京区の宅地建物取引士兼行政書士が、契約前に確認できることを条文と国の資料から整理します。",
    keywords: [
      "トランクルーム 物件 用途地域",
      "レンタル収納スペース 倉庫業 登録不要",
      "コンテナ トランクルーム 建築物 建築基準法",
      "用途変更 確認申請 200平方メートル 倉庫",
      "トランクルーム 消防法施行令 別表第一 14項",
    ],
    tags: ["事業用不動産", "許認可", "用途地域", "建築基準法"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "62-souzoku-chintai-heiyou-jutaku-uru-kasu.md",
    slug: "souzoku-chintai-heiyou-jutaku-uru-kasu",
    title: "相続した賃貸併用住宅は売る・貸す・住むのどれで考える？",
    publishedAt: "2026-09-17",
    category: "相続",
    excerpt:
      "相続した賃貸併用住宅（自宅と賃貸部分が一体の建物）は、売る・貸す・住むのどれもできます。分かれ目は入居者の有無と税の特例の効き方です。入居者がいるまま売るオーナーチェンジでは賃貸人の地位が買主に移り（民法第605条の2）、入居者は借地借家法で守られます。居住用3000万円特別控除（租税特別措置法第35条）は居住用部分のみ、小規模宅地等の特例（第69条の4）は居住用と賃貸で枠が別。譲渡所得税・特例は税理士、相続登記は司法書士、入居者との紛争は弁護士に振ります。東京都文京区の宅地建物取引士兼行政書士が条文と国税庁の資料から整理します。",
    keywords: [
      "賃貸併用住宅 相続 売る 貸す",
      "オーナーチェンジ 売却 賃貸人たる地位 民法605条の2",
      "居住用 3000万円特別控除 併用住宅 租税特別措置法35条",
      "小規模宅地等の特例 区分登記 賃貸併用",
      "借地借家法 26条 28条 正当事由 立退料",
    ],
    tags: ["相続", "賃貸併用住宅", "オーナーチェンジ", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "63-ryokangyo-hotel-eigyo-bukken-youken.md",
    slug: "ryokangyo-hotel-eigyo-bukken-youken",
    title: "旅館業（ホテル・旅館営業）の許可が取れる物件は、どこで見分けるのか",
    publishedAt: "2026-09-18",
    category: "投資・事業用不動産",
    excerpt:
      "民泊は年180日まで。通年で回せる旅館業（旅館・ホテル営業）の許可が取れる物件かどうかは、契約前の3点でほぼ決まります。①用途地域で「ホテル又は旅館」を建てられる区域か（建築基準法別表第二）②旅館業法施行令の構造設備基準（客室面積・玄関帳場かICT代替）を満たせるか③消防法施行令別表第一(5)項イの防火対象物として自動火災報知設備などを備えられるか。2018年の改正でホテル営業と旅館営業は「旅館・ホテル営業」に統合され、1室から許可を目指せます。東京都文京区の宅地建物取引士兼行政書士が、契約前に確認できることを条文から整理します。",
    keywords: [
      "旅館業 物件 要件",
      "旅館・ホテル営業 許可 用途地域",
      "旅館業 民泊 違い 通年営業",
      "旅館業法施行令 客室 面積 玄関帳場 ICT",
      "旅館 消防 (5)項イ 自動火災報知設備",
    ],
    tags: ["事業用不動産", "許認可", "用途地域", "旅館業法"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "64-souzoku-shakuchiken-tatemono-baikyaku-shodaku.md",
    slug: "souzoku-shakuchiken-tatemono-baikyaku-shodaku",
    title: "相続した借地権付き建物を売るには、地主の承諾がどこまで要るのか",
    publishedAt: "2026-09-18",
    category: "相続",
    excerpt:
      "相続した借地権付き建物を第三者に売るには、原則として地主の承諾が要ります（民法第612条第1項）。承諾の見返りに支払う「譲渡承諾料」に法律上の一律基準はなく、地主が承諾しないときは裁判所に承諾に代わる許可を求める借地非訟（借地借家法第19条第1項）という道があります。旧法借地権と定期借地権で売却のしやすさがどう変わるか、売る前に建物の相続登記をどう整えるかまで、東京都文京区の宅地建物取引士兼行政書士が、借地人側の立場から条文で整理します。",
    keywords: [
      "借地権 相続 売却 承諾",
      "譲渡承諾料 相場 名義書換料",
      "借地非訟 承諾に代わる許可 借地借家法19条",
      "定期借地権 事業用定期借地権 売却",
      "旧借地法 借地借家法 更新 違い",
    ],
    tags: ["相続", "借地権", "借地非訟", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "65-chuko-jidosha-kaitai-hasai-bukken-youken.md",
    slug: "chuko-jidosha-kaitai-hasai-bukken-youken",
    title:
      "自動車の解体・破砕業（自動車リサイクル法）の物件・立地要件は？生活環境影響調査と保管設備",
    publishedAt: "2026-09-19",
    category: "投資・事業用不動産",
    excerpt:
      "使用済自動車の解体業には都道府県知事の許可（自動車リサイクル法第60条）、破砕業にも同じく知事の許可（第67条）が要ります。物件で効くのは、用途地域（危険物と騒音振動を伴う工場は工業系に寄る）、施設に係る基準（飛散・流出・地下浸透・騒音を防ぐ設備）、そして破砕機等が廃棄物処理法第15条の産業廃棄物処理施設に当たる場合の生活環境影響調査です。東京都文京区の宅地建物取引士兼行政書士が、契約前に確認できることを条文と公的資料から整理します。",
    keywords: [
      "自動車解体業 物件",
      "自動車リサイクル法 解体業 破砕業 許可",
      "解体業 用途地域 工業地域",
      "破砕業 生活環境影響調査 廃棄物処理法15条",
      "自動車解体 油水分離 施設基準",
    ],
    tags: ["事業用不動産", "許認可", "用途地域", "自動車リサイクル法"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "66-souzoku-nagaya-renmune-kiribanashi-baikyaku.md",
    slug: "souzoku-nagaya-renmune-kiribanashi-baikyaku",
    title: "相続した長屋・連棟式建物は売れる？切り離し・隣家同意・再建築の実務",
    publishedAt: "2026-09-19",
    category: "相続",
    excerpt:
      "相続した長屋・連棟式（テラスハウス）建物も売れます。ただし単独で建て替えるために切り離すなら、隣接住戸への構造・雨仕舞いの影響があるため実務上は隣家の同意が要り、界壁の所有関係や建築確認の要否を先に調べます。建築基準法は原則として一敷地一建築物を想定し（施行令第1条）、連なった建物には連担建築物設計制度（第86条）という枠もあります。東京都文京区の宅地建物取引士兼行政書士が、売る前に確認できることを条文から整理します。",
    keywords: [
      "長屋 連棟 相続 売却",
      "連棟式建物 切り離し 隣家 同意",
      "長屋 界壁 民法229条 230条",
      "一敷地一建築物 連担建築物設計制度 建築基準法86条",
      "連棟 切り離し 再建築 建築確認",
    ],
    tags: ["相続", "長屋", "連棟式建物", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "67-chuka-pro-shuueki-biru-kensazumisho-dd.md",
    slug: "chuka-pro-shuueki-biru-kensazumisho-dd",
    title:
      "検査済証のない収益ビルの遵法性をどう調べる？海外の不動産プロ向け取得前デューデリ",
    publishedAt: "2026-09-19",
    category: "投資・事業用不動産",
    excerpt:
      "検査済証のない収益ビルでも取引はできますが、遵法性（建築基準法への適合）を取得前に確かめる必要があります。検査済証は完了検査に合格した証（建築基準法第7条）で、無いこと自体が違法を意味するわけではありません。建築時は適法で後の改正で現行規定に合わなくなった既存不適格（第3条第2項）は適法、建築時からの違反建築とは別物です。中国・台湾の不動産プロに向けて、東京都文京区の宅地建物取引士兼行政書士が取得前デューデリの進め方を条文と公的資料から整理します。",
    keywords: [
      "検査済証 ない 収益ビル 取得",
      "既存不適格 違反建築 見分け方 建築基準法3条2項",
      "検査済証のない建築物 法適合状況調査 現況調査ガイドライン",
      "重要事項説明 宅建業法35条 検査済証",
      "中国語圏 不動産 プロ デューデリ 収益物件",
    ],
    tags: ["投資・事業用不動産", "検査済証", "既存不適格", "中国語圏"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi"],
  },
  {
    file: "68-coin-laundry-bukken-youto-haisui-youken.md",
    slug: "coin-laundry-bukken-youto-haisui-youken",
    title: "コインランドリーを開くのに使える物件の条件は？──用途地域・排水・電気容量とクリーニング業法",
    publishedAt: "2026-09-20",
    category: "投資・事業用不動産",
    excerpt:
      "コインランドリーに使える物件は、まず用途地域で絞られます。無人のコインランドリー（客が自分で洗う・洗濯物の受取や引渡しをしない形態）は、近隣サービス目的なら建築基準法上「サービス業を営む店舗」として扱われるのが一般的ですが、業務用機器の原動機の規模によっては「工場」とみなされ、住居専用地域では建てられないことがあります。物件で詰まるのは用途地域のほか、給排水と電気・ガスの容量、そして乾燥機のリント（糸くず）火災への備えです。無人ランドリー自体はクリーニング業法の規制対象外ですが、取次所を併設すると同法の届出が要ります。東京都文京区の宅地建物取引士兼行政書士が、契約前に確認できることを条文から整理します。",
    keywords: [
      "コインランドリー 物件",
      "コインランドリー 用途地域 サービス業を営む店舗 工場",
      "コインオペレーションクリーニング営業 届出",
      "クリーニング取次所 開設届 クリーニング業法5条",
      "コインランドリー 乾燥機 リント 火災 消防",
    ],
    tags: ["事業用不動産", "許認可", "用途地域", "クリーニング業法"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "69-souzoku-hatazao-mudouro-tochi-baikyaku-nagare.md",
    slug: "souzoku-hatazao-mudouro-tochi-baikyaku-nagare",
    title: "相続した旗竿地・無道路地はどう売ればいいのか？──接道義務・43条2項認定・評価と売却導線",
    publishedAt: "2026-09-20",
    category: "相続",
    excerpt:
      "相続した旗竿地や無道路地・再建築不可の土地も、売ること自体はできます。ただし建て替えができるかで買い手と価格が大きく変わります。建築基準法第43条第1項は敷地が「道路」に2m以上接することを求め、この道路は第42条が定めるもの（幅員4m以上等）です。接道が足りなくても、第43条第2項の認定（第1号）・許可（第2号）、隣地の買い増し、位置指定道路の新設という道があります。東京都文京区の宅地建物取引士兼行政書士が、査定が下がる理由から売却の順序までを条文と国税庁の資料から整理します。",
    keywords: [
      "旗竿地 無道路地 相続 売却",
      "接道義務 建築基準法 43条 2m",
      "43条2項 認定 許可 建築審査会 平成30年法律67号",
      "位置指定道路 2項道路 セットバック 42条",
      "無道路地 不整形地 評価 財産評価基本通達20-3",
    ],
    tags: ["相続", "旗竿地", "無道路地", "接道義務"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "70-sanpai-tsumikae-hokan-bukken-youken.md",
    slug: "sanpai-tsumikae-hokan-bukken-youken",
    title: "産廃の積替え・保管ができる物件の要件は？用途地域・囲い・飛散防止の確認",
    publishedAt: "2026-09-21",
    category: "投資・事業用不動産",
    excerpt:
      "産業廃棄物の積替え・保管の拠点は、倉庫や資材置場をただ借りれば足りるものではありません。物件で効くのは、①用途地域（上屋を設けるなら建築基準法第48条・別表第二の用途制限を受け、準工業・工業・工業専用が向く）②飛散・流出・地下浸透・悪臭を防ぐ囲いと縦横おおむね60cm以上の掲示板③積替えのための保管上限量（平均搬出量の7日分）と積み上げ高さの制限、の3点です。東京都文京区の宅地建物取引士兼行政書士が、契約前に確認できることを廃棄物処理法・建築基準法の条文と自治体の手引きから整理します。",
    keywords: [
      "産廃 積替え 保管 物件",
      "産業廃棄物 収集運搬 積替え保管 許可",
      "産廃 保管基準 囲い 掲示板 60センチ",
      "積替え保管 上限 平均搬出量 7日分",
      "産廃 積替え保管 用途地域 準工業",
    ],
    tags: ["事業用不動産", "許認可", "用途地域", "廃棄物処理法"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "71-souzoku-seisan-ryokuchi-baikyaku-nagare.md",
    slug: "souzoku-seisan-ryokuchi-baikyaku-nagare",
    title: "相続した生産緑地は売れる？特定生産緑地・買取申出と売却までの流れ",
    publishedAt: "2026-09-21",
    category: "相続",
    excerpt:
      "相続した生産緑地も売れますが、宅地とは道のりが違います。生産緑地には建築・宅地造成を制限する行為制限がかかり、そのまま宅地として自由には売れません。鍵は、特定生産緑地に移行済みか・30年経過や指定解除で制限が外れているか、市町村長への買取りの申出（生産緑地法第10条）、相続税の納税猶予（租税特別措置法第70条の6）の3点です。東京都文京区の宅地建物取引士兼行政書士が、売却までの流れを条文と国交省・国税庁の資料から整理します。",
    keywords: [
      "生産緑地 相続 売却",
      "特定生産緑地 移行 買取り申出",
      "生産緑地法 10条 30年 買取り",
      "生産緑地 2022年問題 指定解除",
      "農地 相続税 納税猶予 租税特別措置法70条の6",
    ],
    tags: ["相続", "生産緑地", "農地", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "72-chuka-souzokunin-kyoyu-mochibun-baikyaku-jitsumu.md",
    slug: "chuka-souzokunin-kyoyu-mochibun-baikyaku-jitsumu",
    title: "中華圏の相続人が共有する日本の不動産を売るには？持分・委任状・現地公証の実務",
    publishedAt: "2026-09-21",
    category: "相続",
    excerpt:
      "台湾・香港・中国大陸に住む複数の相続人が日本の不動産を共有で相続し売りたいとき、建物・土地をまるごと売るには共有者全員の同意が要ります（民法第251条第1項）。持分だけなら単独で売れますが価格が下がりやすい。海外在住の相続人は印鑑証明に代えて在外公館の署名証明を用い、委任状に現地公証や領事認証を重ねます。非居住者が売主だと源泉徴収10.21％も重なります。東京都文京区の宅地建物取引士兼行政書士が、委任・現地公証・決済と海外送金の段取りを条文と国税庁の資料から整理します。",
    keywords: [
      "海外 相続人 共有 不動産 売却",
      "在外公館 署名証明 サイン証明 委任状",
      "非居住者 不動産 譲渡 源泉徴収 10.21%",
      "共有 全員同意 民法251条 持分売却",
      "相続 準拠法 通則法36条 現地公証 領事認証",
    ],
    tags: ["相続", "共有", "非居住者", "中国語圏"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "73-kensetsugyo-shizaioki-shako-chosei-kuiki-bukken.md",
    slug: "kensetsugyo-shizaioki-shako-chosei-kuiki-bukken",
    title: "建設業・運送業の資材置場や車庫は、市街化調整区域や農地で確保できますか",
    publishedAt: "2026-09-22",
    category: "投資・事業用不動産",
    excerpt:
      "建設業・運送業の資材置場や車庫は、①更地に置くだけ（建築物を建てない）か上屋・プレハブ事務所を建てるか②地目が農地か宅地・雑種地か、の2点で手続がまったく変わります。市街化調整区域でも更地の資材置場自体は開発許可の対象外ですが、地目が農地なら農地転用の許可が別に要り、上屋や事務所を建てるなら建築許可が要ります。東京都文京区の宅地建物取引士兼行政書士が、契約前に確認できることを都市計画法・農地法・車庫法の条文から整理します。",
    keywords: [
      "資材置場 市街化調整区域 農地",
      "車庫 農地転用 農地法 4条 5条",
      "市街化調整区域 資材置場 開発許可 建築許可",
      "建設業 トラック 車庫証明 保管場所",
      "都市計画法 34条 43条 立地基準",
    ],
    tags: ["事業用不動産", "許認可", "市街化調整区域", "農地法"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "74-souzoku-teiki-shakuchiken-tatemono-baikyaku.md",
    slug: "souzoku-teiki-shakuchiken-tatemono-baikyaku",
    title: "相続した一般定期借地権付きの建物やマンションは、どう売却しますか",
    publishedAt: "2026-09-22",
    category: "相続",
    excerpt:
      "相続した一般定期借地権付きの建物やマンションも売れます。ただし普通借地権（更新あり）と違い、一般定期借地権（借地借家法第22条）は更新がなく、存続期間が満了すれば原則として建物を取り壊し更地で地主へ返します。そのため残存期間が短いほど買主が付きにくく、価格に響きます。東京都文京区の宅地建物取引士兼行政書士が、普通借地権との違い・残存期間の効き方・地主の承諾・税務の振り分けを条文から整理します。",
    keywords: [
      "一般定期借地権 相続 売却",
      "定期借地権 借地借家法 22条 更新なし",
      "定期借地権 残存期間 価格 住宅ローン",
      "定期借地 更地返還 建物取壊し",
      "普通借地権 定期借地権 違い",
    ],
    tags: ["相続", "定期借地権", "借地権", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "75-kikenbutsu-kyuyu-souko-bukken-shobo-youken.md",
    slug: "kikenbutsu-kyuyu-souko-bukken-shobo-youken",
    title: "危険物を扱う事業用物件（給油取扱所・危険物倉庫）はどんな要件で探せばいいですか？",
    publishedAt: "2026-09-23",
    category: "投資・事業用不動産",
    excerpt:
      "危険物（ガソリン・塗料・溶剤・燃料）を扱う物件は、まず「どれだけの量を扱うか」で規制の強さが変わります。分岐点は指定数量で、指定数量以上の施設は市町村長等の設置許可と完成検査（消防法第11条）、その5分の1以上〜指定数量未満は市町村の火災予防条例による少量危険物の届出で足ります。物件で効くのは用途地域（建築基準法第48条・別表第二と施行令第130条の9）・構造と保安距離・保有空地、そしてガソリンスタンド跡地なら地下タンクと土壌。東京都文京区の宅地建物取引士兼行政書士が、契約前に確認できることを条文と自治体の資料から整理します。",
    keywords: [
      "危険物 物件 給油取扱所",
      "危険物倉庫 用途地域 準工業",
      "指定数量 ガソリン 200リットル",
      "少量危険物 届出 火災予防条例",
      "消防法 設置許可 完成検査 第11条",
    ],
    tags: ["事業用不動産", "許認可", "用途地域", "消防法"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "76-souzoku-fudosan-kyu-teitoken-massho-baikyaku.md",
    slug: "souzoku-fudosan-kyu-teitoken-massho-baikyaku",
    title: "相続した不動産に古い抵当権が残っているとき、抹消して売るにはどうしますか？",
    publishedAt: "2026-09-23",
    category: "相続",
    excerpt:
      "相続した不動産に古い抵当権が残っていても売れますが、買主・金融機関は担保のない状態での引渡しを求めるため、抹消の段取りが要ります。完済しているのに抵当権が消えないのは、抹消登記を申請しないと登記簿から消えないからです。抹消登記の申請は司法書士（登記は独占業務）で、当社は登記を代理しません。債権者だった会社が消滅・不明のときは休眠担保権の抹消（不動産登記法第70条・第70条の2、令和5年4月1日施行）を供託や30年経過で行います。東京都文京区の宅地建物取引士兼行政書士が、抹消と売却の順番を条文から整理します。",
    keywords: [
      "相続 不動産 抵当権 抹消 売却",
      "抵当権抹消登記 司法書士 登録免許税 1000円",
      "休眠担保権 抹消 不動産登記法 70条",
      "不動産登記法 70条の2 法人 解散 30年",
      "完済 抵当権 消えない 相続",
    ],
    tags: ["相続", "抵当権", "抹消登記", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  // ─── 2026-09-24：売りにくい土地・建物の出口相談（/wakeari）Phase 2 の8本 ───
  // 企画書 v1.0 §3-3 の slug・主語・書かないこと。受け皿は /wakeari 配下（hubLinks）。
  {
    file: "77-kyosho-tochi-15tsubo-uru-ikasu-bunkyo.md",
    slug: "kyosho-tochi-15tsubo-uru-ikasu-bunkyo",
    title: "文京区で15坪前後の狭小地を売るか活かすか。出口4つと買い手の種類は何ですか？",
    publishedAt: "2026-09-24",
    category: "売りにくい土地・建物",
    excerpt:
      "文京区で15坪（約50㎡）前後の狭小地には、①隣地の所有者に売る、②狭小住宅を建てて住む・貸す、③駐車場などで貸す、④媒介で売る（買取をご希望なら買取業者を買主とする媒介）の四つの出口があります。買い手は隣地所有者・狭小住宅の建築会社・実需の個人・駐車場運営会社・買取業者に分かれ、どれに向くかは接道・最低敷地面積（建築基準法第53条の2）・東京都建築安全条例第3条の路地状敷地の規定・防火地域で決まります。建てられるかどうかは建築士と特定行政庁が判断し、当社は役所調査と出口の比較、媒介を行います。",
    keywords: [
      "狭小地 売却 文京区",
      "15坪 土地 売る 活用",
      "狭小地 買い手 隣地 売却",
      "最低敷地面積 建築基準法 53条の2 狭小地",
      "旗竿地 狭小地 出口 相談 文京区",
    ],
    tags: ["狭小地", "旗竿地", "売却", "土地活用"],
    locales: ["ja", "zh-tw"],
    localesWithTranslations: ["zh-tw"],
    hubLinks: ["/wakeari/kyosho"],
  },
  {
    file: "78-rinchi-baikyaku-kaimashi-nanari-tochi-deguchi.md",
    slug: "rinchi-baikyaku-kaimashi-nanari-tochi-deguchi",
    title: "隣地への売却・隣地の買い増しは、売りにくい土地の出口になりますか？誰が声をかけますか？",
    publishedAt: "2026-09-24",
    category: "売りにくい土地・建物",
    excerpt:
      "再建築不可・狭小地・旗竿地のように単独では買い手が限られる土地も、隣地の所有者から見ると合わせて使える土地になることがあります。隣地へ売る、隣地の一部を買い増して接道（建築基準法第43条第1項）や敷地面積を補うのは、売りにくい土地に共通する出口です。声かけは当社が媒介契約（宅地建物取引業法第34条の2）に基づき取引態様（第34条）を明示して行い、紛争性のある交渉は弁護士へ、境界確定と分筆・合筆（不動産登記法第41条の制限）は土地家屋調査士へ、登記は司法書士へ振り分けます。民法第209条の隣地使用権は売買を求める権利ではありません。",
    keywords: [
      "隣地 売却 声のかけ方",
      "隣地 買い増し 接道 2m 再建築不可",
      "隣地 売る 不動産会社 媒介",
      "合筆 制限 不動産登記法 41条",
      "隣地使用権 民法 209条 売買",
    ],
    tags: ["隣地", "再建築不可", "狭小地", "売却"],
    locales: ["ja", "zh-tw"],
    localesWithTranslations: ["zh-tw"],
    hubLinks: ["/wakeari"],
  },
  {
    file: "79-saikenchiku-fuka-43jo-2ko-nintei-kyoka-dare-ga.md",
    slug: "saikenchiku-fuka-43jo-2ko-nintei-kyoka-dare-ga",
    title: "再建築不可の43条2項1号認定・2号許可は、誰が・どこに申請しますか？文京区の窓口と流れ",
    publishedAt: "2026-09-24",
    category: "売りにくい土地・建物",
    excerpt:
      "建築基準法第43条第2項には、道路に2m以上接していない敷地でも建築を認める第1号の認定と第2号の許可があります。基準は建築基準法施行規則第10条の3（第1号＝幅員4m以上の農道等に接し延べ面積500㎡以内など、第2号＝周囲に広い空地を有するなど）にあり、申請者は建築主で実務は建築士が進め、申請先は特定行政庁の文京区、第2号の許可には文京区建築審査会（委員5名・原則毎月第4水曜日）の同意が要ります。当社は可否を判断せず、役所調査と出口の比較、媒介を行います。",
    keywords: [
      "43条2項 認定 許可 誰が申請",
      "再建築不可 43条 但し書き 文京区",
      "建築審査会 文京区 43条2項2号",
      "建築基準法施行規則 10条の3 認定 基準",
      "再建築不可 建築士 特定行政庁 相談",
    ],
    tags: ["再建築不可", "43条2項", "建築審査会", "文京区"],
    locales: ["ja", "zh-tw"],
    localesWithTranslations: ["zh-tw"],
    hubLinks: ["/wakeari/saikenchiku-fuka"],
  },
  {
    file: "80-setback-42jo-2ko-doro-tochi-baikyaku-menseki.md",
    slug: "setback-42jo-2ko-doro-tochi-baikyaku-menseki",
    title: "42条2項道路のセットバックがある土地を売るとき、面積と価格はどう考えますか？",
    publishedAt: "2026-09-24",
    category: "売りにくい土地・建物",
    excerpt:
      "幅員4m未満の道に接する土地の多くは建築基準法第42条第2項の道路に面し、道の中心線から2m（がけ地・川沿いは4m）の線が道路境界線とみなされます。セットバック部分は敷地面積に算入されず（建築基準法施行令第2条第1項第1号）、建築物・擁壁を建てられません（同法第44条第1項）。売るときは登記簿の面積と建築上の敷地面積の違いを前提に価格の根拠を示し（宅地建物取引業法第34条の2第2項）、重要事項として法令上の制限を説明します（第35条第1項第2号）。中心線と後退幅は特定行政庁と土地家屋調査士・建築士が確定し、当社は個別の面積を算定しません。",
    keywords: [
      "セットバック 土地 売却 面積",
      "42条2項道路 セットバック 価格",
      "セットバック部分 敷地面積 算入 容積率",
      "2項道路 重要事項説明 法令上の制限",
      "セットバック 未後退 売却 文京区",
    ],
    tags: ["セットバック", "42条2項道路", "売却", "面積"],
    locales: ["ja", "zh-tw"],
    localesWithTranslations: ["zh-tw"],
    hubLinks: ["/wakeari/saikenchiku-fuka"],
  },
  {
    file: "81-gake-yoheki-tochi-baikyaku-bunkyo.md",
    slug: "gake-yoheki-tochi-baikyaku-bunkyo",
    title: "文京区のがけ・擁壁のある土地を売るとき、何を確認し、誰が安全性を判断しますか？",
    publishedAt: "2026-09-24",
    category: "売りにくい土地・建物",
    excerpt:
      "坂と高低差の多い文京区で、がけ・擁壁のある土地を売るときは、擁壁の安全性と建て替え時の要否が価格と買い手の範囲を左右します。東京都建築安全条例第6条は高さ2mを超えるがけの下端から高さの2倍以内に建築・造成する場合に高さ2mを超える擁壁を求め、高さ2m超の擁壁は建築基準法第88条第1項・施行令第138条第1項第5号により確認の対象、がけ崩れのおそれがあれば擁壁等の措置が要ります（第19条第4項）。2024年7月31日から文京区全域が盛土規制法の宅地造成等工事規制区域です。安全性は建築士と特定行政庁が判断し、当社は書類の整理・役所調査・重要事項説明・出口の比較を行います。",
    keywords: [
      "擁壁 土地 売却 文京区",
      "がけ条例 東京都建築安全条例 6条 売却",
      "擁壁 検査済証 ない 売れる",
      "盛土規制法 文京区 規制区域 売却",
      "擁壁 安全性 誰が判断 建築士",
    ],
    tags: ["がけ", "擁壁", "盛土規制法", "文京区", "売却"],
    locales: ["ja", "zh-tw"],
    localesWithTranslations: ["zh-tw"],
    hubLinks: ["/wakeari"],
  },
  {
    file: "82-shozai-fumei-kyoyusha-mochibun-shutoku-joto.md",
    slug: "shozai-fumei-kyoyusha-mochibun-shutoku-joto",
    title: "所在の分からない共有者がいる土地・家は売れますか？改正民法の持分取得・譲渡の制度",
    publishedAt: "2026-09-24",
    category: "売りにくい土地・建物",
    excerpt:
      "共有者の一人の所在が分からない土地・家は、売却に全員の同意が要る（民法第251条第1項）ため、そのままでは売れません。令和3年法律第24号による改正民法（2023年4月1日施行）で、所在等不明共有者の持分を裁判所の決定で取得する制度（第262条の2）と、持分を含めて第三者に譲渡する権限を得る制度（第262条の3）ができ、時価相当額を供託して進めます。相続で共有になった不動産は相続開始から10年を経過していないと使えない場面があります。申立ての代理は弁護士、登記は司法書士が担い、当社は裁判手続を代理せず、売れる形が整った後の査定・媒介と段取りの整理を行います。",
    keywords: [
      "共有者 所在不明 不動産 売却",
      "所在等不明共有者 持分 取得 民法 262条の2",
      "所在等不明共有者 持分 譲渡 262条の3 供託",
      "共有者 行方不明 実家 売れない",
      "相続 10年 共有 持分 裁判",
    ],
    tags: ["共有", "所在不明", "民法改正", "売却"],
    locales: ["ja", "zh-tw"],
    localesWithTranslations: ["zh-tw"],
    hubLinks: ["/wakeari/kyoyu"],
  },
  {
    file: "83-shakuchiken-sokochi-douji-baikyaku-touka-koukan.md",
    slug: "shakuchiken-sokochi-douji-baikyaku-touka-koukan",
    title: "借地権と底地の同時売却・等価交換は、地主と借地人の両方にとってどんな形ですか？",
    publishedAt: "2026-09-24",
    category: "売りにくい土地・建物",
    excerpt:
      "借地権の譲渡には地主の承諾（民法第612条第1項）が要り、承諾がなければ裁判所の許可（借地借家法第19条第1項）という手続になる一方、底地は借地人がいる限り自由に使えず、単独ではどちらも買い手が限られます。同時売却は地主と借地人がそろって第三者に売り完全所有権として渡して代金を分ける形、等価交換は借地権の一部と底地の一部を交換してそれぞれが完全所有権の土地を持つ形です。代金や交換の割合に決まった相場はなく、当社は媒介として双方の合意を書面にし、交渉の代理人にはなりません。紛争性は弁護士、測量・分筆は土地家屋調査士、登記は司法書士、税務は税理士へ。",
    keywords: [
      "借地権 底地 同時売却",
      "借地権 底地 等価交換 分け方",
      "地主 借地人 一緒に売る 代金 分け方",
      "底地 売却 借地人 承諾 民法 612条",
      "借地権 譲渡 許可 借地借家法 19条",
    ],
    tags: ["借地権", "底地", "同時売却", "等価交換"],
    locales: ["ja", "zh-tw"],
    localesWithTranslations: ["zh-tw"],
    hubLinks: ["/wakeari/shakuchi-sokochi"],
  },
  {
    file: "84-saikenchiku-fuka-kashite-mochitsuzukeru-reform-hani.md",
    slug: "saikenchiku-fuka-kashite-mochitsuzukeru-reform-hani",
    title: "再建築不可の家を貸して持ち続けるとき、建築確認が要る工事と要らない工事の線はどこですか？",
    publishedAt: "2026-09-24",
    category: "売りにくい土地・建物",
    excerpt:
      "再建築不可の家でも修繕して貸しながら持ち続けられます。接道義務（建築基準法第43条第1項）が効くのは新築・増築・改築・移転（第2条第13号）であり、修繕・模様替は建築に当たらないからです。ただし主要構造部の一種以上の過半を修繕・模様替する大規模の修繕・模様替（第2条第14号・第15号）は、二以上の階数を有するか延べ面積200㎡超の建築物で確認が要ります（第6条第1項第2号）。この線は令和4年法律第69号の改正が2025年4月1日に施行されて引かれ、改正前は木造2階建て住宅の大規模修繕は確認の対象外でした。判断は建築士と特定行政庁が行い、当社は貸す・売る・持つの比較と賃貸・売却の媒介を行います。",
    keywords: [
      "再建築不可 リフォーム どこまで",
      "再建築不可 貸す 修繕 建築確認",
      "大規模の修繕 模様替 建築確認 2階建て 2025年4月",
      "4号特例 縮小 リフォーム 確認申請",
      "再建築不可 定期借家 貸して持つ",
    ],
    tags: ["再建築不可", "リフォーム", "建築確認", "賃貸"],
    locales: ["ja", "zh-tw"],
    localesWithTranslations: ["zh-tw"],
    hubLinks: ["/wakeari/saikenchiku-fuka"],
  },
  {
    file: "85-cleaning-jo-bukken-youken-kyusuisui-shori.md",
    slug: "cleaning-jo-bukken-youken-kyusuisui-shori",
    title: "クリーニング所を開くとき、物件の用途地域と構造設備はどこを確認する？",
    publishedAt: "2026-09-24",
    category: "投資・事業用不動産",
    excerpt:
      "洗濯物を受け取って自分の店で洗う「クリーニング所」に使える物件は、用途地域と構造設備基準で絞られます。業務用の洗たく機を置いて洗う一般のクリーニング所は建築基準法上「原動機を使用する工場」として扱われるのが一般的で、無人コインランドリーや取次所とは用途地域の扱いが違います。開設はクリーニング業法第5条第1項の届出をあらかじめ都道府県知事へ出し、第5条の2の検査・確認を受けてから使えます。東京都文京区の宅地建物取引士兼行政書士が、契約前に確認できることを条文と厚生労働省・東京都の資料から整理します。",
    keywords: [
      "クリーニング所 物件",
      "クリーニング所 用途地域 工場",
      "クリーニング業法 開設届 5条",
      "クリーニング所 構造設備基準 洗場",
      "コインランドリー クリーニング所 違い",
    ],
    tags: ["事業用不動産", "許認可", "用途地域", "クリーニング業法"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "86-souzoku-fudosan-daisho-bunkatsu-hyoka-baikyaku.md",
    slug: "souzoku-fudosan-daisho-bunkatsu-hyoka-baikyaku",
    title: "相続不動産を売らずに分ける「代償分割」——評価はどう決め、売却は要る？",
    publishedAt: "2026-09-24",
    category: "相続",
    excerpt:
      "一人が相続不動産を引き継ぎ、他の相続人へ代償金を払って分けるのが代償分割です。取得者が代償金を用意できれば売らずに残せ、金額は相続人の合意で決めますが、相続税の課税価格の計算では相続税評価額との調整が要る場面があります（国税庁タックスアンサーNo.4173）。代償金を現金でなく別の不動産で払うと譲渡所得が課税され得る点まで、東京都文京区の宅地建物取引士兼行政書士が、評価の決め方と売却の要否を条文と国税庁の資料から整理します。",
    keywords: [
      "代償分割 不動産 評価",
      "代償分割 換価分割 違い",
      "代償金 相続税 課税価格 調整",
      "代償分割 代償財産 現物 譲渡所得",
      "相続不動産 売らずに 分ける",
    ],
    tags: ["相続", "代償分割", "不動産評価", "譲渡所得"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "87-game-center-fuei-5go-bukken-youto-menseki.md",
    slug: "game-center-fuei-5go-bukken-youto-menseki",
    title: "ゲームセンター・アミューズメント施設の物件はどこまで選べる？（風営法5号）",
    publishedAt: "2026-09-25",
    category: "投資・事業用不動産",
    excerpt:
      "ゲームセンター・アミューズメント施設は風営法第2条第1項第5号の遊技場（5号営業）で、物件を置ける場所は二重に絞られます。①建築基準法の用途地域で遊技場を建てられるか、②風営法第4条第2項にもとづく都道府県条例が定める営業制限地域（保全対象施設からの距離・住居系地域の除外）に触れないか。営業時間の原則深夜0時までの制限や、許可前に賃貸借契約を結ぶリスクの避け方まで、東京都文京区の宅地建物取引士兼行政書士が、契約前に確認できることを条文と条例から整理します。",
    keywords: [
      "ゲームセンター 物件 風営法",
      "風営法 5号営業 遊技場 用途地域",
      "ゲームセンター 保全対象施設 距離",
      "風営法 営業時間 午前0時 条例",
      "アミューズメント施設 許可 停止条件 特約",
    ],
    tags: ["事業用不動産", "許認可", "風営法", "用途地域"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "88-souzoku-shiyo-taishaku-tochi-baikyaku-nagare.md",
    slug: "souzoku-shiyo-taishaku-tochi-baikyaku-nagare",
    title: "親族にタダで貸していた「使用貸借」の土地を相続した——売るには何から？",
    publishedAt: "2026-09-25",
    category: "相続",
    excerpt:
      "親が親族・知人にタダで貸していた土地を相続したら、まず「使用貸借（無償）」と「賃貸借（有償）」の違いを押さえます。使用貸借には借地借家法の保護が及ばず、借主の死亡で原則終了します（民法第597条第3項）が、貸主（親）が亡くなっても終了せず相続人が貸主の地位を承継します（第896条）。借主が使い続けたまま売る場合の説明・価格、明け渡しは弁護士の領域であること、相続登記を先に済ませる理由まで、東京都文京区の宅地建物取引士兼行政書士が民法の条文から整理します。",
    keywords: [
      "使用貸借 土地 相続 売却",
      "使用貸借 賃貸借 違い 借地借家法",
      "使用貸借 借主の死亡 民法597条3項",
      "使用貸借 貸主 死亡 相続 896条",
      "使用貸借 土地 明け渡し 弁護士",
    ],
    tags: ["相続", "使用貸借", "借地借家法", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "89-shuzo-craft-beer-jozosho-bukken-youken.md",
    slug: "shuzo-craft-beer-jozosho-bukken-youken",
    title: "クラフトビール醸造所（酒類製造）を開く物件は何を確認すればいいですか？",
    publishedAt: "2026-09-26",
    category: "投資・事業用不動産",
    excerpt:
      "クラフトビール醸造所（酒類製造）の物件で先に効くのは、①用途地域（醸造所は建築基準法別表第二の「工場」で、作業場の床面積と危険性・環境影響で置ける区域が絞られる）②建物側の要件（タンクを載せる床荷重・天井高・電気容量・冷蔵/貯蔵区画）③醸造排水（BODが高く水質汚濁防止法の特定施設＋下水道の規制がかかる）④酒類製造免許の最低製造数量（ビールは年60キロリットル、発泡酒は年6キロリットル）の4点です。免許は所轄税務署（国税庁）の所管で宅建業者・行政書士の業務範囲外。東京都文京区の宅地建物取引士兼行政書士が、契約前に確認できることを条文から整理します。",
    keywords: [
      "クラフトビール 醸造所 物件",
      "酒類製造免許 最低製造数量 ビール 発泡酒",
      "醸造所 用途地域 工場 建築基準法",
      "醸造排水 BOD 水質汚濁防止法 特定施設",
      "ブルーパブ タップルーム 飲食店営業許可",
    ],
    tags: ["事業用不動産", "許認可", "用途地域", "酒税法"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "90-souzoku-tochi-tehanasu-kokko-kizoku-baikyaku-hikaku.md",
    slug: "souzoku-tochi-tehanasu-kokko-kizoku-baikyaku-hikaku",
    title: "相続した土地は国庫帰属で手放すのと売るのとどちらが得ですか？",
    publishedAt: "2026-09-26",
    category: "相続",
    excerpt:
      "使い道のない相続した土地を手放すには、国に引き取ってもらう相続土地国庫帰属制度と、市場で売る2つの道があります。国庫帰属は審査手数料が土地一筆あたり1万4000円、承認されると負担金が原則20万円かかる「払って手放す」制度で、市場で売れる土地なら手取りが残ります。まず市場で売れるかを査定で見極め、売れないなら国庫帰属や引き取りを検討する順番が現実的です。東京都文京区の宅地建物取引士兼行政書士が、手放す費用と売る手取りを並べて判断材料を整理します。",
    keywords: [
      "相続 土地 手放す 国庫帰属 売却 比較",
      "相続土地国庫帰属 負担金 20万円 審査手数料",
      "国庫帰属 却下事由 不承認事由 使えない土地",
      "低未利用土地 100万円控除 措置法35条の3",
      "売れない土地 寄付 引き取りサービス",
    ],
    tags: ["相続", "国庫帰属", "売却", "税制特例"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "91-doubutsu-byoin-bukken-youken-kaisetsu-todokede.md",
    slug: "doubutsu-byoin-bukken-youken-kaisetsu-todokede",
    title: "動物病院を開くための物件はどう選ぶ？獣医療法の診療施設と構造の要件",
    publishedAt: "2026-09-27",
    category: "投資・事業用不動産",
    excerpt:
      "動物病院（獣医師が診療を行う診療施設）の物件で先に効くのは、①用途地域で「動物病院」を置けるか（建築基準法上は診療所ではなく店舗に準じて扱われることが多く、住居専用地域では制限を受ける）②獣医療法の構造設備の基準（消毒・逸走防止・伝染性疾患の隔離、手術を行うなら内壁と床の耐水性、調剤を行うなら冷暗貯蔵）を満たせる素地があるか③排水・防音・臭気で近隣とぶつからないか、の3点です。診療施設開設届（獣医療法第3条）は開設後10日以内の事後届出。東京都文京区の宅地建物取引士兼行政書士が、契約前に確認できることを条文から整理します。",
    keywords: [
      "動物病院 物件",
      "獣医療法 診療施設 開設届",
      "診療施設 構造設備 手術室 耐水",
      "動物病院 用途地域 建築基準法",
      "診療施設開設届 10日以内 都道府県知事",
    ],
    tags: ["事業用不動産", "許認可", "用途地域", "獣医療法"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "92-souzoku-fudosan-nozei-shikin-baikyaku-schedule.md",
    slug: "souzoku-fudosan-nozei-shikin-baikyaku-schedule",
    title: "相続税の納税資金を不動産の売却でつくるには？10か月の期限から逆算する段取り",
    publishedAt: "2026-09-27",
    category: "相続",
    excerpt:
      "相続した不動産を売って相続税の納税資金をつくるなら、起点は申告・納付の期限＝相続の開始があったことを知った日の翌日から10か月（相続税法第27条・第33条）です。ここから逆算すると売却活動に使える期間は実質半年ほど。段取りは「相続登記→査定・売り出し→売買契約→決済・納税」で、登記は司法書士、税額と特例の判断は税理士、遺産分割の紛争は弁護士へ。相続開始から3年10か月以内の売却なら取得費加算（措置法第39条）で譲渡税を抑えられる余地があり、間に合わないときは延納・物納も。東京都文京区の宅地建物取引士兼行政書士が条文から整理します。",
    keywords: [
      "相続税 納税資金 不動産 売却",
      "相続税 申告期限 10か月 相続税法27条",
      "取得費加算 措置法39条 3年10か月",
      "相続税 延納 物納 相続税法38条 41条",
      "小規模宅地等の特例 売却 保有継続",
    ],
    tags: ["相続", "相続税", "売却", "税制特例"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "93-tsusho-kaigo-dayservice-bukken-kinou-kunren-shitsu.md",
    slug: "tsusho-kaigo-dayservice-bukken-kinou-kunren-shitsu",
    title: "通所介護（デイサービス）の物件要件は？機能訓練室・入浴設備・送迎車の駐車場から見る",
    publishedAt: "2026-09-28",
    category: "投資・事業用不動産",
    excerpt:
      "通所介護（デイサービス）の物件で先に効くのは、①用途地域（デイサービスは建築基準法上「児童福祉施設等」に含まれる老人福祉施設として扱われるのが一般的で、工業専用地域を除きおおむね建てられる）②食堂と機能訓練室の合計面積が「3㎡×利用定員」以上とれるか（指定居宅サービス等基準〈平成11年厚生省令第37号〉第95条）③静養室・相談室・事務室、入浴介助をするなら入浴設備④送迎車の駐車と車寄せの動線、の4点です。既存建物を200㎡超で使うなら用途変更の確認申請が要ることもあります。東京都文京区の宅地建物取引士兼行政書士が、契約前に確認できることを条文から整理します。",
    keywords: [
      "通所介護 デイサービス 物件",
      "デイサービス 設備基準 機能訓練室 食堂 3平方メートル",
      "通所介護 用途地域 老人福祉施設 児童福祉施設等",
      "デイサービス 入浴設備 静養室 相談室",
      "デイサービス 送迎車 駐車場 車寄せ",
    ],
    tags: ["事業用不動産", "許認可", "用途地域", "介護保険"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "94-kaigai-buyer-it-jusetsu-online-yoken.md",
    slug: "kaigai-buyer-it-jusetsu-online-yoken",
    title: "海外に住む買主へオンラインで重要事項説明（IT重説）はできる？宅建業法上の要件と本人確認",
    publishedAt: "2026-09-28",
    category: "投資・事業用不動産",
    excerpt:
      "海外に住む買主へのオンラインの重要事項説明（IT重説）は、売買でも認められています。国土交通省は不動産の売買取引に係るIT重説を令和3年（2021年）3月30日から本格運用しており、海外在住者も対象です。要件は、宅建士と買主が書類・映像を視認でき双方向でやりとりできる環境、重要事項説明書等の事前送付・受領、宅地建物取引士証の画面上の提示が柱。重要事項説明書（宅建業法第35条）・37条書面は、令和4年5月18日施行の改正で相手方の承諾を得て電子交付できます。東京都文京区の宅地建物取引士兼行政書士が、本人確認と署名証明の段取りまで条文から整理します。",
    keywords: [
      "IT重説 海外 買主 オンライン 重要事項説明",
      "IT重説 売買 令和3年3月30日 本格運用",
      "宅建業法35条 37条 電子交付 令和4年5月18日",
      "海外在住 本人確認 犯収法 非対面",
      "署名証明 サイン証明 在外公館 実印 印鑑証明",
    ],
    tags: ["投資・事業用不動産", "IT重説", "重要事項説明", "非居住者", "中国語圏"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi"],
  },
  {
    file: "95-josanjo-kaisetsu-bukken-youken-iryoho.md",
    slug: "josanjo-kaisetsu-bukken-youken-iryoho",
    title: "助産所を開くための物件は何を満たせばよいか──医療法の要件（入所9人以下・分べん室・嘱託医師）",
    publishedAt: "2026-09-29",
    category: "投資・事業用不動産",
    excerpt:
      "助産所（分娩・産後ケア）の物件でまず効くのは医療法の3点です。入所は9人まで（妊婦・産婦・じよく婦10人以上の入所施設を有してはならない＝医療法第2条第2項）、分娩を取り扱うなら床面積9平方メートル以上の分べん室と入所室の床面積（一母子6.3平方メートル以上、内法測定＝施行規則第17条）、そして嘱託する産科・産婦人科の医師と緊急時の病院の確保（第19条・施行規則第15条の2）。診療所と違い医師は常駐せず、開設者が助産師なら届出、助産師でない事業者なら許可。東京都文京区の宅地建物取引士兼行政書士が、物件で確認できることを条文から整理します。",
    keywords: [
      "助産所 物件 要件",
      "助産所 開設 届出 許可 医療法",
      "助産所 分べん室 入所室 床面積",
      "助産所 嘱託医師 産科 産婦人科",
      "助産所 入所 9人 10人 医療法2条",
    ],
    tags: ["事業用不動産", "許認可", "医療法", "助産所"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "96-chugokugo-buyer-shinchiku-aota-tetsukekin-hozen.md",
    slug: "chugokugo-buyer-shinchiku-aota-tetsukekin-hozen",
    title: "新築の「青田売り」を買う中国語圏バイヤーが確認する手付金等の保全（宅建業法41条・41条の2）",
    publishedAt: "2026-09-29",
    category: "投資・事業用不動産",
    excerpt:
      "完成前の新築（青田売り）を買うとき、買主が支払う手付金等は宅地建物取引業法の「手付金等の保全措置」で守られます。売主が宅建業者で買主が宅建業者でないとき（第78条第2項）に働き、工事完了前（未完成）は第41条、完了後（完成）は第41条の2が根拠で保全の方法が違います。未完成は銀行等の保証委託・保証保険の2つのみ、完成はこれに指定保管機関の寄託が加わります。保全が要る額の線引きと、契約前に確認すべき書類、登記・税・海外送金の振り分けを、東京都文京区の宅地建物取引士兼行政書士が条文から整理します。",
    keywords: [
      "青田売り 手付金 保全措置",
      "宅建業法 41条 41条の2 手付金等の保全",
      "未完成物件 完成物件 保全 方法 違い",
      "手付金等 保全 5パーセント 10パーセント 1000万円",
      "中国語圏 買主 新築 マンション 非居住者",
    ],
    tags: ["投資・事業用不動産", "手付金等の保全", "重要事項説明", "非居住者", "中国語圏"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi"],
  },
  {
    file: "97-jidosha-shitei-seibi-minkan-shaken-bukken-setsubi.md",
    slug: "jidosha-shitei-seibi-minkan-shaken-bukken-setsubi",
    title: "民間車検場（指定自動車整備事業）にできる物件は？認証工場との違いと設備・敷地要件",
    publishedAt: "2026-09-30",
    category: "投資・事業用不動産",
    excerpt:
      "民間車検場（指定自動車整備事業、道路運送車両法第94条の2）にできる物件は、①まず認証工場の要件を満たすこと②完成検査場（検査ラインが取れる長さ・天井高）が取れる敷地か③ブレーキテスタ等の検査用機械器具を据えられる床・電源か、の3点で決まります。指定は地方運輸局長が行い、自動車検査員の選任も要ります。認証工場より一段重い要件を、東京都文京区の宅地建物取引士兼行政書士が道路運送車両法・指定自動車整備事業規則・建築基準法の条文から契約前に確認できる形で整理します。",
    keywords: [
      "民間車検場 物件",
      "指定自動車整備事業 第94条の2 指定",
      "指定工場 認証工場 違い",
      "完成検査場 検査ライン 面積 天井高",
      "自動車検査員 保安基準適合証",
    ],
    tags: ["事業用不動産", "許認可", "用途地域", "自動車整備"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "98-souzoku-kubun-shoyu-office-tenant-baikyaku.md",
    slug: "souzoku-kubun-shoyu-office-tenant-baikyaku",
    title: "相続した「区分所有オフィス（テナント1室）」を売るには？賃貸借の承継と管理組合の実務",
    publishedAt: "2026-09-30",
    category: "相続",
    excerpt:
      "相続した賃貸中の区分所有オフィス（テナント1室）は、賃貸人たる地位も含めて相続人が当然に承継します（民法第896条）。売るときは買主に賃貸人たる地位が移り、テナントに対抗するには所有権移転登記が要ります（民法第605条の2）。売る前に確認するのは、管理規約で事業用に使えるか・管理費と修繕積立金の滞納がないか・テナント契約の中身の3点。住宅マンションより買主が限られ価格は賃料（利回り）で決まりやすい点まで、東京都文京区の宅地建物取引士兼行政書士が区分所有法・民法・不動産登記法の条文から整理します。",
    keywords: [
      "区分所有 オフィス 相続 売却",
      "賃貸中 テナント 相続 承継",
      "賃貸人たる地位の移転 民法605条の2",
      "区分所有法 管理費 修繕積立金 滞納 承継",
      "相続登記 義務化 2024 オーナーチェンジ",
    ],
    tags: ["相続", "区分所有", "事業用不動産", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "99-kyoshujo-shitei-bukken-course-kyoshitsu-youken.md",
    slug: "kyoshujo-shitei-bukken-course-kyoshitsu-youken",
    title: "指定自動車教習所にできる物件は？コース・技能/学科教室・休憩室の面積と用途地域",
    publishedAt: "2026-10-01",
    category: "投資・事業用不動産",
    excerpt:
      "指定自動車教習所にできる物件は、①用途地域（自動車教習所は第一種住居地域で床面積3,000㎡以下、第二種住居・準住居・近隣商業・商業・準工業・工業・工業専用では制限なしで建てられ、低層・中高層住居専用・田園住居では建てられない。建築基準法別表第二）②コース（走路）の広さ（指定自動車教習所に関する内閣府令で原則8,000㎡以上、専ら大型・普通自動二輪免許を扱う教習所は3,500㎡以上）③学科教室・待合・休憩室・便所がとれる建物か、の3点でおおむね決まります。物件段階で見当はつけられますが、指定の可否の最終確認は都道府県公安委員会です。東京都文京区の宅地建物取引士兼行政書士が道路交通法・建築基準法・内閣府令の条文から整理します。",
    keywords: [
      "指定自動車教習所 物件",
      "自動車教習所 用途地域 建築基準法",
      "指定自動車教習所 コース 面積 8000平方メートル",
      "学科教室 技能教習 休憩室 面積",
      "届出教習所 指定教習所 違い",
    ],
    tags: ["事業用不動産", "許認可", "用途地域", "自動車教習所"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "100-souzoku-jikobukken-shinriteki-kashi-kokuchi-baikyaku.md",
    slug: "souzoku-jikobukken-shinriteki-kashi-kokuchi-baikyaku",
    title: "相続した実家が「事故物件」だった——売るときの告知義務と段取りはどうなりますか？",
    publishedAt: "2026-10-01",
    category: "相続",
    excerpt:
      "相続した実家で過去に人が亡くなっていても、売るときに常に告げなければならないわけではありません。国土交通省「宅地建物取引業者による人の死の告知に関するガイドライン」（令和3年10月）は、自然死・日常生活の中での不慮の死は原則として告げなくてよいとし、自殺・他殺等や特殊清掃等が行われた場合を告知の対象とします。賃貸では事案から概ね3年の経過が目安ですが、売買にはこの年数の区切りがありません。買主から問われた場合や社会的影響が大きい場合は期間・死因にかかわらず告げます。告知を怠ると契約不適合責任・損害賠償の問題になり得る点（民法第562条〜第564条・第566条）まで、東京都文京区の宅地建物取引士兼行政書士がガイドラインと条文から整理します。",
    keywords: [
      "事故物件 相続 売却 告知義務",
      "人の死の告知に関するガイドライン 国土交通省",
      "心理的瑕疵 自然死 自殺 特殊清掃",
      "賃貸 概ね3年 売買 告知 期間",
      "契約不適合責任 民法566条 告知書 重要事項説明",
    ],
    tags: ["相続", "事故物件", "心理的瑕疵", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "101-chuka-shihon-kisei-soukin-nihon-fudosan-kessai.md",
    slug: "chuka-shihon-kisei-soukin-nihon-fudosan-kessai",
    title: "中国本土の資本規制（年5万ドル枠）があるのに、日本の不動産をどう決済するのか",
    publishedAt: "2026-10-02",
    category: "投資・事業用不動産",
    excerpt:
      "中国本土の個人が国外へ送れる外貨は、便利化額度（結售・結購とも1人あたり年間で等値5万米ドル）という狭い枠に収まり、しかもこの枠内の購汇は『境外での不動産購入』という資本項目には使えません。だから日本の不動産決済は、手付・残代金をいつ・どの原資で送れるかを契約前に見極めることが出発点になります。東京都文京区の宅地建物取引士兼行政書士が、中国側の資本規制と日本側の決済スケジュールの両面から、送金可否の見極めと日本側の外為法報告を条文と公的資料から整理します。",
    keywords: [
      "中国 個人 外貨 5万ドル 便利化額度",
      "購汇 境外买房 資本項目 使えない",
      "日本 不動産 決済 手付 残代金 送金",
      "非居住者 不動産取得 外為法 55条の3 20日",
      "台湾 香港 結匯 匯出 額度 違い",
    ],
    tags: ["投資・事業用不動産", "非居住者", "外為法", "中国語圏"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi"],
  },
  {
    file: "102-einou-taiyoko-nochi-ichiji-tenyo-bukken.md",
    slug: "einou-taiyoko-nochi-ichiji-tenyo-bukken",
    title: "営農型太陽光（ソーラーシェアリング）を置ける農地の条件とは",
    publishedAt: "2026-10-02",
    category: "投資・事業用不動産",
    excerpt:
      "営農型太陽光（ソーラーシェアリング）は、農地を宅地などへ全面転用するのではなく、支柱の基礎部分だけを農地法の一時転用許可で使い、下部では営農を続ける仕組みです。だから第一種農地など通常は転用が難しい農地でも、一定の要件を満たせば設置できる余地があります。鍵は、下部農地の収量がおおむね2割以上減らないこと。東京都文京区の宅地建物取引士兼行政書士が、農林水産省のガイドラインと農地法の条文から、一時転用許可の期間（原則3年・最長10年）と営農継続の要件を整理します。",
    keywords: [
      "営農型太陽光 農地 条件",
      "ソーラーシェアリング 一時転用許可 農地法4条 5条",
      "営農型 単収 2割 減少しない 8割",
      "一時転用 3年 10年 更新 認定農業者",
      "第一種農地 農用地区域 営農型 設置",
    ],
    tags: ["投資・事業用不動産", "許認可", "農地", "農地法"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku", "/toushi"],
  },
  {
    file: "103-nihongo-gakko-nintei-kikan-kousha-bukken-youken.md",
    slug: "nihongo-gakko-nintei-kikan-kousha-bukken-youken",
    title: "認定日本語教育機関の校舎物件はどう選ぶ？校地・校舎の面積要件と用途地域",
    publishedAt: "2026-10-03",
    category: "投資・事業用不動産",
    excerpt:
      "2024年4月施行の認定日本語教育機関制度では、校舎は認定基準（令和5年文部科学省令第40号）で面積115㎡以上かつ同時に授業を受ける生徒1人あたり2.3㎡以上が求められ、校地・校舎は原則として設置者が自ら所有し抵当権等の負担がないことが前提です（やむを得ない事情があれば例外あり）。用途地域の制限は建築基準法第48条・別表第二で決まり、各種学校に当たる場合は低層住居専用地域等では建てられません。東京都文京区の宅地建物取引士兼行政書士が、契約前に確認できることを認定基準と建築基準法の条文から整理します。",
    keywords: [
      "日本語学校 校舎 物件",
      "認定日本語教育機関 認定基準 校舎 115平方メートル",
      "日本語学校 用途地域 各種学校 建築基準法48条",
      "校地 校舎 自己所有 賃貸借 認定",
      "日本語教育機関認定法 令和5年法律第41号 施行",
    ],
    tags: ["事業用不動産", "許認可", "用途地域", "日本語学校"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "104-souzoku-tower-mansion-reiwa6-hyoka-baikyaku.md",
    slug: "souzoku-tower-mansion-reiwa6-hyoka-baikyaku",
    title: "相続したタワーマンションを売るなら？令和6年の居住用区分所有財産の新評価と売却の段取り",
    publishedAt: "2026-10-03",
    category: "相続",
    excerpt:
      "令和6年（2024年）1月1日以後に相続・遺贈・贈与で取得した居住用のタワーマンション等は、国税庁の通達「居住用の区分所有財産の評価について」（令和5年9月28日付）により相続税評価の計算が変わりました。市場価格と評価額の開きが大きい住戸は、評価額が市場価格のおおむね6割水準まで引き上げられます。ただしこれは相続税評価の枠組みの話で、実際に売れる価格とは別物です。東京都文京区の宅地建物取引士兼行政書士が、評価通達の要点と、管理費・修繕積立金の精算を含む売却の段取りを整理します。",
    keywords: [
      "タワーマンション 相続 売却",
      "居住用の区分所有財産の評価 通達 令和6年",
      "評価乖離率 評価水準 区分所有補正率",
      "マンション 管理費 修繕積立金 滞納 承継 区分所有法8条",
      "相続登記 義務化 2024 タワマン 売却",
    ],
    tags: ["相続", "タワーマンション", "相続税評価", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "105-gasoline-stand-atochi-chika-tank-tenyo-bukken.md",
    slug: "gasoline-stand-atochi-chika-tank-tenyo-bukken",
    title: "ガソリンスタンド跡地を事業用に使うとき、地下タンクと土壌はどう確認する？",
    publishedAt: "2026-10-04",
    category: "投資・事業用不動産",
    excerpt:
      "廃業したガソリンスタンドの跡地を倉庫・店舗・ロードサイド店に転用・購入するなら、契約前に①地下タンクの現況と消防法の廃止届、②土壌汚染のおそれと調査の要否、③用途地域の3点を確かめます。給油所の地下タンク・給油設備は水質汚濁防止法の『有害物質使用特定施設』に当たらないのが一般的で、廃業しても土壌汚染対策法第3条の調査義務は原則かかりません。入口は第4条の届出と自治体の条例、売買での自主調査です。東京都文京区の宅地建物取引士兼行政書士が、消防法・土壌汚染対策法・建築基準法の条文から確認手順を整理します。",
    keywords: [
      "ガソリンスタンド跡地 転用",
      "給油所 地下タンク 撤去 残置",
      "ガソリンスタンド 土壌汚染 調査",
      "土壌汚染対策法 3条 4条 有害物質使用特定施設",
      "消防法 12条の6 廃止届 危険物施設",
    ],
    tags: ["事業用不動産", "許認可", "消防法", "土壌汚染"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "106-jinko-toseki-clinic-bukken-youken-kyusuihaisui.md",
    slug: "jinko-toseki-clinic-bukken-youken-kyusuihaisui",
    title: "人工透析クリニックの物件は何が特殊か──給排水・RO水処理・電源・床荷重",
    publishedAt: "2026-10-06",
    category: "投資・事業用不動産",
    excerpt:
      "透析クリニックでは、医療法上の施設基準に加え、給排水・RO装置・電源・床荷重を契約前に確認します。入院病床の有無と地域規制も分けて調べ、必要容量は機器仕様と建物に基づき設計者が算定します。",
    keywords: [
      "人工透析 クリニック 物件",
      "透析クリニック RO水処理装置 給排水",
      "透析 クリニック 電源容量 非常電源 床荷重",
      "診療所 用途地域 建築基準法48条 別表第二",
      "下水道法 12条 除害施設 透析排水",
    ],
    tags: ["事業用不動産", "許認可", "用途地域", "医療法"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "107-chugokugo-buyer-kanri-kiyaku-shuzen-keikaku-check.md",
    slug: "chugokugo-buyer-kanri-kiyaku-shuzen-keikaku-check",
    title: "中国語圏の買主は中古マンションの管理規約と修繕計画をどこまで確認すべきか",
    publishedAt: "2026-10-06",
    category: "投資・事業用不動産",
    excerpt:
      "中古マンションは、管理規約・修繕計画・会計と滞納を契約前に読みます。規約変更は2026年4月施行の改正後の決議要件も確認し、海外居住者は国内管理人と税の納税管理人を分けて検討します。",
    keywords: [
      "中古マンション 管理規約 修繕計画 確認",
      "長期修繕計画 修繕積立金 値上げ 一時金",
      "管理規約 民泊 禁止 住宅宿泊事業法",
      "滞納 管理費 区分所有法 8条 特定承継人",
      "中国語圏 買主 区分マンション 重要事項説明",
    ],
    tags: ["投資・事業用不動産", "区分所有法", "管理規約", "中国語圏"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi"],
  },
  {
    file: "108-hikyojusha-baibai-baishu-gensen-10-21-chugokugo.md",
    slug: "hikyojusha-baibai-baishu-gensen-10-21-chugokugo",
    title: "非居住者（中国・台湾の売主）から日本の不動産を買うとき、買主に源泉徴収義務がある",
    publishedAt: "2026-10-07",
    category: "投資・事業用不動産",
    excerpt:
      "非居住者（海外に生活の本拠を置く中国本土・台湾の売主など）から日本の土地建物を買うとき、源泉徴収をするのは売主ではなく買主です。買主は代金支払時に10.21%（所得税10%＋復興特別所得税）を天引きし、翌月10日までに税務署へ納めます。ただし個人が自己・親族の居住用に買い、対価が1億円以下なら不要。東京都文京区の宅地建物取引士兼行政書士が、所得税法212条1項・施行令281条の3・国税庁タックスアンサーNo.2879から、買主が負う購入時の源泉徴収義務と居住用1億円以下の例外を整理します。税額の算定・還付は税理士、登記との関係は司法書士へ分離受任でご案内します。",
    keywords: [
      "非居住者 不動産 購入 源泉徴収 買主",
      "非居住者 土地 譲渡 源泉徴収 10.21%",
      "所得税法212条 源泉徴収 国内源泉所得",
      "源泉徴収 不要 居住用 1億円以下 施行令281条の3",
      "中国 台湾 売主 日本 不動産 買主 源泉徴収",
    ],
    tags: ["投資・事業用不動産", "源泉徴収", "非居住者", "中国語圏"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi"],
  },
  {
    file: "109-shuro-keizoku-shien-a-bukken-youto-chiiki.md",
    slug: "shuro-keizoku-shien-a-bukken-youto-chiiki",
    title: "就労継続支援A型の事業所に使える物件の要件（B型との違いで変わる点）",
    publishedAt: "2026-10-07",
    category: "投資・事業用不動産",
    excerpt:
      "就労継続支援A型の物件は、B型と同じ建築基準法上の『児童福祉施設等』として扱われ、用途地域・用途変更・採光・避難・消防の確認手順もB型と共通です。違いが出るのは物件より運営――A型は利用者と雇用契約を結ぶため最低賃金が適用され、働く場としての動線・設備が要る点。定員もA型10人以上・B型20人以上と異なります。東京都文京区の宅地建物取引士兼行政書士が、障害者総合支援法・指定基準省令・建築基準法施行令19条・消防法施行令別表第一から契約前の確認手順を整理します。指定申請は行政書士、雇用・最低賃金は社労士、登記は司法書士へ分離受任でご案内します。",
    keywords: [
      "就労継続支援A型 物件 要件",
      "就労継続支援A型 B型 違い 物件",
      "障害福祉サービス 用途地域 建築基準法施行令19条 児童福祉施設等",
      "就労継続支援 消防法施行令 別表第一 6項ハ",
      "A型 雇用契約 最低賃金 減額特例 最低賃金法7条",
    ],
    tags: ["投資・事業用不動産", "許認可", "用途地域", "障害福祉"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "110-ninka-hoikusho-20nin-bukken-youto-engei.md",
    slug: "ninka-hoikusho-20nin-bukken-youto-engei",
    title: "認可保育所（定員20名以上）を開く物件はどう選ぶ？小規模保育との物件要件の違い",
    publishedAt: "2026-10-08",
    category: "投資・事業用不動産",
    excerpt:
      "定員20名以上の認可保育所は、受入年齢別の面積、園庭等、階数別の避難・防火を確認します。2階と3階以上の国基準は異なり、東京では都の現行基準と区の事前協議条件も契約前に確認します。",
    keywords: [
      "認可保育所 物件 定員20名",
      "保育所 設備基準 第32条 面積",
      "屋外遊戯場 代替地 近隣公園",
      "保育所 2階 避難 耐火 用途変更",
      "保育所 用途地域 消防 (6)項ハ",
    ],
    tags: ["事業用不動産", "許認可", "用途地域", "保育"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "111-keieikanri-zairyu-jimusho-bukken-youken-chugokugo.md",
    slug: "keieikanri-zairyu-jimusho-bukken-youken-chugokugo",
    title: "「経営・管理」在留資格のための事務所物件はどんな条件が要る？中国語圏の起業家向け物件選びの実務",
    publishedAt: "2026-10-08",
    category: "投資・事業用不動産",
    excerpt:
      "法人を設立して「経営・管理」の事務所を借りる場合は、独立した事業実体、事業用の使用権限、継続利用を契約前に確認します。物件確保と在留許可は別で、事業計画の作成支援と専門家確認も分けます。",
    keywords: [
      "経営管理ビザ 事務所 物件 要件",
      "経営・管理 在留資格 2025年改正 資本金3000万円",
      "経営管理 自宅兼事務所 バーチャルオフィス 不可",
      "経営管理 事業所 独立区画 法人名義 賃貸借",
      "中国 台湾 起業家 日本 会社設立 事務所",
    ],
    tags: ["投資・事業用不動産", "在留資格", "経営管理", "中国語圏"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "112-ginou-tokutei-ginou-ryo-shukusha-bukken-menseki-shobo.md",
    slug: "ginou-tokutei-ginou-ryo-shukusha-bukken-menseki-shobo",
    title: "技能実習・特定技能の外国人寮に使える賃貸物件の条件は？居室面積・消防・寄宿舎のチェック",
    publishedAt: "2026-10-08",
    category: "投資・事業用不動産",
    excerpt:
      "外国人寮は、在留制度の面積条件、労働法上の寄宿舎基準、建築・消防、貸主承諾を別に確認します。寝室と居室の計算対象は同じとは限らず、7.5㎡を満たすだけで両制度に使えるとはいえません。",
    keywords: [
      "外国人 寮 賃貸物件 要件",
      "技能実習 寝室 4.5平方メートル 宿泊施設",
      "特定技能 居室 7.5平方メートル 住居",
      "寄宿舎 共同住宅 消防法施行令 別表第一 5項ロ",
      "寄宿舎 用途地域 工業専用地域 建築基準法",
    ],
    tags: ["事業用不動産", "寄宿舎", "外国人材", "消防法"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "113-karaoke-box-tenpo-bukken-youto-shoubou-soon.md",
    slug: "karaoke-box-tenpo-bukken-youto-shoubou-soon",
    title: "カラオケボックス店を開く物件、用途地域と消防・騒音はどこまで確認すべきか",
    publishedAt: "2026-10-09",
    category: "投資・事業用不動産",
    excerpt:
      "カラオケ物件は、用途地域・床面積、個室の図面と営業方法、消防・騒音を契約前に確認します。第二種住居地域も条件付きの候補です。深夜の酒類・遊興がないことだけで風営法の許可不要とは判断できません。",
    keywords: [
      "カラオケボックス 物件 用途地域",
      "カラオケボックス 消防法施行令 別表第一 2項ニ 自動火災報知設備",
      "カラオケ 深夜 酒類提供飲食店営業 届出",
      "特定遊興飲食店営業 許可 遊興",
      "カラオケ 騒音 防音 生活環境保全条例",
    ],
    tags: ["事業用不動産", "許認可", "用途地域", "消防法"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "114-souzoku-bunke-nouka-jutaku-zokujinsei-baikyaku.md",
    slug: "souzoku-bunke-nouka-jutaku-zokujinsei-baikyaku",
    title: "相続した分家住宅・農家住宅は売れるのか、属人性のある建物の売却で詰まる点",
    publishedAt: "2026-10-09",
    category: "相続",
    excerpt:
      "分家住宅・農家住宅は、所有権を相続できることと第三者が住めることを分けて確認します。建築時の許可条件・所在地の基準・農地の現況を調べ、解体や賃貸も許可の見通しを確認してから選択肢を比較します。",
    keywords: [
      "分家住宅 売却 属人性",
      "農家住宅 第三者 売れない",
      "市街化調整区域 用途変更 都市計画法 42条 43条",
      "分家住宅 使用者制限 解除 開発審査会",
      "相続 調整区域 住宅 売却",
    ],
    tags: ["相続", "市街化調整区域", "都市計画法", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "115-sango-care-shukuhakugata-bukken-shisetsu-kijun-boshihokenho.md",
    slug: "sango-care-shukuhakugata-bukken-shisetsu-kijun-boshihokenho",
    title: "産後ケア（宿泊型）を始めるときの物件・施設基準は？母子保健法の実施基準と内見のチェックポイント",
    publishedAt: "2026-10-11",
    category: "投資・事業用不動産",
    excerpt:
      "母子保健法の短期入所型産後ケアでは、令和8年3月の国ガイドラインが看護職1名以上の24時間配置を示しています。対象施設の旅館業法・建築基準法上の扱いと、物件契約前の設備・自治体条件の確認事項を整理します。",
    keywords: [
      "産後ケア 宿泊型 物件",
      "母子保健法 17条の2 産後ケア事業",
      "産後ケア 施設基準 居室 沐浴",
      "産後ケア 用途変更 確認申請 建築基準法87条",
      "産後ケア 消防 旅館業 助産所 違い",
    ],
    tags: ["事業用不動産", "許認可", "用途地域", "母子保健法"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "116-souzoku-jikka-juutaku-loan-zansai-teitouken-massho-baikyaku.md",
    slug: "souzoku-jikka-juutaku-loan-zansai-teitouken-massho-baikyaku",
    title: "相続した実家に住宅ローンが残っていたら？抵当権の抹消と残債・団信・売却の進め方",
    publishedAt: "2026-10-11",
    category: "相続",
    excerpt:
      "団体信用生命保険が付いたローンは、債務者の死亡で保険金により完済されることが多く、その場合は抵当権を抹消して売れます。団信がない・残債が残るときは、金融機関と返済・任意売却を相談し、相続放棄の可能性があるなら売る前に弁護士へ確認します。東京都文京区の宅地建物取引士兼行政書士が、民法・不動産登記法・国税庁の資料から売るまでの順番を整理します。",
    keywords: [
      "相続 実家 住宅ローン 残債",
      "抵当権 抹消 相続 売却",
      "団体信用生命保険 団信 完済",
      "オーバーローン 任意売却 残債",
      "相続放棄 熟慮期間 民法915条 921条",
    ],
    tags: ["相続", "住宅ローン", "抵当権", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "117-chugokugo-buyer-shakuchiken-gainen-shutoku-dd.md",
    slug: "chugokugo-buyer-shakuchiken-gainen-shutoku-dd",
    title: "「借地権付き物件」を中国・台湾の顧客に説明する——普通借地と定期借地、取得時の確認事項",
    publishedAt: "2026-10-12",
    category: "投資・事業用不動産",
    excerpt:
      "借地権は他人の土地を借りて建物を所有する権利で、所有権と違い地代・契約期間・地主の承諾がついて回ります。普通借地権は更新で長く使え、定期借地権は期間満了で土地を返します。東京都文京区の宅地建物取引士兼行政書士が、残存期間・地代・承諾料・ローンの付きにくさという取得時の確認事項を、借地借家法と国税庁の資料から母国語で説明する材料として整理します。",
    keywords: [
      "借地権 中国語 説明",
      "普通借地権 定期借地権 違い",
      "借地借家法 存続期間 更新",
      "借地権 承諾料 譲渡承諾料",
      "借地権 住宅ローン 地主 承諾",
    ],
    tags: ["投資・事業用不動産", "借地権", "中国語圏", "非居住者"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi"],
  },
  {
    file: "118-souzoku-suuji-souzoku-jikka-baikyaku-nagare.md",
    slug: "souzoku-suuji-souzoku-jikka-baikyaku-nagare",
    title: "数次相続で相続人が増えた実家を売る——相続登記が未了のままどう進めるか",
    publishedAt: "2026-10-12",
    category: "相続",
    excerpt:
      "数次相続は、相続登記をしないうちに別の相続人も亡くなり、関与する相続人が増えた状態です。売るには相続登記が前提ですが、売買の準備は登記と並行できます。東京都文京区の宅地建物取引士兼行政書士が、相続人全員の意思確認・代表者への委任・費用と期間を民法・不動産登記法の条文から整理します。",
    keywords: [
      "数次相続 不動産 売却",
      "相続登記 未了 売る",
      "相続登記 義務化 3年 不動産登記法76条の2",
      "相続人 多数 代表者 委任",
      "数次相続 中間省略登記 登録免許税",
    ],
    tags: ["相続", "数次相続", "相続登記", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "119-souzoku-noyadate-taiyoko-fit-setsubi-tochi-baikyaku.md",
    slug: "souzoku-noyadate-taiyoko-fit-setsubi-tochi-baikyaku",
    title: "相続した野立て太陽光発電の土地と設備、売るときは何から手をつける？",
    publishedAt: "2026-10-13",
    category: "相続",
    excerpt:
      "相続した野立て太陽光は「土地」「設備」「FIT（事業計画）認定」の3つが別々に動きます。土地の売買仲介は当社、相続登記は司法書士、FIT認定の事業者変更は行政書士が書類作成で関与、設備の償却資産税や税の試算は税理士、境界確定は土地家屋調査士へ分けます。東京都文京区の宅地建物取引士兼行政書士が、再エネ特措法・不動産登記法・地方税法の条文から整理します。",
    keywords: [
      "相続 野立て 太陽光 売却",
      "FIT 事業計画認定 事業者変更 相続",
      "太陽光 発電設備 償却資産税",
      "再エネ特措法 第9条 第10条 変更認定",
      "太陽光 土地 設備 相続登記",
    ],
    tags: ["相続", "太陽光発電", "FIT認定", "償却資産税", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "120-chugokugo-oya-kodomo-ryugaku-sumai-shutoku-meigi.md",
    slug: "chugokugo-oya-kodomo-ryugaku-sumai-shutoku-meigi",
    title: "子の留学・就労のために日本の住まいを買う：親名義か子名義か、中国・台湾の親が最初に確かめること",
    publishedAt: "2026-10-13",
    category: "外国人の住まい",
    excerpt:
      "子の住まいを親名義で買うか子名義で買うかは、外為法の報告・贈与税・在留資格・将来の処分で効き方が変わります。物件探しと売買仲介は当社、贈与税や非居住者課税は税理士、子の在留資格との整合は行政書士、登記は司法書士へ分けます。東京都文京区の宅地建物取引士兼行政書士が、外為法・相続税法・入管法の枠組みから中国本土・台湾の親の確認事項を整理します。",
    keywords: [
      "子 留学 住まい 購入 親名義 子名義",
      "非居住者 不動産取得 外為法 報告",
      "中国 台湾 親 日本 不動産 購入",
      "みなし贈与 親 代金 子名義",
      "在留資格 留学 技人国 不動産 所有",
    ],
    tags: ["外国人の住まい", "中国語圏", "非居住者", "外為法", "在留資格"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/global"],
  },
  {
    file: "121-container-trailer-house-tenpo-bukken-kenchiku-kakunin-youto.md",
    slug: "container-trailer-house-tenpo-bukken-kenchiku-kakunin-youto",
    title: "コンテナ・トレーラーハウスで店舗や事務所を開くとき、物件・土地選びで何を確認すればよいですか",
    publishedAt: "2026-10-14",
    category: "投資・事業用不動産",
    excerpt:
      "コンテナやトレーラーハウスは、随時かつ任意に移動できる状態なら建築物に当たらず、土地に定着して継続使用すれば建築基準法の建築物として建築確認や用途地域の制限がかかります。物件・土地選びはこの線引きが起点です。東京都文京区の宅地建物取引士兼行政書士が、建築基準法・都市計画法・地方税法の条文と国の技術的助言から契約前に確認できることを整理します。建築物該当性と用途地域の最終判断は建築士・特定行政庁、営業許可は行政書士、固定資産税の課税区分は税理士・市区町村、定着物の登記は司法書士へ分離受任でご案内します。",
    keywords: [
      "コンテナ 店舗 建築確認",
      "トレーラーハウス 建築物 該当性",
      "トレーラーハウス 市街化調整区域 建築許可",
      "コンテナ 固定資産税 家屋 車両",
      "随時かつ任意に移動できる 建築基準法2条1号",
    ],
    tags: ["事業用不動産", "許認可", "建築基準法", "市街化調整区域"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "122-souzoku-akiya-3000man-roujin-home-nyusho-kyojuyoken.md",
    slug: "souzoku-akiya-3000man-roujin-home-nyusho-kyojuyoken",
    title: "被相続人が老人ホームに入所していた実家でも、相続空き家の3000万円特別控除は使えますか",
    publishedAt: "2026-10-14",
    category: "相続",
    excerpt:
      "親が老人ホーム等に入所してから空き家になった実家でも、相続空き家の3000万円特別控除は使える余地があります。鍵は、入所の直前に要介護認定等を受けていたこと、入所から相続開始まで空き家が貸付け等に使われず維持されていたこと、一人暮らしだったことの証明です。東京都文京区の宅地建物取引士兼行政書士が、租税特別措置法35条・施行令23条（令和元年度改正）と国税庁タックスアンサーNo.3306・No.3307から適用の要点を整理します。適用の最終判定と確定申告は税理士、相続登記は司法書士へ分離受任でご案内します。",
    keywords: [
      "空き家 3000万円 特別控除 老人ホーム",
      "被相続人 居住要件 老人ホーム 入所",
      "租税特別措置法35条 施行令23条",
      "空き家特例 要介護認定 被相続人居住用家屋等確認書",
      "空き家 3000万円 令和6年 2000万円 売却期限",
    ],
    tags: ["相続", "空き家", "税制特例", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "123-shichiya-eigyo-bukken-youken-koan-iinkai-kyoka.md",
    slug: "shichiya-eigyo-bukken-youken-koan-iinkai-kyoka",
    title: "質屋を開くときの物件要件と許可（質屋営業法・公安委員会）",
    publishedAt: "2026-10-15",
    category: "投資・事業用不動産",
    excerpt:
      "質屋を開く物件で先に効くのは、店舗として用途地域の制限を受けるかと、質物を守る保管設備（耐火・施錠・盗難防止）を各都道府県公安委員会規則の基準に合わせて設けられるかの2点です。許可は営業所ごとに所在地の都道府県公安委員会へ申請します（質屋営業法第2条第1項）。東京都文京区の宅地建物取引士兼行政書士が、契約前に確認できることを質屋営業法・貸金業法・建築基準法の条文から整理します。許可申請書類の作成は行政書士、保管設備の耐火改修は建築士・施工業者、法人設立や開業後の登記は司法書士へ分離受任でご案内します。",
    keywords: [
      "質屋 開業 物件",
      "質屋営業法 公安委員会 許可",
      "質物 保管設備 耐火 施錠",
      "質屋 貸金業 登録 不要",
      "質屋 古物商許可 違い 流質物",
    ],
    tags: ["事業用不動産", "許認可", "質屋営業法", "用途地域"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "124-souzoku-chintai-bunkatsu-mae-yachin-kizoku.md",
    slug: "souzoku-chintai-bunkatsu-mae-yachin-kizoku",
    title: "相続した賃貸不動産の『遺産分割前の家賃』は誰のもの？帰属と清算",
    publishedAt: "2026-10-15",
    category: "相続",
    excerpt:
      "相続した賃貸不動産の『遺産分割が確定する前に生じた家賃』は、各共同相続人が法定相続分に応じて分割単独債権として確定的に取得し、後の遺産分割の影響を受けません（最高裁平成17年9月8日判決）。分割前の家賃は相続分どおりに各人のもので、後からさかのぼって清算されないのが原則です。東京都文京区の宅地建物取引士兼行政書士が、民法・最高裁判例・国税庁の資料から帰属と清算を整理します。遺産分割協議書の作成は行政書士、相続登記は司法書士、不動産所得の申告は税理士、賃料配分や分割の紛争は弁護士へ分離受任でご案内します。",
    keywords: [
      "相続 賃貸不動産 分割前 家賃",
      "最高裁 平成17年9月8日 賃料債権 相続分",
      "未分割 不動産所得 準確定申告 相続分",
      "遺産分割 遡及効 民法909条 賃料",
      "オーナーチェンジ 賃料 敷金 引渡日 清算",
    ],
    tags: ["相続", "賃貸不動産", "賃料", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "125-fukushi-yogu-kashiyo-hanbai-bukken-shoudokushitsu-hokan-youken.md",
    slug: "fukushi-yogu-kashiyo-hanbai-bukken-shoudokushitsu-hokan-youken",
    title: "福祉用具貸与・販売の事業所にできる物件は？消毒室・保管・展示スペースの見方",
    publishedAt: "2026-10-16",
    category: "投資・事業用不動産",
    excerpt:
      "福祉用具貸与・特定福祉用具販売の事業所で物件側が問われるのは、指定基準が求める『福祉用具の保管・消毒に必要な設備及び器材』を置ける専用区域を確保できるか、事務所・倉庫として用途地域や賃貸借契約に適合するかの2点です。消毒設備は再使用する貸与で特に効き、保管・消毒を他の事業者へ委託する場合は事業所に当該設備を持たなくてよい余地があります（指定居宅サービス基準第196条）。東京都文京区の宅地建物取引士兼行政書士が、介護保険法・指定居宅サービス基準・建築基準法の条文から物件要件を整理します。指定基準への適合判断と指定申請は行政書士、賃貸借契約・重要事項説明は当社、消毒・衛生基準の判断は所管の指定権者へ分離受任でご案内します。",
    keywords: [
      "福祉用具貸与 事業所 物件",
      "特定福祉用具販売 設備基準",
      "福祉用具 消毒 保管 設備",
      "指定居宅サービス基準 第196条 福祉用具",
      "福祉用具 事業所 用途地域 倉庫",
    ],
    tags: ["事業用不動産", "許認可", "福祉用具", "用途地域"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "126-souzoku-sashiosae-toki-ari-fudosan-baikyaku.md",
    slug: "souzoku-sashiosae-toki-ari-fudosan-baikyaku",
    title: "相続した不動産に差押えの登記がある。売れるのか、どう外すのか",
    publishedAt: "2026-10-16",
    category: "相続",
    excerpt:
      "差押えの登記が付いた相続不動産でも、売買契約を結び所有権移転登記をすること自体はできます。ただし差押えには処分を制限する効力があり、買主は差押手続に対抗できず競売で所有権を失う恐れがあるため、実務では決済で売買代金から滞納税や債務を弁済し、差押えを解除・取下げしてもらって抹消するのが基本です。東京都文京区の宅地建物取引士兼行政書士が、民法・国税徴収法・民事執行法・民事保全法の条文から抹消の順序と決済の組み方を整理します。弁済交渉・仮差押えの争いは弁護士、相続登記や差押抹消の登記は司法書士、相続税・譲渡所得は税理士へ分離受任でご案内します。",
    keywords: [
      "相続 不動産 差押え 登記 売却",
      "滞納処分 差押え 解除 国税徴収法",
      "仮差押え 民事保全法 不動産 抹消",
      "強制競売 民事執行法 差押え 取下げ",
      "相続登記 義務化 差押え 抹消 決済",
    ],
    tags: ["相続", "差押え", "抹消", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "127-bunkyo-tochi-takaku-uru-houhou.md",
    slug: "bunkyo-tochi-takaku-uru-houhou",
    title: "文京区の土地を高く売る方法｜売る前の調査と買い手選び",
    publishedAt: "2026-10-17",
    category: "土地・売却",
    excerpt:
      "文京区で土地を高く売りたい所有者の方へ。建築条件・境界・接道・高低差の調査、買主に合わせた資料、解体前の比較を整理。売却価格だけでなく手取り・期間・条件で考え、四葉不動産への売却相談につなげます。",
    keywords: ["文京区 土地 高く売る", "文京区 土地売却", "土地 売却 準備", "古家付き土地 売却", "土地 手取り", "土地 買主"],
    tags: ["土地", "売却", "文京区", "査定"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/contact"],
  },
  {
    file: "128-sogi-ceremony-hall-bukken-youto-chusha-kinrin.md",
    slug: "sogi-ceremony-hall-bukken-youto-chusha-kinrin",
    title: "葬儀式場（セレモニーホール）はどんな物件なら開ける？用途地域・駐車場・近隣対応",
    publishedAt: "2026-10-17",
    category: "物件・許認可",
    excerpt:
      "空き倉庫やロードサイドの建物、自己所有地でセレモニーホール（貸し式場・家族葬ホール）を開きたい、または葬祭業者へ貸したい地主・投資家の方へ。火葬を伴わない葬儀式場は建築基準法上おおむね「集会場」として扱われ、用途地域（建築基準法第48条・別表第二）・接道・駐車場附置義務・消防の基準を受けます。火葬炉を併設する火葬場（建築基準法第51条・墓地埋葬法）とは枠組みが異なります。東京都文京区の宅地建物取引士が、物件・用途地域・建築・賃貸の前提を整理。用途地域適合・建築確認＝建築士／特定行政庁、市街化調整区域の立地・開発許可の申請＝行政書士、賃貸借の媒介＝宅建業（当社）、火葬場・墓地の経営許可＝行政書士、近隣紛争＝弁護士へ、それぞれ独立した事業体として別々にご契約いただく分離受任でご案内します。",
    keywords: [
      "セレモニーホール 物件 用途地域",
      "葬儀式場 集会場 建築基準法 別表第二",
      "火葬場 建築基準法51条 墓地埋葬法",
      "市街化調整区域 用途変更 開発許可 式場",
      "葬祭場 駐車場附置義務 消防 近隣",
    ],
    tags: ["物件", "用途地域", "許認可", "賃貸"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/contact"],
  },
  {
    file: "129-souzoku-kyoyu-mochibun-dai3sha-baikyaku-bunkatsu.md",
    slug: "souzoku-kyoyu-mochibun-dai3sha-baikyaku-bunkatsu",
    title: "相続した共有不動産の持分を他の相続人が買取業者へ売ったら？見知らぬ共有者への対応と出口",
    publishedAt: "2026-10-17",
    category: "相続",
    excerpt:
      "兄弟姉妹と相続不動産を共有していたら、他の相続人が自分の共有持分を持分買取業者へ売り、見知らぬ共有者から「持分を買い取る」「共有物分割を求める」連絡が来て困っている相続人の方へ。各共有者は自分の持分を同意なく第三者へ売れるのが原則（民法）で、まず相手の立場と求める内容を登記・書面で確認します。令和3年改正民法（2023年4月1日施行）の共有物分割（現物・賠償・換価）も整理。自分の持分を売る・相手の持分を買い取る・不動産全体を売るの出口を手取りで比較します。東京都文京区の宅地建物取引士が解説。交渉・訴訟＝弁護士、評価と媒介＝宅建業（当社）、登記＝司法書士、譲渡所得＝税理士へ、それぞれ独立した事業体として別々にご契約いただく分離受任でご案内します。",
    keywords: [
      "相続 共有持分 第三者 売却",
      "共有持分 買取業者 連絡 対応",
      "共有物分割請求 民法258条 競売",
      "共有持分 売る 買い取る 手取り",
      "共有不動産 放置 固定資産税 相続登記 義務化",
    ],
    tags: ["相続", "共有持分", "共有物分割", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "130-unten-daiko-eigyosho-zuihan-chushajo-bukken-youken.md",
    slug: "unten-daiko-eigyosho-zuihan-chushajo-bukken-youken",
    title: "運転代行業を始める営業所と随伴車の駐車場は、どんな物件なら使えますか？",
    publishedAt: "2026-10-18",
    category: "物件・許認可",
    excerpt:
      "自動車運転代行業（運転代行）の開業で、営業所と随伴用自動車の保管場所になる物件を探している方へ。営業所は認定申請書に記す「主たる営業所」として、事務所用途が用途地域・賃貸借契約の使用目的に適合する物件を選び、随伴用自動車の車庫は車庫法（昭和37年法律第145号）に基づき営業所からおおむね直線2キロメートル以内に確保します。東京都文京区の宅地建物取引士が、運転代行業法（平成13年法律第57号）第2条・第4条の枠組みと、契約前に確認できる不動産面を整理。物件の調査・賃貸仲介＝宅建業（当社）、公安委員会への認定申請・車庫証明の書類作成＝行政書士、損害賠償措置（保険）＝保険会社、登記＝司法書士、紛争＝弁護士へ、それぞれ独立した事業体として別々にご契約いただく分離受任でご案内します。",
    keywords: [
      "運転代行 営業所 物件 用途地域",
      "随伴用自動車 保管場所 車庫法 2キロメートル",
      "運転代行業法 第2条 第4条 認定 公安委員会",
      "運転代行 車庫証明 行政書士 分離受任",
      "運転代行 賃貸借契約 使用目的 営業所",
    ],
    tags: ["物件", "許認可", "用途地域", "車庫法"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/contact"],
  },
  {
    file: "131-souzoku-reverse-mortgage-zansai-seisan-baikyaku.md",
    slug: "souzoku-reverse-mortgage-zansai-seisan-baikyaku",
    title: "リバースモーゲージ（リ・バース60）の残債がある実家を相続したら、売却と精算はどう進みますか？",
    publishedAt: "2026-10-18",
    category: "相続",
    excerpt:
      "親が利用していたリバースモーゲージ（リ・バース60）付きの実家を相続し、売却して残債を精算したい相続人の方へ。元金は契約者の死亡時に、相続人の一括返済か担保物件の売却代金で返済する仕組みで、まず金融機関に残高・返済期限・ノンリコース型かリコース型かを確認します。民法第896条で残債も相続人が承継し、ノンリコース型なら売却代金で返しきれなくても残債の請求は及びません。東京都文京区の宅地建物取引士が、住宅金融支援機構の商品概要と民法第896条・第915条・第939条から、死亡時一括返済という精算構造と売却の段取りを整理。査定・媒介＝宅建業（当社）、抵当権抹消・相続登記＝司法書士、相続放棄や型の法的評価・金融機関との交渉＝弁護士、譲渡所得＝税理士、残債・返済方法＝金融機関へ、それぞれ独立した事業体として別々にご契約いただく分離受任でご案内します。",
    keywords: [
      "リバースモーゲージ 相続 残債 売却",
      "リ・バース60 ノンリコース型 リコース型",
      "リバースモーゲージ 死亡時 一括返済 相続人",
      "相続 抵当権抹消 リバースモーゲージ 実家 売却",
      "リバースモーゲージ 相続放棄 民法915条",
    ],
    tags: ["相続", "リバースモーゲージ", "残債", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "132-net-cafe-kobetsu-shitsu-bukken-shobo-honnin-kakunin.md",
    slug: "net-cafe-kobetsu-shitsu-bukken-shobo-honnin-kakunin",
    title: "ネットカフェ・個室型インターネットカフェの物件はどう選ぶ？消防区画と本人確認条例の壁",
    publishedAt: "2026-10-20",
    category: "物件・許認可",
    excerpt:
      "複合カフェ（ネットカフェ・漫画喫茶）を新規出店したい事業者と、空き店舗・空きフロアを当該用途に貸したいオーナーへ。物件の要点は、用途地域で店舗用途が認められるか、個室・ブース区画が消防法施行令別表第一(2)項ニの対象として自動火災報知設備などを備えられるか、そして東京都では営業開始の10日前までに公安委員会へインターネット端末利用営業の届出が要ること。東京都文京区の宅地建物取引士が、建築基準法第48条・第87条、消防法施行令別表第一(2)項ニ、東京都インターネット端末利用営業の規制に関する条例（平成22年7月1日施行）、風営法の枠組みから、契約前に確認できる不動産面を整理。物件の調査・賃貸仲介＝宅建業（当社）、用途変更・消防設備の設計＝建築士・消防設備士、条例の届出書類作成＝行政書士、営業類型の法的判断＝弁護士へ、それぞれ独立した事業体として別々にご契約いただく分離受任でご案内します。",
    keywords: [
      "ネットカフェ 物件 用途地域",
      "個室 消防法施行令別表第一 2項ニ 自動火災報知設備",
      "インターネット端末利用営業 届出 東京都 本人確認条例",
      "漫画喫茶 複合カフェ 物件 消防",
      "ネットカフェ 深夜営業 風営法 特定遊興",
    ],
    tags: ["物件", "許認可", "用途地域", "消防法"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/contact"],
  },
  {
    file: "133-yuigon-shikkosha-sentei-fudosan-baikyaku-toujisha.md",
    slug: "yuigon-shikkosha-sentei-fudosan-baikyaku-toujisha",
    title: "遺言執行者が選任された相続不動産を売る：売主は誰で、媒介・決済の当事者はどうなる？",
    publishedAt: "2026-10-20",
    category: "相続",
    excerpt:
      "遺言執行者に指定・選任された相続人や受遺者、公正証書遺言で不動産を取得したが売却したい相続人へ。売買契約の当事者（売主）は遺言の形で変わり、「相続させる」旨（特定財産承継遺言）なら取得した相続人が売主で、執行者は相続登記など対抗要件の具備を担い、遺産を売って分ける清算型の遺贈なら執行者が売却手続を進めます。東京都文京区の宅地建物取引士が、民法第1012条・第1013条・第1014条第2項・第1015条（2019年7月1日施行の相続法改正）、不動産登記法第63条第3項（相続人への遺贈の単独申請・2023年4月1日施行）、宅建業法第34条の2・第35条から、媒介・本人確認・決済の当事者を整理。査定・媒介＝宅建業（当社）、遺言の解釈・執行者の権限・相続人間の争い＝弁護士、相続登記・遺贈の移転登記＝司法書士、譲渡所得税・相続税＝税理士へ、それぞれ独立した事業体として別々にご契約いただく分離受任でご案内します。",
    keywords: [
      "遺言執行者 相続不動産 売却 売主",
      "特定財産承継遺言 相続させる 売主 民法1014条",
      "清算型遺贈 遺言執行者 売却 民法1012条",
      "遺贈 所有権移転登記 単独申請 不動産登記法63条3項",
      "遺言執行者 媒介契約 本人確認 決済 当事者",
    ],
    tags: ["相続", "遺言執行者", "遺贈", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "134-kitchen-car-shikomi-basho-bukken-eigyo-kyoka-youken.md",
    slug: "kitchen-car-shikomi-basho-bukken-eigyo-kyoka-youken",
    title: "キッチンカーの「仕込み場所」はどんな物件が必要か——食品衛生法の営業許可・給排水・用途地域",
    publishedAt: "2026-10-22",
    category: "投資・事業用不動産",
    excerpt:
      "キッチンカーの仕込み場所（セントラルキッチン）は、車両とは別に営業許可を受けた施設が原則として必要です。車両は積める水の量に限りがあり、保健所の基準では給排水タンクの容量で車内の調理範囲が絞られるため、下処理・加工は許可施設で行うのが基本だからです。物件選びの肝は、給排水・手洗いを施設基準どおり備えられるか、作業区画を住居や他用途と分けられるか、用途地域・賃貸借で営業が認められるかの3点。東京都文京区の宅地建物取引士が、食品衛生法第54条・第55条第1項・第57条、施行令第35条（令和3年6月1日施行で34→32業種）、建築基準法第48条・別表第二から契約前に確認できることを整理します。営業許可の区分判断と保健所協議・申請は行政書士・保健所、用途変更の確認申請は建築士へ、それぞれ独立した事業体として別々にご契約いただく分離受任でご案内します。",
    keywords: [
      "キッチンカー 仕込み場所 物件",
      "キッチンカー 営業許可 食品衛生法 55条",
      "移動販売 セントラルキッチン 営業許可",
      "食品衛生法施行令 35条 32業種",
      "キッチンカー 給水タンク 容量 仕込み 保健所",
    ],
    tags: ["事業用不動産", "許認可", "食品衛生法", "用途地域"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "135-souzoku-ninchisho-sozokunin-fudosan-baikyaku-koken-shobun-kyoka.md",
    slug: "souzoku-ninchisho-sozokunin-fudosan-baikyaku-koken-shobun-kyoka",
    title: "相続人に認知症の方がいると不動産は売れないのか——成年後見と居住用不動産の処分許可",
    publishedAt: "2026-10-22",
    category: "相続",
    excerpt:
      "相続人に認知症などで判断能力を欠く方がいると、その相続不動産はすぐには売れないのが原則です。売却の前提になる遺産分割協議は意思能力がないと有効に成立せず（民法第3条の2）、本人に代わって協議や売却をするには家庭裁判所が選ぶ成年後見人が要ります。さらに売る不動産が本人の居住用なら、後見人でも家庭裁判所の許可が別に必要です（民法第859条の3）。東京都文京区の宅地建物取引士が、民法第7条・第8条・第826条・第860条、家事事件手続法別表第一から、売却が止まる理由と段取りを整理します。後見開始の申立て支援は弁護士・司法書士、審判と居住用不動産処分許可は家庭裁判所、相続登記は司法書士、評価・税務は不動産鑑定士・税理士へ、それぞれ独立した事業体として別々にご契約いただく分離受任でご案内します。",
    keywords: [
      "相続人 認知症 不動産 売れない",
      "成年後見人 遺産分割 不動産 売却",
      "居住用不動産 処分 家庭裁判所 許可 民法859条の3",
      "意思能力 遺産分割協議 無効 民法3条の2",
      "成年後見 申立て 相続 売却 誰に頼む",
    ],
    tags: ["相続", "成年後見", "認知症", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "136-shuro-ikou-shien-bukken-youto-chiiki-youken.md",
    slug: "shuro-ikou-shien-bukken-youto-chiiki-youken",
    title: "就労移行支援の事業所にできる物件は——用途地域・バリアフリー・消防の確認点",
    publishedAt: "2026-10-23",
    category: "投資・事業用不動産",
    excerpt:
      "就労移行支援の事業所にできる物件は、建築基準法上の用途が通るか、指定基準省令が求める訓練・作業室や相談室を確保できるか、消防法上の区分と設備が足りるかの3点で決まります。就労移行支援は障害者総合支援法の訓練等給付で標準利用期間は原則2年。働くための訓練と実習のスペースを前提にする点が就労継続支援A型・B型と設計の出発点を分けます。東京都文京区の宅地建物取引士が、建築基準法施行令第19条・平成18年厚生労働省令第171号第178条・消防法施行令別表第一から、契約前に確認できることを整理します。指定申請は行政書士、用途変更の確認申請は建築士、職員の労働条件・社会保険は社会保険労務士へ分離受任でご案内します。",
    keywords: [
      "就労移行支援 物件",
      "就労移行支援 用途地域 児童福祉施設等",
      "就労移行支援 設備基準 訓練作業室 相談室",
      "就労移行支援 用途変更 確認申請 200平方メートル",
      "就労移行支援 消防法施行令 別表第一 6項ハ",
    ],
    tags: ["事業用不動産", "許認可", "用途地域", "障害福祉"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "137-souzoku-morido-kisei-kuiki-takuchi-baikyaku.md",
    slug: "souzoku-morido-kisei-kuiki-takuchi-baikyaku",
    title: "相続した土地が『盛土規制区域』に入っていたら売れるのか——2023年施行の規制と売却の段取り",
    publishedAt: "2026-10-23",
    category: "相続",
    excerpt:
      "相続した土地が盛土規制区域に入っていても、売ること自体はできます。盛土規制法が許可の対象にしているのは区域内で行う一定規模以上の盛土・切土などの工事であって、所有権を移す売買ではないからです。価格や売りやすさに効くのは、買主が建て替え・造成で許可を要するか、既存の擁壁が安全かという点。東京都文京区の宅地建物取引士が、宅地造成及び特定盛土等規制法（令和4年法律第55号・令和5年5月26日施行）第12条・第30条と宅地建物取引業法第35条から、売る前に確認できることを整理します。許可・届出の申請は行政書士、擁壁の安全性評価は建築士・土木の専門家、相続登記は司法書士、税務は税理士へ分離受任でご案内します。",
    keywords: [
      "盛土規制区域 相続 土地 売却",
      "盛土規制法 宅地造成等工事規制区域 特定盛土等規制区域",
      "盛土規制法 令和5年5月26日 施行 第12条 第30条",
      "盛土規制区域 重要事項説明 宅建業法35条",
      "相続 傾斜地 擁壁 土地 売れる",
    ],
    tags: ["相続", "盛土規制法", "重要事項説明", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "138-kango-shoukibo-takino-bukken-youto-shobo-homon-kango.md",
    slug: "kango-shoukibo-takino-bukken-youto-shobo-homon-kango",
    title: "看護小規模多機能型居宅介護（看多機）の事業所にできる物件とは——通い・泊まり・訪問看護を1棟でまかなう用途地域・消防・面積の確認点",
    publishedAt: "2026-10-24",
    category: "投資・事業用不動産",
    excerpt:
      "看多機の事業所にできる物件は、①建物の用途と用途地域でその用途を使えるか（宿泊機能があるため工業専用地域では置けず用途分類の確認が要る）②登録定員29人以下・通い最大18人・泊まり最大9人を広さで満たせるか③宿泊室（定員1人・床面積7.43㎡以上）を泊まり定員の数だけ確保できるか④自力避難が困難な人を泊まらせる分の消防用設備（スプリンクラー・自動火災報知）を設けられるか、の4点でまず絞られます。訪問看護を伴い看護職員の配置が加わる点が、小多機と設計の出発点を分けます。東京都文京区の宅地建物取引士が、介護保険法第8条第23項・平成18年厚生労働省令第34号第171条・消防法施行令別表第一(6)項・建築基準法から、契約前に確認できることを整理します。指定申請・医療法人設立は行政書士、用途変更の確認申請は建築士・消防署、登記は司法書士、介護報酬・税務は税理士へ分離受任でご案内します。",
    keywords: [
      "看多機 物件",
      "看護小規模多機能型居宅介護 複合型サービス 介護保険法8条23項",
      "看多機 宿泊室 7.43平方メートル 登録定員29人",
      "看多機 用途地域 寄宿舎 児童福祉施設等",
      "看多機 消防法施行令 別表第一 6項ロ スプリンクラー",
    ],
    tags: ["事業用不動産", "許認可", "用途地域", "介護"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "139-souzoku-jikka-maizo-bunkazai-hozochi-baikyaku.md",
    slug: "souzoku-jikka-maizo-bunkazai-hozochi-baikyaku",
    title: "相続した実家が『周知の埋蔵文化財包蔵地』だったら売れるのか——文化財保護法93条の届出と発掘調査、売買での説明",
    publishedAt: "2026-10-24",
    category: "相続",
    excerpt:
      "相続した実家が周知の埋蔵文化財包蔵地に入っていても、土地を売ること自体はできます。文化財保護法が求めるのは、包蔵地内で土木工事などをするとき着手の60日前までに届け出ること（第93条）であって、所有権を移す売買を禁じるものではないからです。価格や売りやすさに効くのは、買主がそこで建築・造成をするとき届出や発掘調査が要ること、調査次第で工期と費用が動くこと。東京都文京区の宅地建物取引士が、文化財保護法第93条・第94条と宅地建物取引業法第35条から、売る前に確認できることを整理します。相続登記は司法書士、相続税評価での減額可否は税理士、遺産分割の紛争は弁護士、文化財関係の届出書類の作成は行政書士へ分離受任でご案内します。",
    keywords: [
      "埋蔵文化財包蔵地 相続 売却",
      "文化財保護法 93条 60日前 届出 文化庁長官",
      "周知の埋蔵文化財包蔵地 重要事項説明 宅建業法35条",
      "埋蔵文化財 発掘調査 費用 原因者負担",
      "遺跡地図 教育委員会 照会",
    ],
    tags: ["相続", "埋蔵文化財", "重要事項説明", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "140-ninteikodomoen-bukken-youto-engei-jien-chori.md",
    slug: "ninteikodomoen-bukken-youto-engei-jien-chori",
    title: "認定こども園（幼保連携型）の物件要件｜用途地域・園舎園庭の面積・自園調理の設備",
    publishedAt: "2026-10-25",
    category: "投資・事業用不動産",
    excerpt:
      "幼保連携型認定こども園の物件がむずかしいのは、同じ建物に「学校（幼稚園）」と「児童福祉施設（保育所）」の二つの性格がかかり、用途地域・面積・設備の基準が二重に重なるからです。用途地域は建築基準法の改正で全ての用途地域で建築できるようになりました（第48条・別表第2）。実際に詰まるのは、園舎と園庭（屋外遊戯場）の面積が学級数と園児数から決まる基準を満たすか、自園調理の調理室を置けるか、既存建物を転用するなら用途変更の確認申請が要るか。東京都文京区の宅地建物取引士が、認定こども園法・幼保連携型の設備基準・建築基準法から、契約前に確認できることを整理します。用途地域・面積の調査と媒介は当社、建築確認・用途変更は建築士、認定・認可の申請は行政書士、職員の労務は社会保険労務士へ分離受任でご案内します。",
    keywords: [
      "認定こども園 物件 用途地域",
      "幼保連携型認定こども園 設備基準 園舎 園庭 面積",
      "認定こども園 自園調理 調理室 外部搬入 20人未満",
      "認定こども園 用途変更 確認申請 200平方メートル",
      "幼保連携型 建築基準法 別表第2 全用途地域",
    ],
    tags: ["事業用不動産", "許認可", "用途地域", "認定こども園"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "141-souzoku-fudosan-ekkyo-oboegaki-233jo-baikyaku.md",
    slug: "souzoku-fudosan-ekkyo-oboegaki-233jo-baikyaku",
    title: "相続した不動産の越境（塀・樹木・庇）｜改正民法233条の覚書と売却の進め方",
    publishedAt: "2026-10-25",
    category: "相続",
    excerpt:
      "相続した不動産に塀・樹木の枝・庇の越境があっても、売ること自体はできます。売却で効くのは、越境を買主に重要事項として説明できるか、将来の是正を約した「越境の覚書」を隣地と交わして買主に引き継げるか、境界（筆界）がはっきりしているかです。2023年4月1日施行の改正民法第233条で、越境した枝を自分で切れる場合が条件付きで認められましたが、原則はいまも「所有者に切除させる」です。東京都文京区の宅地建物取引士が、改正民法と宅地建物取引業法から、売る前に確認できることを整理します。越境の調査と媒介は当社、境界確定測量は土地家屋調査士、覚書の作成は行政書士、相続登記は司法書士、紛争は弁護士、相続税は税理士へ分離受任でご案内します。",
    keywords: [
      "相続 不動産 越境 売却",
      "改正民法 233条 越境 枝 切除 2023年4月1日施行",
      "越境 覚書 作成 承継 隣地",
      "境界確定測量 筆界特定 土地家屋調査士",
      "民法234条 境界線 50センチ 建築",
    ],
    tags: ["相続", "越境", "民法", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "142-mujin-reito-jihanki-shokuhin-bukken-youken.md",
    slug: "mujin-reito-jihanki-shokuhin-bukken-youken",
    title: "無人の冷凍自販機（冷凍食品）の店舗にできる物件｜用途地域・食品衛生法の許可と届出・電源と防犯",
    publishedAt: "2026-10-26",
    category: "投資・事業用不動産",
    excerpt:
      "無人の冷凍自動販売機は、自販機を土地に置くだけで屋根や柱・壁の構造を伴わないなら建築基準法上の「建築物」に当たらないことが多く、用途地域の建築物制限はかかりにくい一方、空き店舗に入れる・自販機を囲う小屋を建てる場合は建築物となり、物品販売業を営む店舗の用途地域制限や用途変更の確認申請が関わります。冷凍食品（要冷凍の包装食品）を自販機で売ること自体は、2021年（令和3年）6月1日施行の改正食品衛生法で、常温保存の包装食品と違い営業届出（第57条）が必要になり得ます。販売時に自動で加熱調理する形態だと飲食店営業の許可（第55条）の領域です。該当判断は保健所。東京都文京区の宅地建物取引士が、建築基準法と食品衛生法から契約前に確認できる点を整理します。用途地域の調査と媒介は当社、該当判断は保健所、申請書類は行政書士、用途変更・建築確認は建築士、登記は司法書士へ分離受任でご案内します。",
    keywords: [
      "無人 冷凍 自販機 物件 用途地域",
      "冷凍食品 自動販売機 営業届出 営業許可 食品衛生法",
      "食品衛生法 第55条 第57条 令和3年6月1日施行",
      "冷凍自販機 建築物 建築基準法 第2条 屋根 柱 壁",
      "冷凍自販機 電源 容量 防犯 物件 確認",
    ],
    tags: ["事業用不動産", "許認可", "用途地域", "食品衛生法", "自動販売機"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "143-souzoku-jikka-zanchibutsu-ihin-genkyo-uri.md",
    slug: "souzoku-jikka-zanchibutsu-ihin-genkyo-uri",
    title: "相続した実家の残置物・遺品を片付けずに現況有姿で売れるか｜所有権・費用・契約不適合の整理",
    publishedAt: "2026-10-26",
    category: "相続",
    excerpt:
      "相続した実家に家具や遺品が残っていても、片付けずに「現況有姿（現状のまま）」で売ること自体はできます。ただし残置物（遺品）は原則として相続財産であり、相続人全員の遺産共有に属するため（民法第898条）、誰か一人が勝手に処分してよいものではありません。売却で効くのは、相続人の間で処分の合意が取れているか、買主に現況有姿であることと契約不適合責任の範囲を売買契約書で明確にできているか、相続登記が済んでいるかです。東京都文京区の宅地建物取引士が、民法と不動産実務から、売る前に確認できることを整理します。現況有姿での売り方の整理と媒介は当社、遺産分割・紛争は弁護士、相続登記は司法書士、譲渡所得税・相続税は税理士、現地の片付けは遺品整理業者へ分離受任でご案内します。",
    keywords: [
      "相続 実家 残置物 遺品 現況有姿 売却",
      "残置物 遺品 所有権 遺産共有 民法898条",
      "現況有姿 売買契約 契約不適合責任 民法562条 566条",
      "相続 空き家 片付け 解体 費用 売却前",
      "管理不全空家 空家特措法 令和5年 固定資産税特例",
    ],
    tags: ["相続", "残置物", "現況有姿", "契約不適合責任", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "144-hikyojusha-chuka-owner-minpaku-jutaku-shukuhaku-kanri-itaku.md",
    slug: "hikyojusha-chuka-owner-minpaku-jutaku-shukuhaku-kanri-itaku",
    title: "非居住の中国語オーナーが保有物件を民泊にするとき、不在のまま届出と管理はどうしますか？",
    publishedAt: "2026-10-27",
    category: "投資・事業用不動産",
    excerpt:
      "日本に住んでいない中国語圏のオーナーでも、保有物件を民泊（住宅宿泊事業）にすること自体はできます。ただし住宅宿泊事業法第11条は、宿泊させる間にオーナーが不在となる「家主不在型」や居室数が省令の数を超える場合、届出住宅の管理業務を国土交通大臣の登録を受けた住宅宿泊管理業者に委託することを義務づけています。届出（第3条）は都道府県知事等へ、年間提供日数は180日以内（第2条第3項）。分譲マンションなら管理規約の確認が先です。東京都文京区の宅地建物取引士が、物件の用途・区分所有規約・近隣要件の確認と、届出・管理委託・税務の分担を条文から整理します。物件の確認と媒介は当社、届出書類は行政書士、管理受託は登録住宅宿泊管理業者、税務は税理士へ分離受任でご案内します。",
    keywords: [
      "非居住 オーナー 民泊 住宅宿泊事業",
      "家主不在型 住宅宿泊管理業者 委託 第11条",
      "住宅宿泊事業法 届出 第3条 180日",
      "分譲マンション 管理規約 民泊 禁止",
      "特区民泊 国家戦略特別区域法 第13条",
    ],
    tags: ["投資・事業用不動産", "民泊", "許認可", "非居住者", "中国語圏"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "145-hozei-zochijo-souko-bukken-youken-yunyu.md",
    slug: "hozei-zochijo-souko-bukken-youken-yunyu",
    title: "輸入した貨物を関税前に置く「保税蔵置場」にできる倉庫物件の条件は？",
    publishedAt: "2026-10-27",
    category: "投資・事業用不動産",
    excerpt:
      "輸入した外国貨物を関税を払う前の状態で置ける「保税蔵置場」は、関税法第42条により税関長が許可した場所です。倉庫物件で効くのは、税関官署からの距離を基準にした立地（所轄税関官署からの路程おおむね25キロメートル以内が目安）、貨物を安全に保管でき不正を防げる構造・設備、第43条の欠格事由に当たらないことの3点。外国貨物を関税未納のまま置ける期間は蔵入承認から2年（第43条の2）。東京都文京区の宅地建物取引士が、関税法と税関の運用、倉庫業法との違いから物件の条件を整理します。物件の用途地域・構造の確認と媒介は当社、許可申請は通関業者・行政書士、通関は通関士、保管営業は倉庫業登録へ分離受任でご案内します。",
    keywords: [
      "保税蔵置場 倉庫 物件 要件",
      "関税法 第42条 税関長 許可 立地",
      "保税蔵置場 蔵置期間 2年 蔵入承認 第43条の2",
      "保税地域 5種類 指定保税地域 保税工場",
      "保税蔵置場 倉庫業登録 違い",
    ],
    tags: ["投資・事業用不動産", "許認可", "保税蔵置場", "倉庫業", "関税法"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "146-jido-hattatsu-shien-bukken-youto-chiiki-shidou-kunren-shitsu.md",
    slug: "jido-hattatsu-shien-bukken-youto-chiiki-shidou-kunren-shitsu",
    title: "児童発達支援（未就学・多機能型）の物件は用途地域と指導訓練室で決まる？",
    publishedAt: "2026-10-28",
    category: "投資・事業用不動産",
    excerpt:
      "未就学の障害児を対象とする児童発達支援（児童福祉法〔昭和22年法律第164号〕第6条の2の2第1項・第2項）の物件で最初に効くのは、用途地域（児童発達支援を行う施設が建築基準法施行令第19条第1項の「児童福祉施設等」として扱われるか。児童発達支援センターは該当し、別表第二により工業専用地域を除くほとんどの地域で建てられます）、発達支援室（令和6年改正前の呼称は「指導訓練室」）の確保、消防法施行令別表第一の用途区分（通所の障害児通所支援は原則(6)項ハ）の3点です。国の設備基準（指定通所支援の基準省令〔平成24年厚生労働省令第15号・現こども家庭庁所管〕）は、事業所型（第9条）に面積の数値基準を置かず、児童発達支援センター（第10条）にのみ障害児1人当たり2.47平方メートル以上を定めています。東京都文京区の宅地建物取引士が、放課後等デイ（学齢児）との違いと多機能型の物件の見方を条文から整理します。物件の確認と媒介は当社、指定申請は行政書士、人員配置と労務は社会保険労務士、税務は税理士へ分離受任でご案内します。",
    keywords: [
      "児童発達支援 物件 用途地域",
      "児童発達支援 指導訓練室 発達支援室 面積 2.47平方メートル",
      "児童福祉施設等 建築基準法施行令 第19条 工業専用地域",
      "児童発達支援 放課後等デイ 多機能型",
      "児童発達支援 消防法施行令別表第一 6項ハ",
    ],
    tags: ["投資・事業用不動産", "許認可", "用途地域", "障害児通所支援", "消防法"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "147-souzoku-kyoyu-shidou-kussaku-shodaku-infra-hikikomi-baikyaku.md",
    slug: "souzoku-kyoyu-shidou-kussaku-shodaku-infra-hikikomi-baikyaku",
    title: "相続した家の前面が共有私道だと、売却前に掘削承諾がいるのはなぜ？",
    publishedAt: "2026-10-28",
    category: "相続",
    excerpt:
      "相続した家の前面道路が複数人の共有私道だと、水道・ガスの引込や建替えで道路を掘る工事に、原則として他の共有者の関与が必要です。民法（明治29年法律第89号）は、著しい変更は全員の同意（第251条第1項）、形状・効用の著しい変更を伴わない管理は持分の価格の過半数（第252条第1項）、保存行為は各共有者が単独（第252条第5項）と定めます。法務省「所有者不明私道への対応ガイドライン（第2版・令和4年6月）」は、舗装の補修を保存行為、ライフラインの引込など多くの工事を管理行為（過半数）と整理し、売却前にこの掘削承諾を取り付けておくのが実務の通例です。所在がわからない共有者がいる場合は、令和3年改正（令和5年4月1日施行）で持分の取得（第262条の2）・譲渡（第262条の3）や、その者を除いて決める裁判（第251条第2項・第252条第2項）が用意されました。東京都文京区の宅地建物取引士が条文とガイドラインから整理します。売買と引込調整の媒介は当社、交渉・調停は弁護士、登記は司法書士、譲渡所得税は税理士へ分離受任でご案内します。",
    keywords: [
      "共有私道 掘削承諾 売却",
      "共有私道 ガイドライン 法務省 第2版",
      "民法 251条 252条 変更 管理 持分 過半数",
      "所在等不明共有者 持分 取得 262条の2 262条の3",
      "水道 ガス 引込 掘削 承諾書 承継",
    ],
    tags: ["相続", "共有私道", "掘削承諾", "売却", "所有者不明"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "148-delivery-senmon-ghost-kitchen-bukken-youto-haisui-grease.md",
    slug: "delivery-senmon-ghost-kitchen-bukken-youto-haisui-grease",
    title: "デリバリー専門（ゴーストキッチン）の店舗物件を選ぶ前に確認する用途地域・排水・保健所の条件",
    publishedAt: "2026-10-29",
    category: "投資・事業用不動産",
    excerpt:
      "イートインを持たない宅配・テイクアウト専業（ゴーストキッチン）でも、客に出す食品を調理するなら飲食店営業の許可が要り（食品衛生法第55条第1項・施行令第35条第1号）、物件選びでは用途地域・排水・保健所の施設基準の3点が先に効きます。用途地域は建築基準法第48条・別表第二で、飲食店は第一種低層住居専用地域では原則建てられず、第二種低層は150㎡以下、第一種中高層は500㎡以下、第二種中高層は1,500㎡以下、第一種住居は3,000㎡以下、工業専用地域では建てられません。東京都文京区の宅地建物取引士が、契約前に確認できることを条文と国の資料から整理します。",
    keywords: [
      "ゴーストキッチン 物件",
      "デリバリー専門 飲食店 許可",
      "飲食店営業許可 テイクアウト 保健所",
      "厨房 排水 グリストラップ 下水道法",
      "飲食店 用途地域 床面積 建築基準法",
    ],
    tags: ["事業用不動産", "許認可", "用途地域", "食品衛生法"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "149-souzoku-tokutei-akiya-kankoku-jutakuyochi-tokurei-baikyaku.md",
    slug: "souzoku-tokutei-akiya-kankoku-jutakuyochi-tokurei-baikyaku",
    title: "相続した実家が特定空家の勧告を受けると固定資産税が上がる—住宅用地特例が外れる前の動き方",
    publishedAt: "2026-10-29",
    category: "相続",
    excerpt:
      "相続した実家が特定空家等の「勧告」を受けると、その敷地は固定資産税の住宅用地特例から外れ、翌年度の賦課期日（1月1日）から土地の税額が大きく上がります。段階は助言・指導（空家特措法第22条第1項）→勧告（第22条第2項）→命令（第22条第3項）→行政代執行（第22条第9項）と進み、税が変わる境目は勧告です。住宅用地特例（地方税法第349条の3の2）は小規模住宅用地200㎡以下で価格の6分の1、一般住宅用地で3分の1に軽くする仕組みで、勧告を受けた敷地は対象から外れます。東京都文京区の宅地建物取引士が、売る・解体する・活用するの判断材料を条文と国の指針から整理します。",
    keywords: [
      "特定空家 勧告 固定資産税",
      "住宅用地特例 外れる 地方税法349条の3の2",
      "管理不全空家 2023年改正 勧告",
      "空き家 相続 売却 解体 更地",
      "空家特措法 第22条 助言 指導 勧告 命令",
    ],
    tags: ["相続", "空き家", "特定空家", "固定資産税", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "150-kaigotsuki-yuryo-home-tokutei-shisetsu-bukken-youken.md",
    slug: "kaigotsuki-yuryo-home-tokutei-shisetsu-bukken-youken",
    title: "介護付き有料老人ホーム（特定施設）の物件要件は？居室面積・耐火・総量規制",
    publishedAt: "2026-10-30",
    category: "投資・事業用不動産",
    excerpt:
      "介護付き有料老人ホーム（特定施設入居者生活介護の指定を受ける有料老人ホーム）の物件は、住宅型とは別の二つの壁で詰まります。一つは総量規制。特定施設入居者生活介護は介護保険法第70条で都道府県知事が指定し、老人福祉圏域の必要利用定員総数に達していると、介護専用型は第70条第4項、混合型は第5項で指定を拒否できます。もう一つは建物基準で、有料老人ホームの設置は老人福祉法第29条第1項であらかじめ知事への届出が要り、居室は厚生労働省の指導指針で原則一人当たり13㎡以上（新設は便所・洗面付き18㎡以上へ誘導）。消防は自力避難が困難な要介護者を主として入居させる施設が消防法施行令別表第一(6)項ロに当たり、延べ面積によらずスプリンクラーが原則必要です。東京都文京区の宅地建物取引士が、契約前に確認できることを条文と公的資料から整理します。",
    keywords: [
      "介護付き有料老人ホーム 物件",
      "特定施設入居者生活介護 指定 総量規制",
      "有料老人ホーム 居室 13平方メートル",
      "介護保険法 70条 必要利用定員総数",
      "老人ホーム 消防 スプリンクラー 6項ロ",
    ],
    tags: ["事業用不動産", "許認可", "介護", "総量規制"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "151-souzoku-kaimodoshi-tokuyaku-karitouki-massho-baikyaku.md",
    slug: "souzoku-kaimodoshi-tokuyaku-karitouki-massho-baikyaku",
    title: "相続した土地に残る買戻特約・所有権移転請求権仮登記を抹消して売る流れ",
    publishedAt: "2026-10-30",
    category: "相続",
    excerpt:
      "相続した土地の登記簿に古い買戻特約や所有権移転請求権仮登記が残っていても、所有権は相続人にあり売ること自体は可能ですが、買主が完全な所有権を得られないため実務では抹消してから引き渡します。買戻特約は民法第579条の制度で期間は第580条により最長10年。令和3年改正で不動産登記法第69条の2が新設され、契約の日から10年経過していれば登記権利者が単独で抹消を申請できます（令和5年4月1日施行）。仮登記の抹消は第110条、相手方が所在不明・死亡なら第70条の除権決定（公示催告）が要ります。抹消登記は司法書士、相手方の探索・訴訟は弁護士、取得費計算は税理士の領域で、東京都文京区の宅地建物取引士が売却までの流れを条文から整理します。",
    keywords: [
      "買戻特約 抹消 相続 土地",
      "所有権移転請求権仮登記 抹消",
      "不動産登記法 69条の2 買戻特約 単独抹消 10年",
      "民法 579条 580条 買戻し 期間",
      "不動産登記法 70条 除権決定 公示催告",
    ],
    tags: ["相続", "買戻特約", "仮登記", "抹消登記", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "152-mujin-24ji-fitness-gym-bukken-youto-shobo-hinan.md",
    slug: "mujin-24ji-fitness-gym-bukken-youto-shobo-hinan",
    title: "24時間無人フィットネスジムに使える物件は？用途変更・消防・深夜無人営業の条件",
    publishedAt: "2026-10-31",
    category: "投資・事業用不動産",
    excerpt:
      "事務所ビルや空き店舗を24時間無人（セルフ型）フィットネスジムに転用するとき、詰まるのは用途地域よりも用途変更の確認申請・消防・無人時間帯の防火防犯です。建築基準法第87条第1項は、用途を変更して第6条第1項第一号の特殊建築物（床面積200平方メートル超）にする場合に確認申請を準用し、ジムは別表第一（四）項のスポーツの練習場等に当たりうるため転用部分が200平方メートル超なら確認申請が原則です（類似用途は施行令第137条の18で除外）。消防では別表第一（15）項の非特定防火対象物に区分され、自火報は施行令第21条・誘導灯は第26条・防火管理者は消防法第8条が根拠。用途変更は建築士、消防用設備は所轄消防署・消防設備士、防犯は専門業者の領域で、東京都文京区の宅地建物取引士が契約前に確認できることを条文から整理します。",
    keywords: [
      "24時間 無人 ジム 物件",
      "フィットネスジム 用途変更 確認申請 200平方メートル",
      "ジム 特殊建築物 スポーツの練習場",
      "ジム 消防 15項 自動火災報知設備 誘導灯",
      "無人営業 防火管理者 収容人員",
    ],
    tags: ["事業用不動産", "用途変更", "消防法", "建築基準法"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "153-souzoku-suiro-akamichi-houteigai-kokyobutsu-baikyaku.md",
    slug: "souzoku-suiro-akamichi-houteigai-kokyobutsu-baikyaku",
    title: "相続した土地が水路・赤道（法定外公共物）に接している。売るには用途廃止と払下げが要る？",
    publishedAt: "2026-10-31",
    category: "相続",
    excerpt:
      "相続した土地に赤道（里道・赤線）や青道（水路・青線）といった法定外公共物が食い込む・接していても、土地は相続人の所有で売る準備は始められますが、敷地内に市町村の所有地が入り込むため、実務では用途廃止→払下げ（売払い）で敷地に取り込んでから売ります。法定外公共物は道路法・河川法の適用を受けない里道・水路で、地方分権一括法（平成11年法律第87号）に伴う国有財産特別措置法の改正により、機能を有するものは平成17年（2005年）3月31日までに国から市町村へ無償譲与されました。払下げの前提の境界（筆界）確定測量・分筆は土地家屋調査士、申請書類は行政書士、登記は司法書士・土地家屋調査士、税務は税理士の領域で、東京都文京区の宅地建物取引士が売却までの流れを整理します。",
    keywords: [
      "赤道 水路 法定外公共物 売却",
      "法定外公共物 用途廃止 払下げ",
      "里道 水路 国有財産特別措置法 譲与 平成17年",
      "筆界 確定測量 分筆 土地家屋調査士",
      "相続 土地 水路 売る",
    ],
    tags: ["相続", "法定外公共物", "用途廃止", "払下げ", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "154-rentacar-jikayou-shako-jimusho-bukken-youken.md",
    slug: "rentacar-jikayou-shako-jimusho-bukken-youken",
    title: "レンタカー（自家用自動車有償貸渡）を始めるとき、車庫と事務所の物件は何が要るか",
    publishedAt: "2026-11-01",
    category: "投資・事業用不動産",
    excerpt:
      "レンタカー（道路運送法〈昭和26年法律第183号〉第80条第1項の自家用自動車有償貸渡）の物件で効くのは、事務所（営業所）と各車両の保管場所（車庫）の2つで、運送業のような営業所と車庫の距離や収容能力を審査基準に正面から置くわけではありません。許可申請は運輸支局、保管場所は保管場所法（昭和37年法律第145号）で使用の本拠の位置から直線距離2キロメートル以内・普通車は車庫証明が要り、無人のICT貸渡（カーシェア型）では無人の路外駐車場を配置場所にできる取扱いもあります。東京都文京区の宅地建物取引士が、契約前に確認できることを条文と公的資料から整理します。",
    keywords: [
      "レンタカー 物件 車庫",
      "自家用自動車有償貸渡 道路運送法80条",
      "レンタカー 保管場所 車庫証明 2km",
      "レンタカー 事務所 バーチャルオフィス 自宅",
      "レンタカー型カーシェアリング 無人 配置場所",
    ],
    tags: ["事業用不動産", "許認可", "レンタカー", "保管場所法"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "155-souzoku-toshikeikaku-douro-yoteichi-seigen-baikyaku.md",
    slug: "souzoku-toshikeikaku-douro-yoteichi-seigen-baikyaku",
    title: "相続した土地が都市計画道路の予定地にかかっていたら、どう売るか",
    publishedAt: "2026-11-01",
    category: "相続",
    excerpt:
      "相続した土地が都市計画道路の予定地にかかっていても、土地は相続人の所有なので売れます。売り方を左右するのは、都市計画決定だけの段階か事業認可まで進んだ段階かの違いです。予定地では都市計画法（昭和43年法律第100号）第53条の建築許可が要り、第54条は階数2以下・地階なし・容易に移転除却できる建物なら許可するとします。事業認可後は第65条の制限・第67条の届出と先買い・第68条の買取請求が重なり、収用の対価補償金には租税特別措置法第33条の4の5000万円特別控除の余地があります。東京都文京区の宅地建物取引士が、契約前に確認できることを条文から整理します。",
    keywords: [
      "都市計画道路 予定地 売却",
      "都市計画法 53条 54条 建築制限",
      "都市計画事業 認可 65条 67条 68条",
      "収用 5000万円特別控除 租税特別措置法33条の4",
      "相続 土地 都市計画道路 かかる",
    ],
    tags: ["相続", "都市計画道路", "都市計画法", "収用", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "156-shogaisha-grouphome-kyodoseikatsu-enjo-bukken-youto-shobo.md",
    slug: "shogaisha-grouphome-kyodoseikatsu-enjo-bukken-youto-shobo",
    title: "障害者グループホーム（共同生活援助）の物件は何を確認する？──用途地域・寄宿舎・用途変更・消防設備",
    publishedAt: "2026-11-02",
    category: "投資・事業用不動産",
    excerpt:
      "障害者グループホーム（共同生活援助）の物件は用途地域ではほぼ詰まりません。建築基準法上は原則「寄宿舎」で、工業専用地域を除く全用途地域で建てられます（別表第二）。詰まるのは、戸建て・共同住宅の転用で用途部分が200平方メートル超なら用途変更の確認申請（第87条）、消防用設備が(6)項ロか(6)項ハで変わること、居室7.43平方メートル以上などの設備基準の3点。東京都文京区の宅地建物取引士が、契約前に確認できることを条文と公的資料から整理します。",
    keywords: [
      "障害者グループホーム 物件",
      "共同生活援助 建築基準法 寄宿舎",
      "グループホーム 用途変更 確認申請 200平方メートル",
      "障害者グループホーム 消防 スプリンクラー (6)項ロ",
      "共同生活援助 居室 7.43平方メートル 設備基準",
    ],
    tags: ["事業用不動産", "許認可", "障害福祉", "用途地域", "消防法"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "157-souzoku-tochi-kokko-kizoku-kyakka-fushonin-unyo-jisseki.md",
    slug: "souzoku-tochi-kokko-kizoku-kyakka-fushonin-unyo-jisseki",
    title: "相続土地国庫帰属制度の運用実績——どんな土地が却下・不承認になったのか（最新統計で検証）",
    publishedAt: "2026-11-02",
    category: "相続",
    excerpt:
      "相続土地国庫帰属制度は、施行から約3年半で申請6,125件に対し帰属3,231件、却下86件、不承認103件、取下げ1,162件（法務省統計・令和8年9月30日現在の速報値）。申請の段階で却下されるのは建物が建つ土地・境界が明らかでない土地など（法第2条第3項）、審査で不承認になるのは管理に過分の費用を要する崖・地上の工作物樹木・地下の有体物がある土地など（第5条第1項）。東京都文京区の宅地建物取引士が、運用実績と却下・不承認時の別の出口を公的資料から整理します。",
    keywords: [
      "相続土地国庫帰属制度 却下 不承認",
      "相続土地国庫帰属制度 統計 件数",
      "相続土地国庫帰属法 第2条3項 第5条1項",
      "国庫帰属 負担金 算定",
      "売れない土地 相続 出口 売却 寄付",
    ],
    tags: ["相続", "国庫帰属", "売れない土地", "空き家", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "158-reizo-reito-souko-butsuryu-bukken-youken.md",
    slug: "reizo-reito-souko-butsuryu-bukken-youken",
    title: "冷蔵・冷凍倉庫（低温物流センター）の物件はどこを見て選ぶ？",
    publishedAt: "2026-11-03",
    category: "投資・事業用不動産",
    excerpt:
      "冷蔵・冷凍倉庫（低温物流センター）の物件は、常温の普通倉庫と同じ目では選べません。物件側で先に確認するのは、用途地域（倉庫業を営む倉庫は準住居〜工業専用で可、住居系は不可。建築基準法別表第二）、床の積載荷重（登録倉庫の床は3,900N/㎡以上。建築基準法施行令第85条）、冷凍機・凝縮器を置くスペース、冷凍機を回す受電容量。東京都文京区の宅地建物取引士が、倉庫業法・高圧ガス保安法・フロン排出抑制法の振り先まで、契約前に確認できることを条文と国土交通省の資料から整理します。",
    keywords: [
      "冷蔵倉庫 物件 選び方",
      "冷凍倉庫 用途地域 床荷重",
      "倉庫業法 登録 冷蔵倉庫 10度以下",
      "高圧ガス保安法 冷凍 フロン排出抑制法",
      "低温物流センター 物件 受電容量",
    ],
    tags: ["事業用不動産", "許認可", "倉庫業", "用途地域", "建築基準法"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "159-souzokunin-fuzai-seisannin-fudosan-baikyaku-kengengai-kyoka.md",
    slug: "souzokunin-fuzai-seisannin-fudosan-baikyaku-kengengai-kyoka",
    title: "相続人がいない不動産は誰がどう売る？相続財産清算人と家裁の許可",
    publishedAt: "2026-11-03",
    category: "相続",
    excerpt:
      "相続人がいない（または全員が相続放棄した）不動産は、所有者の死亡だけでは誰も売れません。まず家庭裁判所が相続財産の清算人を選任し（民法第952条。2023年〈令和5年〉4月1日施行の改正で「相続財産管理人」から名称変更）、清算人が家庭裁判所の権限外行為許可（民法第28条・第953条準用）を得てはじめて売却できます。東京都文京区の宅地建物取引士が、選任から権限外行為許可・換価・清算の順序までを民法の条文と裁判所の案内から整理します。選任申立ては弁護士・司法書士、登記は司法書士、税務は税理士の領域です。",
    keywords: [
      "相続人がいない 不動産 売却",
      "相続財産清算人 選任 民法952条",
      "権限外行為許可 民法28条 不動産売却",
      "相続財産管理人 清算人 名称変更 令和5年",
      "特別縁故者 国庫帰属 清算 順序",
    ],
    tags: ["相続", "相続財産清算人", "権限外行為許可", "空き家", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "160-doubutsu-kasoujo-petto-reien-bukken-youto-jorei.md",
    slug: "doubutsu-kasoujo-petto-reien-bukken-youto-jorei",
    title: "ペット火葬場・動物霊園を開くための物件—用途地域と自治体条例の設置許可",
    publishedAt: "2026-11-04",
    category: "投資・事業用不動産",
    excerpt:
      "ペット火葬場・動物霊園に使える物件は、人の斎場と同じ目で探すと外します。動物の火葬・埋葬は墓地埋葬法の対象外で全国一律の設置法がなく、効いてくるのは自治体条例の設置許可・事前協議、焚却炉のばい煙（大気汚染防止法）と悪臭（悪臭防止法）、近隣との距離、建築基準法上の用途の扱いです。東京都文京区の宅地建物取引士が、契約前に確認できることを条文と自治体条例から整理します。許認可は行政書士、建築確認は建築士、設備は専門業者、近隣紛争は弁護士へ、いずれも独立した事業体として別々にご契約でおつなぎします。",
    keywords: [
      "ペット火葬場 物件",
      "動物霊園 設置 条例 許可",
      "ペット火葬 墓地埋葬法 対象外",
      "動物火葬場 用途地域 建築基準法51条",
      "焼却炉 ばい煙 悪臭 規制地域",
    ],
    tags: ["事業用不動産", "許認可", "用途地域", "ペット"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "161-chugokugo-owner-teiki-shakuya-futsu-chigai-saikeiyaku.md",
    slug: "chugokugo-owner-teiki-shakuya-futsu-chigai-saikeiyaku",
    title: "中国・台湾のオーナー向け—日本の収益物件を「定期借家」で貸す：普通借家との違いと再契約",
    publishedAt: "2026-11-04",
    category: "投資・事業用不動産",
    excerpt:
      "日本の収益物件を貸すとき、契約の型は普通借家と定期借家の2つ。最大の違いは更新の有無です。普通借家は原則更新され拒絶に正当事由が要りますが（借地借家法第26条・第28条）、定期借家は期間満了で確定的に終わります。ただし書面契約と事前の書面交付説明を欠くと更新がない旨が無効に（第38条）。中国語圏の非居住オーナー向けに、定期借家と普通借家の違い・中途解約・再契約・源泉徴収までを条文から整理します。管理受託は賃貸住宅管理業者、明渡し訴訟は弁護士、税務は税理士へ、いずれも独立した事業体として別々にご契約。",
    keywords: [
      "定期借家 普通借家 違い",
      "借地借家法 38条 事前説明 無効",
      "定期建物賃貸借 再契約 終了通知",
      "非居住者 オーナー 賃料 源泉徴収 20.42%",
      "中国語圏 オーナー 日本 収益物件 貸す",
    ],
    tags: ["投資・事業用不動産", "定期借家", "非居住者", "中国語圏"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi"],
  },
  {
    file: "162-shika-shinryojo-bukken-x-sen-boigo-kaisetsu-todokede.md",
    slug: "shika-shinryojo-bukken-x-sen-boigo-kaisetsu-todokede",
    title: "歯科診療所を開くための物件要件とは？エックス線室の防護構造と開設届の流れ",
    publishedAt: "2026-11-06",
    category: "投資・事業用不動産",
    excerpt:
      "歯科診療所の物件で用途地域に悩む必要はほとんどありません。無床の診療所は建築基準法のすべての用途地域で建てられます。詰まるのはエックス線室の防護構造（画壁の遮蔽＝医療法施行規則第30条の4）、有床か無床かで変わる用途変更の確認申請、給排水・電気容量、バリアフリーの4点。手続は、歯科医師が自ら開く無床診療所は医療法第8条の開設届（開設後10日以内）で足り、医療法人や病床ありは第7条の開設許可が先に要り、エックス線装置を備えたら第15条第3項・施行規則第24条の2により備付後10日以内の届出が別に要ります。東京都文京区の宅地建物取引士が、契約前に確認できることを条文と自治体の手引きから整理します。開設届・備付届は行政書士、遮蔽設計・建築確認は建築士、登記は司法書士、社会保険・労務は社会保険労務士、税務は税理士へ、いずれも独立した事業体として別々にご契約でおつなぎします（紹介料なし）。",
    keywords: [
      "歯科診療所 物件",
      "エックス線室 遮蔽 医療法施行規則30条の4",
      "診療所開設届 医療法8条 10日以内",
      "エックス線装置備付届 24条の2",
      "歯科 用途変更 確認申請 無床",
    ],
    tags: ["事業用不動産", "許認可", "医療法", "エックス線"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "163-souzoku-koujou-asbestos-kaitai-genjo-baikyaku.md",
    slug: "souzoku-koujou-asbestos-kaitai-genjo-baikyaku",
    title: "相続した工場・倉庫にアスベストがあるかも？現況のまま売るか除去してから売るか",
    publishedAt: "2026-11-06",
    category: "相続",
    excerpt:
      "相続した古い工場・倉庫は、アスベスト含有の可能性を抱えたまま現況売りか除去売りかで売主の負担と手取りが変わります。石綿含有建材の全面禁止は2006年で、それ以前の建物は含有の可能性があります。現況売りでは調査結果の記録があればその内容を重要事項説明（宅建業法第35条第1項第14号・施行規則第16条の4の3第4号）。新たな調査義務ではなく、知りながら告げなかった事実は免責特約でも免れません（民法第572条）。解体・除去では事前調査（石綿則第3条・大気汚染防止法第18条の15）、2023年10月1日以降は建築物石綿含有建材調査者、2022年4月1日以降の報告義務は元請業者にかかります。東京都文京区の宅地建物取引士が売却判断を整理します。調査は調査者、除去は専門業者、譲渡所得は税理士、相続登記は司法書士、紛争は弁護士へ、いずれも独立した事業体として別々にご契約でおつなぎします（紹介料なし）。",
    keywords: [
      "相続 工場 倉庫 アスベスト 売却",
      "石綿 現況売り 除去売り",
      "石綿 事前調査 報告 大気汚染防止法18条の15",
      "建築物石綿含有建材調査者 令和5年10月",
      "石綿 重要事項説明 宅建業法35条",
    ],
    tags: ["相続", "アスベスト", "事業用不動産", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "164-iyakuhin-tenpo-drugstore-bukken-youto-chiiki-menseki.md",
    slug: "iyakuhin-tenpo-drugstore-bukken-youto-chiiki-menseki",
    title: "ドラッグストア（医薬品の店舗販売業）を開く物件は、用途地域と面積で何を見るのか",
    publishedAt: "2026-11-06",
    category: "投資・事業用不動産",
    excerpt:
      "調剤を伴わないドラッグストア（第2類・第3類医薬品が中心）の物件で先に効くのは用途地域と床面積です。医薬品の店舗販売業は建築基準法上『物品販売業を営む店舗』として扱われ、第一種低層住居専用地域では原則不可、第二種低層住居専用地域は150㎡以内、第一種中高層住居専用地域は500㎡以内、第一種住居地域は3,000㎡以内、工業専用地域では出店できません（第48条・別表第二）。別用途からの転用は200㎡超の用途変更に確認申請が要ります（第87条・第6条）。許可は店舗ごとに都道府県知事等が与えます（薬機法第26条）。東京都文京区の宅地建物取引士が、契約前に確認できることを条文から整理します。許可申請と登録販売者・薬剤師の配置は行政書士、用途変更の確認は建築士、労務は社会保険労務士、登記は司法書士、税務は税理士へ、いずれも独立した事業体として別々にご契約でおつなぎします（紹介料なし）。",
    keywords: [
      "ドラッグストア 物件",
      "店舗販売業 用途地域",
      "物品販売業 店舗 床面積 別表第二",
      "店舗販売業 許可 薬機法26条",
      "用途変更 確認申請 200平米",
    ],
    tags: ["事業用不動産", "許認可", "用途地域", "薬機法"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "165-souzoku-kukaku-seiri-kari-kanchi-seisankin-baikyaku.md",
    slug: "souzoku-kukaku-seiri-kari-kanchi-seisankin-baikyaku",
    title: "相続した土地が土地区画整理事業の施行地区内だった――仮換地・清算金のまま売れるのか",
    publishedAt: "2026-11-06",
    category: "相続",
    excerpt:
      "相続した土地が土地区画整理事業の施行地区内で仮換地の指定を受けていても、換地処分を待たずに売ること自体はできます。所有権の対象はいまも従前の宅地で、売買の目的物は従前地の所有権だからです。仮換地は使用収益できる場所の割り当てで、効力発生の日から換地処分の公告の日まで仮換地を従前地と同様に使え、従前地は使えません（土地区画整理法第98条・第99条）。清算金は公告の時に確定し、徴収・交付の負担者は売買契約で定めます（第104条第8項・第110条）。東京都文京区の宅地建物取引士が、施行者への照会を起点に契約前の確認点を整理します。登記は司法書士、清算金・譲渡所得の税務は税理士、遺産分割協議書は行政書士、紛争は弁護士、境界は土地家屋調査士へ、いずれも独立した事業体として別々にご契約でおつなぎします（紹介料なし）。",
    keywords: [
      "土地区画整理 相続 売却",
      "仮換地 売れる 換地処分前",
      "清算金 徴収 交付 負担",
      "土地区画整理法 98条 99条 104条 110条",
      "仮換地 従前地 登記 重要事項説明",
    ],
    tags: ["相続", "土地区画整理", "仮換地", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "166-juyo-tochi-chosa-ho-chushi-tokubetsu-chushi-torihiki-todokede.md",
    slug: "juyo-tochi-chosa-ho-chushi-tokubetsu-chushi-torihiki-todokede",
    title: "重要土地等調査法の注視区域・特別注視区域では、不動産取引で何の届出が要るか",
    publishedAt: "2026-11-07",
    category: "投資・事業用不動産",
    excerpt:
      "重要土地等調査法では、物件が「特別注視区域」に入っていて、かつ一定規模以上（土地は1筆200㎡以上、建物は床面積の合計200㎡以上）のとき、売買契約を結ぶ前に当事者＝売主と買主の双方が、あらかじめ内閣総理大臣（窓口は内閣府）へ届け出なければなりません（令和3年法律第84号第13条第1項・施行令第4条）。「注視区域」には取引時の事前届出義務はありません。届出を怠って契約した・虚偽届出をした場合は6月以下の拘禁刑または100万円以下の罰金の対象です（第26条）。東京都文京区の宅地建物取引士が、区域該当・面積要件の調べ方と届出の段取りを条文と内閣府の資料から整理します。事前届出は当事者本人または行政書士、区域指定・安保上の利用規制の審査は国（内閣府）、登記は司法書士、相続税・譲渡所得は税理士、罰則・係争は弁護士へ、いずれも独立した事業体として別々にご契約でおつなぎします（紹介料なし）。",
    keywords: [
      "重要土地等調査法 届出",
      "特別注視区域 事前届出 200平方メートル",
      "注視区域 不動産 売買",
      "重要土地等調査法 第13条 内閣府",
      "外国資本 非居住者 買主 届出",
    ],
    tags: ["事業用不動産", "安全保障", "注視区域", "届出"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi"],
  },
  {
    file: "167-kenchiku-shoene-ho-shoene-seino-hyoji-koukoku-2024.md",
    slug: "kenchiku-shoene-ho-shoene-seino-hyoji-koukoku-2024",
    title: "2024年4月からの省エネ性能表示制度で、不動産の売買・賃貸広告は何が変わったか",
    publishedAt: "2026-11-07",
    category: "投資・事業用不動産",
    excerpt:
      "2024年（令和6年）4月1日から、建築物の販売・賃貸を行う事業者は、2024年4月以降に新築される建築物の広告などに「省エネ性能ラベル」を表示するよう努めることになりました（建築物省エネ法＝平成27年法律第53号・第27条第1項の努力義務、令和5年国土交通省告示第970号）。ラベルには星の数で示すエネルギー消費性能、住宅なら断熱性能、再エネ設備の有無、評価年月日などが載り、住戸向けラベルでは年間の目安光熱費も任意で表示できます。表示義務ではなく努力義務ですが、適切に表示しない事業者には国土交通大臣が勧告・公表・命令を行えます（第28条）。東京都文京区の宅地建物取引士が、広告時の表示で何が変わったのかを条文と国交省の資料から整理します。省エネ計算とBELS評価は建築士・登録住宅性能評価機関、建築確認は指定確認検査機関・特定行政庁、補助金の申請は各制度の窓口へ、いずれも独立した事業体として別々にご契約でおつなぎします（紹介料なし）。",
    keywords: [
      "省エネ性能表示制度 広告",
      "省エネ性能ラベル 不動産",
      "建築物省エネ法 第27条 努力義務",
      "目安光熱費 BELS 自己評価",
      "省エネ性能ラベル 2024年4月",
    ],
    tags: ["広告", "省エネ性能表示", "建築物省エネ法", "賃貸"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi"],
  },
  {
    file: "168-shogai-tanki-nyusho-shortstay-bukken-shitei-kijun.md",
    slug: "shogai-tanki-nyusho-shortstay-bukken-shitei-kijun",
    title: "障害福祉の短期入所（ショートステイ）を始める物件は？併設型・単独型・空床利用型と指定基準",
    publishedAt: "2026-11-09",
    category: "投資・事業用不動産",
    excerpt:
      "障害福祉の短期入所（ショートステイ）の物件は、まず併設型・単独型・空床利用型のどれで行うかで要件が変わります。障害者支援施設に併設する併設事業所や、施設の空いている居室を使う空床利用型は本体施設の設備・人員を合算して使えますが、単独型は居室・食堂・浴室・洗面所・便所を自前で設け、居室は定員4人以下・地階不可・利用者1人あたり床面積8㎡以上（収納設備等を除く）・寝台とブザーが求められます（指定障害福祉サービス基準＝平成18年厚生労働省令第171号、第115条・第117条）。東京都文京区の宅地建物取引士が、設備基準・面積要件の見方を省令と公的資料から整理します。指定申請は行政書士、消防用設備・用途区分は所轄消防署、建築基準法上の用途・用途変更は建築士・特定行政庁、夜勤・宿直の労務は社会保険労務士へ、いずれも独立した事業体として別々にご契約でおつなぎします（紹介料なし）。",
    keywords: [
      "短期入所 ショートステイ 物件",
      "短期入所 併設型 単独型 空床利用型",
      "短期入所 居室 8平方メートル 定員",
      "障害福祉 指定基準 平成18年厚生労働省令171号",
      "短期入所 消防 用途変更 確認申請",
    ],
    tags: ["事業用不動産", "障害福祉", "許認可", "指定基準"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi"],
  },
  {
    file: "169-souzoku-nochi-nozei-yuyo-uchikiri-baikyaku.md",
    slug: "souzoku-nochi-nozei-yuyo-uchikiri-baikyaku",
    title: "相続した農地で納税猶予を受けている——売るとどうなる？打切りと不動産の出口",
    publishedAt: "2026-11-09",
    category: "相続",
    excerpt:
      "相続した農地で「農地等の相続税の納税猶予」を受けている場合、その農地を売る・転用する・貸す（一定の特定貸付け等を除く）・耕作をやめると、猶予されていた相続税の期限が確定します。原則として事由が生じた日から2か月を経過する日に打切りになり、本税に加えて申告期限の翌日から確定日までの利子税を納めます（租税特別措置法第70条の6）。打切りの範囲は、面積の20%以下なら一部確定、20%超なら全部確定が基本です。東京都文京区の宅地建物取引士が、どの出口が打切りになり、どの貸付けなら猶予を続けられるかを条文と国税庁の資料から整理します。打切り税額・利子税の計算と申告は税理士、農地法の許可届出は行政書士、登記は司法書士へ、いずれも独立した事業体として別々にご契約でおつなぎします（紹介料なし）。",
    keywords: [
      "農地 納税猶予 打切り 売却",
      "相続税 農地 納税猶予 利子税",
      "農地 納税猶予 確定事由 20パーセント",
      "特定貸付け 営農困難時貸付け 納税猶予",
      "租税特別措置法 70条の6 農地",
    ],
    tags: ["相続", "農地", "納税猶予", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "170-shoene-tekigo-gimuka-2025-chintai-shinchiku-bukken.md",
    slug: "shoene-tekigo-gimuka-2025-chintai-shinchiku-bukken",
    title: "2025年4月から全建築物に省エネ基準適合義務——賃貸アパート・小規模テナントを新築するオーナーが物件計画で変わること",
    publishedAt: "2026-11-12",
    category: "投資・事業用不動産",
    excerpt:
      "2025年（令和7年）4月1日から、原則すべての新築建築物に省エネ基準への適合が義務づけられました（建築物省エネ法＝平成27年法律第53号、令和4年法律第69号による改正の令和7年4月1日施行分）。これまで適合義務は中・大規模の非住宅（おおむね300㎡以上）に限られ、300㎡未満の住宅・非住宅は建築士の『説明義務』どまりでしたが、今回からは賃貸アパートや小規模テナントを含む原則すべての新築が、省エネ基準に適合していないと建築確認が下りず着工できません。中・大規模は省エネ適合性判定（省エネ適判）を受けて適合判定通知書を建築確認時に提出し、小規模は仕様基準等を使えば建築確認の審査内で省エネ適合を確認します。東京都文京区の宅地建物取引士が、物件計画・コスト・資産価値の見え方がどう変わるかを条文と国交省の資料から整理します。省エネ計算・設計は建築士、適合性判定・建築確認は登録判定機関・所管行政庁・指定確認検査機関、工事は施工会社、表題・保存登記は司法書士、税制は税理士へ、いずれも独立した事業体として別々にご契約でおつなぎします（紹介料なし）。",
    keywords: [
      "省エネ基準適合義務 2025年4月",
      "建築物省エネ法 令和4年改正 施行",
      "賃貸アパート 省エネ 義務化",
      "省エネ適合性判定 建築確認",
      "300平方メートル未満 省エネ 仕様基準",
    ],
    tags: ["事業用不動産", "省エネ基準適合義務", "建築物省エネ法", "新築"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi"],
  },
  {
    file: "171-chuka-pro-kyutaishin-kubun-mansion-dd.md",
    slug: "chuka-pro-kyutaishin-kubun-mansion-dd",
    title: "中国・台湾の不動産プロが日本の旧耐震区分マンションを評価する——耐震診断・建替え決議・修繕積立金のデューデリ",
    publishedAt: "2026-11-12",
    category: "投資・事業用不動産",
    excerpt:
      "日本の中古区分マンションを顧客に紹介・取得代行する中国本土・台湾のプロが、1981年以前のいわゆる『旧耐震』物件を評価するときに見るのは、検査済証の有無ではなく『耐震診断を受けているか・その結果』『建替えや大規模修繕の決議がどこまで通るか』『修繕積立金が足りているか』の3点です。新耐震基準は1981年（昭和56年）6月1日以降に建築確認を受けた建物に適用され（竣工日ではなく建築確認日が基準）、それより前の旧耐震は現行基準に満たない可能性があります。建替え決議は区分所有者及び議決権の各5分の4以上が原則（区分所有法第62条）で、2026年4月1日施行の改正で耐震性不足など一定の客観的事由があれば各4分の3以上に緩和されました。修繕積立金の過不足は長期修繕計画と残高・滞納で読み取ります。東京都文京区の宅地建物取引士が、取引DDの観点を条文と国交省の資料から整理します。繁体字・簡体字にも翻訳。建替え・法的判断や紛争は弁護士、課税は税理士、所有権移転登記は司法書士、耐震診断・補強設計は建築士・耐震診断技術者へ、いずれも独立した事業体として別々にご契約でおつなぎします（紹介料なし）。",
    keywords: [
      "旧耐震 区分マンション 中国語 投資",
      "新耐震基準 1981年6月1日 建築確認",
      "区分所有法 建替え決議 5分の4 4分の3",
      "マンション 修繕積立金 長期修繕計画 DD",
      "耐震診断 検査済証 違い",
    ],
    tags: ["中国語対応", "区分所有法", "旧耐震", "デューデリジェンス"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi"],
  },
  {
    file: "100-chugokugo-kokudo-riyo-keikaku-ho-jigo-todokede-menseki.md",
    slug: "chugokugo-kokudo-riyo-keikaku-ho-jigo-todokede-menseki",
    title: "繁体字・簡体字対応｜中国・台湾の投資家が日本の土地を買うとき必要な国土利用計画法の事後届出",
    publishedAt: "2026-11-08",
    category: "投資・事業用不動産",
    excerpt:
      "外国人・外国法人でも、国籍を理由に制限されず日本の土地を取得できます。ただし一定面積以上の土地取引では国土利用計画法第23条の事後届出が必要で、届出義務者は買主（権利取得者）、期限は契約締結日から2週間以内、届出先は市町村長を経由して都道府県知事です。面積基準は市街化区域2,000㎡以上・市街化区域以外の都市計画区域5,000㎡以上・都市計画区域外10,000㎡以上。防衛施設周辺などの重要土地等調査法の事前届出や外為法の報告とは目的・根拠法が別です。東京都文京区の宅地建物取引士兼行政書士が条文から整理します。",
    keywords: [
      "国土利用計画法 事後届出",
      "外国人 日本 土地 購入 届出",
      "土地取引 面積要件 2000平方メートル",
      "事後届出 買主 2週間",
      "重要土地等調査法 国土利用計画法 違い",
    ],
    tags: ["中国語対応", "土地取引規制", "国土利用計画法", "外国人投資"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi"],
  },
  {
    file: "172-ev-kyusoku-juden-setsubi-chintai-shougyou-bukken-shoubou.md",
    slug: "ev-kyusoku-juden-setsubi-chintai-shougyou-bukken-shoubou",
    title: "EV急速充電設備を備えた賃貸・商業物件｜消防法の技術基準と導入の進め方",
    publishedAt: "2026-11-13",
    category: "投資・事業用不動産",
    excerpt:
      "賃貸・商業物件にEV充電設備を置くとき、物件側で先に効くのは『普通充電か急速充電か』の区分です。急速充電設備は消防法に基づく各市町村の火災予防条例の規制対象で、位置・構造・管理の基準と設置の届出が求められます。令和5年（2023年）の対象火気省令改正で全出力200キロワットの上限が撤廃されました。分譲マンションへの後付けは共用部分の変更として区分所有法の決議・専用使用権の整理が要ります。東京都文京区の宅地建物取引士兼行政書士が、消防法令と区分所有法の順に整理します。設置工事は登録電気工事業者、登録・補助金申請は行政書士、決議の紛争は弁護士、税務は税理士へ分離受任でご案内します。",
    keywords: [
      "EV充電設備 賃貸物件",
      "急速充電設備 消防法 火災予防条例",
      "急速充電設備 全出力 200kW 撤廃",
      "EV充電 分譲マンション 区分所有法 決議",
      "EV充電 受電容量 補助金",
    ],
    tags: ["事業用不動産", "EV充電", "消防法", "区分所有法"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "173-chugokugo-buyer-keibai-kobai-bukken-nyusatsu-daikin-nouhu.md",
    slug: "chugokugo-buyer-keibai-kobai-bukken-nyusatsu-daikin-nouhu",
    title: "（中国語バイヤー向け）日本の競売・公売で不動産を買う｜入札から引渡しまで",
    publishedAt: "2026-11-13",
    category: "投資・事業用不動産",
    excerpt:
      "日本の裁判所競売（民事執行法）と税の滞納処分としての公売（国税徴収法・地方税法）は、入札で不動産を取得するルートですが、任意売買と手続もリスクも違います。競売は3点セット（物件明細書・現況調査報告書・評価書）を読み、売却基準価額の8割以上で入札、売却許可決定の確定後に代金を納付し、占有者が残れば引渡命令を申し立てます。東京都文京区の宅地建物取引士兼行政書士が、民事執行法・国税徴収法の順に整理します。登記は司法書士、明渡し紛争は弁護士、評価・譲渡所得税は不動産鑑定士・税理士、非居住者の納税管理人は税理士へ分離受任でご案内します。",
    keywords: [
      "不動産競売 公売 違い",
      "競売 3点セット 物件明細書 現況調査報告書 評価書",
      "競売 買受可能価額 売却基準価額 8割",
      "引渡命令 民事執行法 83条",
      "非居住者 競売 納税管理人 登記",
    ],
    tags: ["中国語対応", "競売", "公売", "民事執行法"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi"],
  },
  {
    file: "174-seikatsu-kaigo-jigyosho-bukken-youken-shitei.md",
    slug: "seikatsu-kaigo-jigyosho-bukken-youken-shitei",
    title: "生活介護事業所の物件は何を満たせばいい？設備基準・用途地域・消防の確認点",
    publishedAt: "2026-11-14",
    category: "投資・事業用不動産",
    excerpt:
      "生活介護は障害者総合支援法第5条第7項の障害福祉サービスで、既存建物を転用できるかはまず設備・用途地域・消防の3点を物件目線で確認します。設備基準は平成18年厚生労働省令第171号第81条で、訓練・作業室、相談室、洗面所、便所、多目的室その他運営に必要な設備とされ、静養室・浴室は必須列挙ではありません。建築基準法では施行令第19条第1項の児童福祉施設等に当たり用途地域を別表第二で、消防は施行令別表第一（6）項で確認します。東京都文京区の宅地建物取引士兼行政書士が条文から整理します。指定申請は行政書士、用途変更・確認申請は建築士、人員配置・労務は社労士、報酬請求・税務は税理士へ分離受任でご案内します。",
    keywords: [
      "生活介護 物件 要件",
      "生活介護 設備基準 厚生労働省令171号 81条",
      "生活介護 静養室 浴室 必須",
      "生活介護 用途地域 児童福祉施設等 建築基準法",
      "生活介護 消防法 別表第一 6項",
    ],
    tags: ["事業用不動産", "障害福祉", "用途地域", "消防法"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/office", "/toushi"],
  },
  {
    file: "175-souzoku-kashiya-akewatashi-seitojiyu-tachinoki-ryo-baikyaku.md",
    slug: "souzoku-kashiya-akewatashi-seitojiyu-tachinoki-ryo-baikyaku",
    title: "相続した貸家は空けてから売る？正当事由・立退料と居付き売却の分かれ目",
    publishedAt: "2026-11-14",
    category: "相続",
    excerpt:
      "賃借人が入居中の貸家を相続したとき、空けて売る（明渡しを取る）か居付き（オーナーチェンジ）で売るかは、普通借家か定期借家かで出口が変わります。普通借家では賃貸人からの更新拒絶・解約申入れに正当事由が要り（借地借家法第28条）、立退料は正当事由を補完する財産上の給付で一律の相場はありません。期間満了の1年前から6月前までの更新拒絶通知（第26条）、解約申入れから6月で終了（第27条）、定期借家との違い（第38条）まで、東京都文京区の宅地建物取引士兼行政書士が条文から整理します。明渡し交渉は弁護士（非弁回避）、立退料・譲渡所得税は税理士、相続登記は司法書士へ分離受任でご案内します。",
    keywords: [
      "相続 貸家 売却 明渡し",
      "正当事由 借地借家法 28条",
      "立退料 相場 財産上の給付",
      "オーナーチェンジ 居付き 売却",
      "定期借家 普通借家 違い 相続",
    ],
    tags: ["相続", "借地借家法", "立退料", "賃貸経営"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "176-shokuhin-seizogyo-central-kitchen-bukken-youto-haisui-tokutei-shisetsu.md",
    slug: "shokuhin-seizogyo-central-kitchen-bukken-youto-haisui-tokutei-shisetsu",
    title: "食品製造業（セントラルキッチン）の物件はどこを見る？用途地域・排水・特定施設の要件",
    publishedAt: "2026-11-15",
    category: "投資・事業用不動産",
    excerpt:
      "複数店舗やデリバリー向けに自社工場（セントラルキッチン）を構えて食品製造業として製造卸を行う物件は、店内調理の飲食店営業とは見るところが違います。食品製造は建築基準法上「工場」扱いのため用途地域の制限（第48条・別表第二）でまず詰まり、工業系なら作業場の面積制限が緩く商業・住居系は厳しくなります。排水は規模・品目により水質汚濁防止法第5条の特定施設の設置届出（原則60日前）や下水道法上の届出・除害施設が絡み、営業許可は食品衛生法でそうざい製造業・菓子製造業など業種別に保健所が許可し施設基準は条例（第54条）、HACCPに沿った衛生管理（第51条）も求められます。東京都文京区の宅地建物取引士兼行政書士が条文から整理します。営業許可申請は行政書士、用途変更・確認申請は建築士・指定確認検査機関、排水の特定施設設置届出は行政書士、工場の労務は社会保険労務士へ分離受任でご案内します。",
    keywords: [
      "食品製造業 物件 用途地域",
      "セントラルキッチン 物件 要件",
      "そうざい製造業 菓子製造業 許可 保健所",
      "食品工場 排水 特定施設 水質汚濁防止法 5条",
      "食品製造 建築基準法 48条 別表第二 工場",
    ],
    tags: ["事業用不動産", "許認可", "用途地域", "排水"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/office", "/toushi"],
  },
  {
    file: "177-souzoku-nochi-nouyouchi-kuiki-noshin-jogai-tenyo-baikyaku.md",
    slug: "souzoku-nochi-nouyouchi-kuiki-noshin-jogai-tenyo-baikyaku",
    title: "相続した農地が「農用地区域（青地）」だったら売れる？農振除外から農地転用までの順序",
    publishedAt: "2026-11-15",
    category: "相続",
    excerpt:
      "相続した農地が農業振興地域の農用地区域（青地）内にあると、原則そのままでは宅地などに転用できません。農地転用許可（農地法第4条・第5条）の前提として、まず農用地区域から外す「農振除外」（農振法第13条第2項に基づく農用地利用計画の変更）が要るためです。農振除外には代替性、周辺農業への支障の有無、担い手への集積、土地改良施設の機能、土地改良事業の工事完了後おおむね8年の経過などの要件があり、市町村が整備計画を変更して初めて外れます。相続した農地はまず農地法第3条の3の届出を済ませ、青地か白地かを市町村で確認し、青地なら農振除外→農地転用許可→売却という順序です。東京都文京区の宅地建物取引士兼行政書士が条文から整理します。農振除外・転用許可の申請は行政書士、相続登記は司法書士、相続税・譲渡所得税は税理士、境界確定は土地家屋調査士、遺産分割の争いは弁護士へ分離受任でご案内します。",
    keywords: [
      "相続 農地 青地 農用地区域 売却",
      "農振除外 農振法 13条2項 要件",
      "農地転用 農地法 4条 5条 許可",
      "農地 相続 届出 3条の3",
      "農用地区域 除外 土地改良 8年",
    ],
    tags: ["相続", "農地", "農振法", "農地法"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "178-tokutei-yukyo-inshokuten-club-bukken-youto-hozen-taisho.md",
    slug: "tokutei-yukyo-inshokuten-club-bukken-youto-hozen-taisho",
    title: "特定遊興飲食店（クラブ・ラウンジ）の物件はどう選ぶ？用途地域と保全対象施設の距離で決まる",
    publishedAt: "2026-11-16",
    category: "投資・事業用不動産",
    excerpt:
      "深夜に客へ遊興をさせながら酒類と飲食を提供するクラブ・ラウンジ・ダンスバーは、風営法上の『特定遊興飲食店営業』にあたり、物件選びの段階でほぼ可否が決まります。接待を伴うキャバクラ（1号営業）とは別区分で、鍵は用途地域ではなく、各都道府県が条例で指定する『営業所設置許容地域』に物件が入っているか。許容地域は風俗営業等密集地域や深夜に人口が希薄な地域に限られ、学校・病院などの保全対象施設の敷地周囲おおむね100メートルを限度とする区域は原則外されます。客室は一室33平方メートル以上・見通しを妨げる設備なし・出入口に施錠設備なし・照度10ルクス超などの技術上の基準（風営法施行規則第75条）も要ります。東京都文京区の宅地建物取引士兼行政書士が、風営法第2条第11項・第31条の22・第31条の23、同法施行令第22条・第24条・第25条、同施行規則第75条から契約前に確認できることを整理します。許可申請と飲食店営業許可は行政書士、用途・構造の適法性は建築士、重要事項説明は宅地建物取引士へ分離受任でご案内します。",
    keywords: [
      "特定遊興飲食店 物件",
      "クラブ ラウンジ 風営法 許可",
      "特定遊興飲食店 営業所設置許容地域",
      "保全対象施設 距離 100メートル",
      "特定遊興飲食店 客室 33平方メートル 見通し",
    ],
    tags: ["事業用不動産", "許認可", "風営法", "用途地域"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/office", "/toushi"],
  },
  {
    file: "179-souzoku-minpaku-jutaku-shukuhaku-todokede-shokei-haigyo-baikyaku.md",
    slug: "souzoku-minpaku-jutaku-shukuhaku-todokede-shokei-haigyo-baikyaku",
    title: "民泊（住宅宿泊事業）を相続したらどうなる？届出は引き継げず、廃業・再届出・売却の判断が要る",
    publishedAt: "2026-11-16",
    category: "相続",
    excerpt:
      "民泊（住宅宿泊事業）を運営していた親などを亡くして物件と事業を相続しても、親が出していた『届出』はそのまま引き継げません。住宅宿泊事業法には営業者死亡時の『承継』規定がなく、相続人は死亡を知った日から30日以内に廃業等の届出をし（第3条第6項第1号）、運営を続けるなら相続人自身の名義で新規届出（第3条第1項）をやり直す必要があります。承認を受ければ地位を承継できる旅館業法第3条の4とは対照的です。相続人の選択は、いったん止めて廃業・新規届出で継続するか、止めて売却するかの2つ。東京都文京区の宅地建物取引士兼行政書士が、住宅宿泊事業法・旅館業法・不動産登記法の条文から整理します。廃業届・新規届出は行政書士、相続登記（令和6年4月1日施行で義務化）は司法書士、相続税・譲渡所得税は税理士、遺産分割の争いは弁護士へ分離受任でご案内します。",
    keywords: [
      "民泊 相続 届出",
      "住宅宿泊事業 承継 相続人",
      "民泊 相続 廃業届 新規届出",
      "住宅宿泊事業法 3条6項 死亡 届出",
      "相続 民泊 売却 相続登記",
    ],
    tags: ["相続", "民泊", "住宅宿泊事業法", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku", "/toushi"],
  },
  {
    file: "180-chugokugo-buyer-shido-ichi-shitei-douro-settei-dd.md",
    slug: "chugokugo-buyer-shido-ichi-shitei-douro-settei-dd",
    title: "中国語バイヤー向け：私道・位置指定道路の接道を買う前に確認する（再建築可否と持分の罠）",
    publishedAt: "2026-11-17",
    category: "売りにくい土地・建物",
    excerpt:
      "日本の中古戸建・分譲地を買う前に、前面道路が建築基準法上の『道路』か（接道）、位置指定道路（第42条第1項第5号）か2項道路（第42条第2項）か、私道なら持分と掘削承諾があるかを必ず確かめます。接道義務（第43条第1項・2メートル以上）を満たさない土地は再建築不可になりやすく、資産価値も融資も下がります。東京都文京区の宅地建物取引士兼行政書士が、建築基準法第42条・第43条、同法施行規則第10条の2、宅地建物取引業法第35条、民法第251条・第252条から、中国本土・台湾の非居住バイヤーが購入前デューデリで確認すべき接道と私道負担を整理します。道路種別の照会は特定行政庁・土地家屋調査士、登記は司法書士、評価は不動産鑑定士、税務は税理士、紛争は弁護士へ分離受任でご案内します。",
    keywords: [
      "接道義務 位置指定道路",
      "私道 持分 掘削承諾",
      "位置指定道路 指定道路図 確認",
      "2項道路 セットバック",
      "中国語 買主 接道 デューデリ",
    ],
    tags: ["売りにくい土地・建物", "接道", "私道", "中国語"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/wakeari/saikenchiku-fuka", "/toushi"],
  },
  {
    file: "181-souzoku-kyoyu-bunkatsu-seikyu-kanka-baikyaku.md",
    slug: "souzoku-kyoyu-bunkatsu-seikyu-kanka-baikyaku",
    title: "相続した共有不動産で話がまとまらない――共有物分割請求に至ったときの換価（任意売却・形式競売）の実務",
    publishedAt: "2026-11-17",
    category: "相続",
    excerpt:
      "相続した不動産を共有したまま協議が調わないときは、共有物分割請求（民法第258条）で現物分割・賠償分割・換価のいずれかを求めます。ただし遺産共有のままなら原則は家庭裁判所の遺産分割です。換価になった場合、形式的競売より任意売却のほうが市場価格に近く、手取りが増えやすいのが実務の見立てです。東京都文京区の宅地建物取引士兼行政書士が、民法第256条・第258条・第258条の2・第907条から、協議不調から分割請求に発展した局面の換価の選び方を整理します。訴訟・和解の代理は弁護士、登記は司法書士、譲渡所得・取得費は税理士へ分離受任でご案内し、当社は査定・媒介・売却準備を担います。",
    keywords: [
      "共有物分割請求 258条",
      "相続 共有不動産 売れない",
      "換価分割 形式競売 任意売却",
      "遺産共有 共有物分割 258条の2",
      "共有物分割 現物 賠償 換価",
    ],
    tags: ["相続", "共有物分割", "換価", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "182-chugokugo-buyer-suigai-hazard-juyojiko-dd.md",
    slug: "chugokugo-buyer-suigai-hazard-juyojiko-dd",
    title: "水害ハザードマップは重要事項説明でどう説明されるのか──中国語の買主・投資家が契約前に確認すること",
    publishedAt: "2026-11-18",
    category: "投資・事業用不動産",
    excerpt:
      "日本の物件を買う前に、重要事項説明で示される『水害ハザードマップ上の所在地』を必ず確認します。2020年8月28日施行の宅地建物取引業法施行規則第16条の4の3第3号の2で、洪水・雨水出水（内水）・高潮の3種のハザードマップにおける物件の位置を宅地建物取引士が説明することになりました。これは立地の安全性の保証ではなく、自治体の図面と照合して自分でリスクを読む出発点です。東京都文京区の宅地建物取引士兼行政書士が、宅地建物取引業法第35条、水防法第14条・第14条の2・第14条の3・第15条から、中国本土・台湾の非居住バイヤーが購入前に確認すべき水害リスク情報を整理します。立地の安全性や購入可否の最終判断は宅地建物取引業者の重要事項説明と自治体確認、登記は司法書士、評価は不動産鑑定士、税務は税理士、紛争は弁護士へ分離受任でご案内します。",
    keywords: [
      "水害ハザードマップ 重要事項説明",
      "施行規則16条の4の3第3号の2",
      "洪水 内水 高潮 浸水想定区域",
      "水防法 ハザードマップ 買主",
      "中国語 買主 水害 デューデリ",
    ],
    tags: ["投資・事業用不動産", "重要事項説明", "水害ハザードマップ", "中国語"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi"],
  },
  {
    file: "183-chugokugo-buyer-chosei-kuiki-nochi-kounyu-kahi-dd.md",
    slug: "chugokugo-buyer-chosei-kuiki-nochi-kounyu-kahi-dd",
    title: "市街化調整区域や農地の物件は、海外の買主でも買えるのか──建築・用途の制限と確認の順番",
    publishedAt: "2026-11-18",
    category: "投資・事業用不動産",
    excerpt:
      "市街化調整区域や農地を含む安い物件は、『買えるか』より『建てられるか・住めるか』で確認します。調整区域の建築・用途変更は原則として都市計画法の開発許可・建築許可が要り（第29条・第43条）、農地の取得は農地法の許可（第3条）か転用許可（第4条・第5条）が前提です。農地法第3条は農作業への常時従事を求めるため、海外在住の買主は要件を満たしにくい点に注意します。東京都文京区の宅地建物取引士兼行政書士が、都市計画法第7条・第29条・第34条・第43条、農地法第3条・第4条・第5条から、中国本土・台湾の買主が見落としやすい制限を整理します。農地転用・開発許可の申請は行政書士、登記は司法書士、建築確認は建築士・指定確認検査機関、税務は税理士、紛争は弁護士へ分離受任でご案内します。",
    keywords: [
      "市街化調整区域 外国人 購入",
      "農地法3条 海外在住 常時従事",
      "農地 転用 4条 5条",
      "分家住宅 条例指定区域 既存宅地",
      "都市計画法 開発許可 43条",
    ],
    tags: ["投資・事業用不動産", "市街化調整区域", "農地法", "中国語"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi"],
  },
  {
    file: "184-jiritsu-kunren-jigyosho-bukken-youto-chiiki-shobo.md",
    slug: "jiritsu-kunren-jigyosho-bukken-youto-chiiki-shobo",
    title: "自立訓練（生活訓練・機能訓練）の事業所物件は、どの用途地域・面積・消防で探せばよいですか",
    publishedAt: "2026-11-19",
    category: "投資・事業用不動産",
    excerpt:
      "自立訓練（障害者総合支援法の訓練等給付の生活訓練・機能訓練）の事業所物件は、先に3点を見ます。①用途地域（自立訓練事業所は建築基準法上「児童福祉施設等」に含まれ、工業専用地域を除きおおむね可）②訓練・作業室・相談室・洗面所・便所・多目的室が確保できるか（指定障害福祉サービス基準〈平成18年厚生労働省令第171号〉第168条・第158条→第81条準用）③消防法施行令別表第一の用途区分（自立訓練は原則(6)項ハ）と自動火災報知設備の要否。訓練室には「3㎡×定員」のような数値の面積基準はなく「支障がない広さ」とだけ定められます。東京都文京区の宅地建物取引士兼行政書士が、契約前に確認できることを条文から整理します。",
    keywords: [
      "自立訓練 事業所 物件",
      "自立訓練 設備基準 訓練室",
      "自立訓練 用途地域 児童福祉施設等",
      "自立訓練 消防 6項ハ",
      "指定障害福祉サービス基準 171号",
    ],
    tags: ["事業用不動産", "許認可", "用途地域", "消防法"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "185-nokotsudo-okunai-biru-bukken-youto-boushika-kenchiku.md",
    slug: "nokotsudo-okunai-biru-bukken-youto-boushika-kenchiku",
    title: "屋内納骨堂（ビル型）の物件は、用途地域・建築・消防で何を確認するのか？",
    publishedAt: "2026-11-20",
    category: "投資・事業用不動産",
    excerpt:
      "屋内納骨堂（ビル型・ロッカー式・自動搬送式）の物件で、不動産会社が契約前に確認できるのは用途地域・建築確認・消防という物件側の3点までです。別表第二に「納骨堂」の明示区分はなく、寺院付属か独立施設かで用途地域の可否が分かれうるため特定行政庁へ照会します。経営許可（墓地、埋葬等に関する法律第10条第1項）は行政書士、宗教法人の登記は司法書士、構造は建築士へ分離受任で振り分けます。東京都文京区の宅地建物取引士兼行政書士が条文から整理します。",
    keywords: [
      "納骨堂 物件 用途地域",
      "ビル型 納骨堂 建築確認",
      "納骨堂 消防法 施行令別表第一",
      "納骨堂 経営許可 墓地埋葬法 10条",
      "納骨堂 用途変更 確認申請",
    ],
    tags: ["事業用不動産", "許認可", "用途地域", "消防法"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "186-chugokugo-buyer-yoheki-gakechi-dd-anzensei.md",
    slug: "chugokugo-buyer-yoheki-gakechi-dd-anzensei",
    title: "中国語圏の買主が崖地・擁壁付き物件を買うとき、安全性のデューデリで何を確認するのか？",
    publishedAt: "2026-11-20",
    category: "投資・事業用不動産",
    excerpt:
      "擁壁・崖地付きの物件を買う前に、不動産仲介・重要事項説明で確認できるのは「盛土規制法の規制区域内か」「擁壁の検査済証・確認済証があるか」「がけ条例が建て替えにどう効くか」の3点です。擁壁そのものが構造的に安全かの判断は不動産仲介の範囲ではなく建築士・土木の専門家へ、価格評価は不動産鑑定士、非居住者の源泉徴収を含む税務は税理士へ分離受任で振り分けます。東京都文京区の宅地建物取引士兼行政書士が、中国語圏のプロ買主向けに条文から整理します（繁体字・簡体字の各版の内部リンクは訳文の言語の絶対URL）。",
    keywords: [
      "擁壁 崖地 デューデリ 買主",
      "盛土規制法 規制区域 擁壁",
      "擁壁 検査済証 確認済証 高さ2メートル",
      "がけ条例 東京都建築安全条例 6条",
      "中国語 買主 擁壁 崖地 購入前確認",
    ],
    tags: ["投資・事業用不動産", "擁壁", "盛土規制法", "中国語"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi"],
  },
  {
    file: "187-data-center-server-room-bukken-youto-juden-shobo.md",
    slug: "data-center-server-room-bukken-youto-juden-shobo",
    title: "データセンター・サーバー室に使える物件はどう見極める？用途地域・受電容量・消防の三点",
    publishedAt: "2026-11-21",
    category: "投資・事業用不動産",
    excerpt:
      "データセンター・サーバー室の候補物件では、用途の認定、床の設計荷重とラックの重量、受電電圧と実際に使える電力、各室の消防設備を照合します。契約前に貸主から取り寄せる図面と、入居側で用意する機器の仕様を整理します。",
    keywords: [
      "データセンター 物件 用途地域",
      "サーバー室 床荷重 受電容量",
      "特別高圧 受電 7000ボルト",
      "通信機器室 不活性ガス消火設備 消防法施行令13条",
      "データセンター 用途変更 構造図 電気図",
    ],
    tags: ["事業用不動産", "用途地域", "消防法", "電気設備"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "188-souzoku-nochi-tsuki-akiya-kagen-menseki-haishi-2023-baikyaku.md",
    slug: "souzoku-nochi-tsuki-akiya-kagen-menseki-haishi-2023-baikyaku",
    title: "相続した「農地付き空き家」は売れる？下限面積要件が廃止された2023年以降の実務",
    publishedAt: "2026-11-21",
    category: "相続",
    excerpt:
      "農地付き空き家を相続したときの届出と、その後の売買・転用は別の手続です。2023年4月1日に廃止されたのは農地取得の下限面積要件だけ。小さな畑でも誰でも買えるわけではありません。買主が耕す場合と駐車場などに変える場合で、確認先と契約前にそろえる資料を整理します。",
    keywords: [
      "農地付き 空き家 売却 相続",
      "下限面積 別段の面積 廃止 2023",
      "農地法 3条 許可 農業委員会",
      "農地 転用 4条 5条",
      "相続 農地 非農家 取得",
    ],
    tags: ["相続", "農地法", "空き家", "転用"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "189-glamping-camp-jo-jigyo-yochi-chosei-kuiki-nochi-shinrin.md",
    slug: "glamping-camp-jo-jigyo-yochi-chosei-kuiki-nochi-shinrin",
    title: "グランピング・キャンプ場の事業用地は、市街化調整区域・農地・山林でどの許可が要る？",
    publishedAt: "2026-11-22",
    category: "投資・事業用不動産",
    excerpt:
      "郊外や山林でグランピング／キャンプ場を開く用地は、市街化調整区域かどうか、登記地目が農地か、地域森林計画の対象となる民有林かで、取得前に確かめる許可が変わります。テントだけか、管理棟やトレーラーハウスという建築物を建てるかでも結論が動きます。都市計画法29条の開発許可、農地法4条・5条の転用、森林法10条の2の林地開発許可、建築基準法2条1号の建築物該当性、旅館業法の宿泊許可を条文から整理し、各申請は行政書士、登記は司法書士、税務は税理士へ分離受任で振り分けます。",
    keywords: [
      "グランピング キャンプ場 用地 許可",
      "市街化調整区域 開発許可 都市計画法29条",
      "キャンプ場 第二種特定工作物 1ヘクタール",
      "農地転用 4条 5条 キャンプ場",
      "林地開発許可 森林法10条の2 1ヘクタール",
    ],
    tags: ["投資・事業用不動産", "開発許可", "農地法", "森林法"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi"],
  },
  {
    file: "190-souzoku-zei-butsunou-fudosan-kanri-shobun-futekikaku-yoken.md",
    slug: "souzoku-zei-butsunou-fudosan-kanri-shobun-futekikaku-yoken",
    title: "相続税を不動産で物納するには何が要件か？管理処分不適格財産と境界確定",
    publishedAt: "2026-11-22",
    category: "相続",
    excerpt:
      "相続税は金銭での一括納付が原則で、延納でも払いきれないときに初めて、相続した不動産そのものでの物納が申請できます。境界が明らかでない土地、担保権の付いた不動産、共有者全員がそろわない持分は、管理処分不適格財産として受け付けられないのが基本です。相続税法41〜43条・施行令18条・19条を手がかりに、物納に向かう土地の物件側の要件（境界・権利関係・接道）を整理し、物納の可否は税理士、境界確定測量は土地家屋調査士、登記は司法書士へ分離受任で振り分けます。",
    keywords: [
      "相続税 物納 不動産 要件",
      "管理処分不適格財産 相続税法施行令18条",
      "物納 境界確定 測量 土地家屋調査士",
      "物納劣後財産 相続税法施行令19条",
      "共有持分 底地 物納 可否",
    ],
    tags: ["相続", "物納", "相続税法", "境界確定"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "191-chugokugo-buyer-dojou-osen-taisakuho-atochi-dd.md",
    slug: "chugokugo-buyer-dojou-osen-taisakuho-atochi-dd",
    title: "工場・クリーニング店の跡地を買うとき、土壌汚染対策法のデューデリで何を確認するか",
    publishedAt: "2026-11-24",
    category: "投資・事業用不動産",
    excerpt:
      "工場・クリーニング店跡地を買う前に、施設の廃止記録、区域指定、工事への制限をどう確認するか。土壌汚染対策法第3条・第4条では、900㎡の工事でも届出の時期と必要な調査が異なります。",
    keywords: [
      "工場 クリーニング店 跡地 土壌汚染 買主",
      "土壌汚染対策法 3条 4条 調査義務",
      "要措置区域 形質変更時要届出区域 指定",
      "指定調査機関 土壌汚染状況調査",
      "中国語 買主 跡地 土壌汚染 デューデリ",
    ],
    tags: ["投資・事業用不動産", "土壌汚染対策法", "跡地", "中国語"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi"],
  },
  {
    file: "192-chugokugo-buyer-kyokai-mikakutei-chiseki-koseki-dd.md",
    slug: "chugokugo-buyer-kyokai-mikakutei-chiseki-koseki-dd",
    title: "境界が未確定の土地を買うとき、筆界・所有権界・地積更正をどう確認するか",
    publishedAt: "2026-11-24",
    category: "投資・事業用不動産",
    excerpt:
      "境界が分からない土地を買う前に、塀や側溝は何の手がかりになるか、測量図・登記のどこを見るかを解説します。地積更正と所有権移転は別の登記で、相談先も異なります。",
    keywords: [
      "境界 未確定 土地 筆界 買主",
      "筆界 所有権界 違い 不動産登記法123条",
      "筆界特定 法務局 131条",
      "地積更正登記 地積測量図 不動産登記規則77条",
      "実測売買 公簿売買 面積差 精算",
    ],
    tags: ["投資・事業用不動産", "筆界", "不動産登記法", "中国語"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi"],
  },
  {
    file: "193-shokuniku-hanbaigyo-eigyo-kyoka-bukken-setsubi-kijun.md",
    slug: "shokuniku-hanbaigyo-eigyo-kyoka-bukken-setsubi-kijun",
    title: "食肉販売業の営業許可と物件選び——保健所の施設基準・冷蔵区画・給排水",
    publishedAt: "2026-11-24",
    category: "投資・事業用不動産",
    excerpt:
      "精肉店や焼肉用食肉卸などの食肉販売業は、食品衛生法で「許可」が必要な業種（施行令第35条第3号）で、物件は処理室・冷蔵設備・給排水・不浸透性の床や腰張りといった施設基準を満たす必要があります。基準適合は最終的に管轄保健所が判断し、不動産仲介が許可の可否を決めるわけではありません。食品衛生法第54条・第55条・第57条、施行規則別表第十九・別表第二十、建築基準法の用途地域を手がかりに、契約前に不動産の立場で確認できることを整理し、許可申請の代行は行政書士、食品衛生責任者の養成講習会は各都道府県の食品衛生協会、設備工事は専門業者、税務は税理士へ分離受任で振り分けます。",
    keywords: [
      "食肉販売業 営業許可 物件",
      "食肉販売業 施設基準 食品衛生法施行規則別表第二十",
      "精肉店 開業 冷蔵設備 保健所",
      "食肉販売業 許可 届出 違い 施行令35条3号",
      "食肉販売業 用途地域 物販店舗",
    ],
    tags: ["投資・事業用不動産", "許認可", "食品衛生法", "用途地域"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi"],
  },
  {
    file: "194-chugokugo-buyer-jikobukken-shinriteki-kashi-kokuchi-dd.md",
    slug: "chugokugo-buyer-jikobukken-shinriteki-kashi-kokuchi-dd",
    title: "中国語buyer向け——『告知事項あり』物件（心理的瑕疵）のデューデリジェンス",
    publishedAt: "2026-11-24",
    category: "投資・事業用不動産",
    excerpt:
      "「告知事項あり」（心理的瑕疵）の物件を買う前に確認するのは「自然死か、それ以外（他殺・自死・特殊清掃を伴う死）か」「国交省ガイドライン上、賃貸は概ね3年の目安があるが売買には期間の定めがないこと」「重要事項説明と告知書で何が書面化されているか」の3点です。告知の要否・範囲は宅地建物取引業者の重要事項説明の領域で、不動産仲介が心理的瑕疵の有無を独自に判定するわけではありません。宅地建物取引業法第35条・第47条と国交省『人の死の告知に関するガイドライン』(2021)を手がかりに、中国語圏の買主向けに購入前DDを整理し、評価減は不動産鑑定士・税理士、紛争は弁護士へ分離受任で振り分けます（各訳版の内部リンクは訳文の言語の絶対URL）。",
    keywords: [
      "告知事項あり 物件 心理的瑕疵 買主",
      "人の死の告知 ガイドライン 売買 期間",
      "事故物件 告知 賃貸 3年 売買 違い",
      "宅地建物取引業法 47条 故意の不告知",
      "中国語 買主 告知事項 デューデリ",
    ],
    tags: ["投資・事業用不動産", "心理的瑕疵", "宅地建物取引業法", "中国語"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi"],
  },
  {
    file: "195-chugokugo-pro-sublease-master-lease-shoukei-kaiyaku-dd.md",
    slug: "chugokugo-pro-sublease-master-lease-shoukei-kaiyaku-dd",
    title: "中国語プロ向け——サブリース付き収益物件を買うときの承継・解約DD（2020賃貸住宅管理業法）",
    publishedAt: "2026-11-24",
    category: "投資・事業用不動産",
    excerpt:
      "サブリース付きの収益物件を買うと、買主は原則として賃貸人（マスターリースの貸主）の地位をそのまま承継します（民法第605条の2）。2020年のサブリース新法で義務化されたのはサブリース業者からオーナーへの契約前の重要事項説明で、サブリースは借地借家法の正当事由がないと簡単に解約できず、賃料保証があっても借地借家法第32条の減額請求を受け得ます。契約解釈・解約可否の最終判断は弁護士、賃料減額交渉は当事者・弁護士の領域で、不動産仲介はレントロールと原契約の情報整理を担います。中国語圏の不動産プロ向けに条文から整理します（各訳版の内部リンクは訳文の言語の絶対URL）。",
    keywords: [
      "サブリース 収益物件 承継 買主 DD",
      "マスターリース オーナーチェンジ 民法605条の2",
      "賃貸住宅管理業法 サブリース 重要事項説明 30条",
      "サブリース 解約 正当事由 借地借家法28条",
      "賃料保証 減額請求 借地借家法32条",
    ],
    tags: ["投資・事業用不動産", "サブリース", "賃貸住宅管理業法", "中国語"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi"],
  },
  {
    file: "196-sanpai-chukan-shori-hasai-shisetsu-bukken-ricchi-youken.md",
    slug: "sanpai-chukan-shori-hasai-shisetsu-bukken-ricchi-youken",
    title: "産廃の中間処理（破砕・選別）施設を開く物件：立地と都市計画でつまずかないために",
    publishedAt: "2026-11-25",
    category: "投資・事業用不動産",
    excerpt:
      "破砕・選別の中間処理施設の物件でまず見るのは、用途地域ではなく、都市計画区域内なら建築基準法第51条で施設の位置が都市計画に決定されているか、市街化調整区域でないか、破砕施設が1日5トン超なら処分業の許可（廃棄物処理法第14条）とは別に施設設置許可（同第15条）が要ること。立地の可否は特定行政庁・都道府県が判断し、不動産仲介が許可の可否を決めるわけではありません。設置許可・処分業許可の申請は行政書士、建築は建築士、生活環境影響調査は専門の調査機関、紛争は弁護士、税務は税理士へ分離受任で振り分けます。東京都文京区の宅地建物取引士兼行政書士が、契約前に確認できることを条文から整理します。",
    keywords: [
      "産廃 中間処理 施設 物件",
      "破砕施設 設置許可 廃棄物処理法15条",
      "産業廃棄物処分業 許可 14条",
      "処理施設 位置 建築基準法51条 都市計画",
      "破砕施設 市街化調整区域 生活環境影響調査",
    ],
    tags: ["投資・事業用不動産", "許認可", "廃棄物処理法", "都市計画"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "197-chugokugo-buyer-saikenchiku-fuka-sesshado-43jo-dd.md",
    slug: "chugokugo-buyer-saikenchiku-fuka-sesshado-43jo-dd",
    title: "中国語で検討する日本の『再建築不可』物件：接道義務と43条の但し書きのデューデリジェンス",
    publishedAt: "2026-11-25",
    category: "投資・事業用不動産",
    excerpt:
      "日本の『再建築不可』物件を買うか見送るか判断する前に確認するのは、既存の建物は使えても今の敷地では建て替えができないこと、接道義務（敷地が建築基準法上の道路に2m以上接するか・第43条第1項）、第43条第2項の認定（第1号）・許可（第2号）で再建築できる余地があるか。建築の可否・確認申請は建築士、43条2項の認定・許可は建築士または行政書士、登記は司法書士、税務は税理士、紛争は弁護士へ分離受任で振り分け、不動産は取引・調査の範囲に限ります。東京都文京区の宅地建物取引士兼行政書士が、中華圏のプロ買主向けに条文から整理します（各訳版の内部リンクは訳文の言語の絶対URL）。",
    keywords: [
      "再建築不可 物件 買主 デューデリ",
      "接道義務 建築基準法43条 2メートル",
      "43条2項 認定 許可 建築審査会",
      "みなし道路 2項道路 建築基準法42条",
      "中国語 買主 再建築不可 DD",
    ],
    tags: ["投資・事業用不動産", "再建築不可", "建築基準法", "中国語"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi"],
  },
  {
    file: "198-iryo-mall-fukusu-clinic-bukken-youken-barrier-free.md",
    slug: "iryo-mall-fukusu-clinic-bukken-youken-barrier-free",
    title: "医療モール（複数クリニック）の物件をつくる──用途地域・バリアフリー・消防と各科の開設届",
    publishedAt: "2026-11-26",
    category: "投資・事業用不動産",
    excerpt:
      "複数のクリニックが入る医療モールの物件でまず押さえるのは、用途地域（診療所は建築基準法別表第2で全13用途地域に建てられ、病院は一低・二低・田園住居・工業・工専で不可）、バリアフリー法（有床診療所＝特別特定建築物は床面積2,000平方メートル以上で建築物移動等円滑化基準への適合義務＝法第14条第1項・政令第9条、無床診療所＝特定建築物は努力義務＝法第16条、自治体条例で上乗せ）、消防法（複数テナントが一棟に入る医療モールは複合用途防火対象物として共用部も含め一棟単位で判定＝法第17条・施行令別表第1）の3点。建物側の調整・賃貸借は不動産（当社）、各診療所の開設届・X線装置備付届とテナント医療法人設立は行政書士、建築確認とバリアフリー適合は建築士、税務は税理士へ、各テナントも含めそれぞれ独立した事業体として別々にご契約いただく分離受任で進めます。東京都文京区の宅地建物取引士兼行政書士が条文から整理します。",
    keywords: [
      "医療モール 物件",
      "クリニックモール 用途地域 診療所",
      "バリアフリー法 特別特定建築物 病院 診療所 2000平方メートル",
      "医療モール 消防法 複合用途防火対象物",
      "診療所開設届 X線装置備付届 医療法",
    ],
    tags: ["投資・事業用不動産", "許認可", "用途地域", "バリアフリー法", "消防法"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/office", "/toushi"],
  },
  {
    file: "199-souzoku-nisetai-jutaku-kubun-toki-kyoyu-baikyaku.md",
    slug: "souzoku-nisetai-jutaku-kubun-toki-kyoyu-baikyaku",
    title: "相続した二世帯住宅を売る──区分登記か共有か、小規模宅地の特例と合併登記",
    publishedAt: "2026-11-26",
    category: "相続",
    excerpt:
      "親世帯・子世帯で建てた二世帯住宅を相続して売るとき、最初の分かれ目は建物が区分登記（区分所有登記）か共有（単独）かです。区分登記だと親部分・子部分の2個の建物に分かれ、各所有者が自分の区分を売り、敷地の権利も絡みます。小規模宅地等の特例（特定居住用宅地等＝330平方メートル・80%減額）の同居判定は、平成25年度改正以降『建物の構造』ではなく『区分所有登記の有無』で決まり、区分所有登記があると原則として被相続人の居住部分に対応する敷地しか対象になりにくくなります。一棟にまとめる合併登記（不動産登記法第54条）は選択肢ですが担い手と時期の整理が要ります。売買の実務と同時売却の段取りは不動産（当社）、区分・合併など表示登記は土地家屋調査士、相続登記は司法書士、特例判定・譲渡所得は税理士、紛争は弁護士へ、それぞれ独立した事業体として別々にご契約いただく分離受任で進めます。",
    keywords: [
      "二世帯住宅 相続 売却",
      "二世帯住宅 区分登記 共有",
      "小規模宅地等の特例 二世帯住宅 区分所有登記",
      "二世帯住宅 合併登記 不動産登記法54条",
      "二世帯住宅 持分 売却代金 分け方",
    ],
    tags: ["相続", "二世帯住宅", "区分所有", "小規模宅地等の特例"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "200-byoji-byogoji-hoiku-bukken-youken-anseishitsu.md",
    slug: "byoji-byogoji-hoiku-bukken-youken-anseishitsu",
    title: "病児・病後児保育室はどんな物件なら開ける？──安静室・医療連携・用途の確認ポイント",
    publishedAt: "2026-11-27",
    category: "投資・事業用不動産",
    excerpt:
      "病児・病後児保育室の物件でまず見るのは、一般の保育室とは別に「児童の静養又は隔離の機能を持つ観察室又は安静室」を取れる間取りか、調理室を確保できるか、事務所や店舗から転用するとき用途変更の確認申請（その用途部分が200平方メートル超）と消防が要るか、病院・診療所併設か専用施設かで医療連携と用途が変わるか、の4点です。保育所系は用途地域の制限を受けにくく第一種低層住居専用地域でも建てられますが、用途変更・消防・設備が物件選びの要です。間取り・用途地域の確認と賃貸借は不動産（当社）、委託契約・認可外届出は行政書士、看護師等の配置や医療連携は医師・医療機関、用途変更の建築確認は建築士へ、それぞれ独立した事業体として別々にご契約いただく分離受任で進めます。東京都文京区の宅地建物取引士兼行政書士が、こども家庭庁の実施要綱と建築基準法の条文から整理します。",
    keywords: [
      "病児保育室 物件",
      "病児保育 安静室 観察室",
      "病児保育事業実施要綱 設備 職員配置",
      "児童福祉施設 用途変更 200平方メートル",
      "保育所 用途地域 第一種低層住居専用地域",
    ],
    tags: ["事業用不動産", "許認可", "病児保育", "用途変更"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "201-souzoku-kubun-mansion-tainou-kanrihi-shokei-baikyaku.md",
    slug: "souzoku-kubun-mansion-tainou-kanrihi-shokei-baikyaku",
    title: "相続した分譲マンションに管理費・修繕積立金の滞納があるとき──買主に承継される仕組みと売り方",
    publishedAt: "2026-11-27",
    category: "相続",
    excerpt:
      "相続した分譲マンション（区分所有建物）に被相続人の管理費・修繕積立金の滞納があると、その滞納は売っても消えず、買主に引き継がれます。区分所有法第8条が、共用部分や規約・集会決議に基づく債権（第7条第1項）を「債務者たる区分所有者の特定承継人」にも行使できると定めるためで、買主は特定承継人として前所有者（被相続人）の滞納分まで管理組合から請求され得ます。売る前に、管理組合に残高を照会して滞納額を把握し、清算してから売るか滞納込みで値引いて売るかを決め、重要事項説明で滞納額を開示する順番で進めます。滞納額の把握・価格反映・重要事項開示は不動産（当社）、回収交渉や訴訟は弁護士、相続登記は司法書士、譲渡所得や取得費加算の税務は税理士へ、それぞれ独立した事業体として別々にご契約いただく分離受任で進めます。東京都文京区の宅地建物取引士兼行政書士が条文から整理します。",
    keywords: [
      "相続 マンション 管理費 滞納",
      "区分所有法 8条 特定承継人 滞納管理費",
      "滞納 修繕積立金 買主 承継",
      "重要事項説明 管理費 滞納額 開示",
      "相続放棄 管理費 滞納 支払義務",
    ],
    tags: ["相続", "マンション", "滞納管理費", "区分所有法"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "202-koujo-atochi-dojo-osen-taisakuho-chosa-keishitsu-henko-baibai.md",
    slug: "koujo-atochi-dojo-osen-taisakuho-chosa-keishitsu-henko-baibai",
    title: "工場跡地の売買で土壌汚染対策法の調査が要るのはどんなときか",
    publishedAt: "2026-11-28",
    category: "投資・事業用不動産",
    excerpt:
      "工場・作業場だった土地の売買で、土壌汚染対策法（土対法）の調査がいつでも要るわけではありません。契機は主に、①有害物質使用特定施設を廃止したとき（法第3条）、②一定規模以上の土地の形質を変更するとき（法第4条）の2つ。法第4条の規模は環境省令で3,000㎡以上（有害物質使用特定施設の敷地は900㎡以上）、着手30日前までに都道府県知事へ届け出ます。調査は環境大臣指定の指定調査機関が行い、汚染が確認されると知事が要措置区域・形質変更時要届出区域に指定し、工事や形質変更に制約が付きます。東京都文京区の宅地建物取引士兼行政書士が条文から確認手順を整理します。売買仲介・重要事項説明は不動産（当社）、届出書類は行政書士、浄化工事は専門業者、登記は司法書士、税務は税理士へ、それぞれ独立した事業体として別々にご契約いただく分離受任で進めます。",
    keywords: [
      "工場跡地 売買 土壌汚染対策法 調査",
      "土対法 3条 4条 有害物質使用特定施設",
      "形質変更 3000平方メートル 900平方メートル 届出",
      "要措置区域 形質変更時要届出区域 売買 制約",
      "指定調査機関 土壌汚染 調査 誰に頼む",
    ],
    tags: ["事業用不動産", "許認可", "土壌汚染", "土壌汚染対策法"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "203-souzoku-jikka-dosha-saigai-tokubetsu-keikai-kuiki-redzone-baikyaku-juusetsu.md",
    slug: "souzoku-jikka-dosha-saigai-tokubetsu-keikai-kuiki-redzone-baikyaku-juusetsu",
    title: "相続した実家が土砂災害特別警戒区域（レッドゾーン）にあるとき、売却で何を説明するのか",
    publishedAt: "2026-11-28",
    category: "相続",
    excerpt:
      "相続したがけ地・傾斜地の実家が土砂災害特別警戒区域（レッドゾーン）にあるときは、売却時に宅地建物取引業法第35条の重要事項説明で区域にあることと区域内の制限を買主へ伝えます。区域は2段階で、警戒区域（イエロー）は土砂災害防止法第7条で知事が指定する警戒避難体制を整備すべき区域、特別警戒区域（レッド）は同法第9条で知事が指定する建築物の損壊による著しい危害のおそれがある区域です。レッドゾーンでは特定開発行為に知事の許可（同法第10条）と建築物の構造規制がかかり、建て替えや売却の条件に影響します。東京都文京区の宅地建物取引士兼行政書士が条文から整理します。売買仲介・重要事項説明は不動産（当社）、区域内の設計・許可は建築士、相続登記は司法書士、遺産分割の紛争は弁護士、譲渡所得は税理士へ、それぞれ独立した事業体として別々にご契約いただく分離受任で進めます。",
    keywords: [
      "相続 実家 土砂災害特別警戒区域 レッドゾーン 売却",
      "土砂災害防止法 7条 9条 10条 特定開発行為",
      "イエローゾーン レッドゾーン 重要事項説明",
      "宅建業法施行規則 16条の4の3 土砂災害警戒区域",
      "特別警戒区域 建て替え 許可 構造規制",
    ],
    tags: ["相続", "土砂災害", "レッドゾーン", "重要事項説明"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "204-chugokugo-pro-touki-jiko-shomeisho-yomikata-kou-otsu-ku-dd.md",
    slug: "chugokugo-pro-touki-jiko-shomeisho-yomikata-kou-otsu-ku-dd",
    title: "【中国語・専門家向け】日本の登記事項証明書（登記簿）の読み方 — 表題部・甲区・乙区・抵当権・差押",
    publishedAt: "2026-11-28",
    category: "投資・事業用不動産",
    excerpt:
      "日本の登記事項証明書（登記簿）は、不動産登記法に基づき土地は一筆・建物は一個ごとに作られる登記記録の書面です（法第2条第5号）。構成は表題部（表示に関する登記＝物件の物理情報）と権利部（権利に関する登記）に分かれ（法第2条第7号・第8号）、権利部は甲区（所有権に関する登記）と乙区（所有権以外の権利）に区分されます（不動産登記規則第4条第4項）。甲区では差押・仮処分・仮登記、乙区では抵当権・根抵当権が読めます。日本の不動産・相続を扱う中国・台湾の専門家に向けて、東京都文京区の宅地建物取引士兼行政書士が条文から読み方を整理します。登記の申請・抵当権抹消は司法書士、権利の有効性や占有・境界の紛争は弁護士、売買仲介は不動産（当社）、税務は税理士へ、それぞれ独立した事業体として別々にご契約いただく分離受任で進めます。",
    keywords: [
      "登記事項証明書 読み方 表題部 甲区 乙区",
      "不動産登記法 2条 59条 83条 権利部",
      "甲区 差押 仮処分 仮登記 不動産登記法105条",
      "乙区 抵当権 根抵当権 極度額 88条",
      "中国語圏 不動産 プロ デューデリ 登記簿",
    ],
    tags: ["投資・事業用不動産", "登記", "デューデリジェンス", "中国語圏"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi"],
  },
  {"file": "205-bunkyo-akiya-kazai-mitsumori-hikaku.md", "slug": "bunkyo-akiya-kazai-mitsumori-hikaku", "title": "文京区で実家の片付けを頼む前に。「一式」の見積りを比べる5項目", "publishedAt": "2026-11-30", "category": "相続", "excerpt": "空き家の片付け費用は、同じ部屋数でも残す品、階段の有無、当日の追加作業で変わります。安い方に決める前に、同じ部屋・同じ品を指定して比べましょう。相談のために、家じゅうを空にする見積りを先に取る必要はありません。", "keywords": ["文京区 空き家 片付け 見積り 比較", "空き家 片付け前 相談", "片付け 空き家"], "tags": ["空き家", "片付け"], "locales": ["ja", "en", "zh-tw", "zh"], "hubLinks": ["/souzoku/akiya"], "localesWithTranslations": ["en", "zh-tw", "zh"]},
  {"file": "206-akiya-chintai-aircon-shomei-setsubihyo.md", "slug": "akiya-chintai-aircon-shomei-setsubihyo", "title": "空き家のエアコンや照明は残せる？ 募集前に作る設備表", "publishedAt": "2026-11-30", "category": "相続", "excerpt": "以前使っていた家電が室内にあっても、すべてが借主に提供する設備になるわけではありません。部屋ごとに「貸す設備」「搬出するもの」「まだ未定」を分け、動作・故障時の連絡先・費用の扱いを広告に載せる前にそろえましょう。", "keywords": ["空き家 貸す エアコン 残置物 照明", "空き家 片付け前 相談", "貸す 空き家"], "tags": ["空き家", "貸す"], "locales": ["ja", "en", "zh-tw", "zh"], "hubLinks": ["/souzoku/akiya"], "localesWithTranslations": ["en", "zh-tw", "zh"]},
  {"file": "207-akiya-kagu-tatemono-chosa-mienai.md", "slug": "akiya-kagu-tatemono-chosa-mienai", "title": "家具が残った実家でも建物状況調査はできる？ 見えない場所の伝え方", "publishedAt": "2026-11-30", "category": "相続", "excerpt": "家具があるだけで、家全体を片付けるまで現地確認ができないわけではありません。ただし、大型家具や荷物で隠れた場所は見られないことがあります。「異常なし」と「確認できなかった」を分けて、必要な場所だけ次の確認を頼みます。", "keywords": ["空き家 インスペクション 家具がある 調査できない", "空き家 片付け前 相談", "査定 空き家"], "tags": ["空き家", "査定"], "locales": ["ja", "en", "zh-tw", "zh"], "hubLinks": ["/souzoku/akiya"], "localesWithTranslations": ["en", "zh-tw", "zh"]},
  {"file": "208-akiya-diy-chintai-nuru-mae-shodaku.md", "slug": "akiya-diy-chintai-nuru-mae-shodaku", "title": "空き家をDIY可で貸したい。借主が壁を塗る前に決めること", "publishedAt": "2026-11-30", "category": "相続", "excerpt": "「壁を塗ってもいいですよ」だけでは、どの部屋の、どこまで塗ってよいかは伝わりません。空き家をDIY可で貸すなら、着工前に場所・方法・費用・退去時の扱いを工事ごとに書き分けます。既存の不具合の修理は、模様替えとは別の話です。", "keywords": ["空き家 DIY賃貸 壁 塗装 貸主 承諾", "空き家 片付け前 相談", "貸す 空き家"], "tags": ["空き家", "貸す"], "locales": ["ja", "en", "zh-tw", "zh"], "hubLinks": ["/souzoku/akiya"], "localesWithTranslations": ["en", "zh-tw", "zh"]},
  {"file": "209-akiya-shisetsu-nyukyo-oya-no-kibo-memo.md", "slug": "akiya-shisetsu-nyukyo-oya-no-kibo-memo", "title": "親が施設に入ったら、実家をどうする？ 最初の面会で聞きたい3つのこと", "publishedAt": "2026-11-30", "category": "相続", "excerpt": "親御さんが施設に移ったら、片付けの手配より先に「戻って過ごしたいか」「手元に置きたい物は何か」「家族が調べてよいことは何か」を聞いてみてください。貸す・売ると今決めず、本人の言葉を残すところから始められます。", "keywords": ["施設に入った親 実家 片付け 何を聞く", "空き家 片付け前 相談", "施設 空き家"], "tags": ["空き家", "施設"], "locales": ["ja", "en", "zh-tw", "zh"], "hubLinks": ["/souzoku/akiya"], "localesWithTranslations": ["en", "zh-tw", "zh"]},
  {"file": "210-akiya-shashin-sodan-kokoku-tsukaiwake.md", "slug": "akiya-shashin-sodan-kokoku-tsukaiwake", "title": "実家の売却・賃貸で室内写真を頼まれたら？ 相談用と広告用の分け方", "publishedAt": "2026-11-30", "category": "相続", "excerpt": "家財が残った実家の写真は、不動産会社に状況を伝えるための写真と、一般に公開する募集写真を分けましょう。最初の相談に写真は必須ではありません。写真を渡す場合も、家族の情報を隠し、どこまで使ってよいかを決めてからにします。", "keywords": ["実家 片付け前 写真 相談 広告 個人情報", "空き家 片付け前 相談", "片付け前の相談 空き家"], "tags": ["空き家", "片付け前の相談"], "locales": ["ja", "en", "zh-tw", "zh"], "hubLinks": ["/souzoku/akiya"], "localesWithTranslations": ["en", "zh-tw", "zh"]},
  {"file": "211-akiya-baikyaku-sateisho-zentei-hikaku.md", "slug": "akiya-baikyaku-sateisho-zentei-hikaku", "title": "片付け前の空き家、2社の売却査定が違ったら？ 先にそろえる4つの前提", "publishedAt": "2026-11-30", "category": "相続", "excerpt": "売却査定の金額に差があるときは、平均を取る前に「家財は誰が片付ける想定か」「何を根拠に、いつまでに売る想定か」を確かめます。空にして引き渡す価格と、荷物を残す条件の価格をそのまま並べても、売主に残る金額は比べられません。", "keywords": ["空き家 売却 査定書 金額違う なぜ", "空き家 片付け前 相談", "査定 空き家"], "tags": ["空き家", "査定"], "locales": ["ja", "en", "zh-tw", "zh"], "hubLinks": ["/souzoku/akiya"], "localesWithTranslations": ["en", "zh-tw", "zh"]},
  {"file": "212-akiya-reform-yachin-kaishu-hikaku.md", "slug": "akiya-reform-yachin-kaishu-hikaku", "title": "空き家を貸す前のリフォーム、家賃差で何年かかる？ 2案を比べる計算例", "publishedAt": "2026-11-30", "category": "相続", "excerpt": "内装に追加投資するか迷ったら、「上がる家賃」だけでなく、工事中に入らない家賃と、何年間貸すつもりかを一緒に比べます。見積りを取る前なら仮の数字でもかまいません。ただし、安全や暮らしに必要な修繕は、節約の選択肢から外します。", "keywords": ["空き家 リフォーム 貸す 回収 比較", "空き家 片付け前 相談", "貸す 空き家"], "tags": ["空き家", "貸す"], "locales": ["ja", "en", "zh-tw", "zh"], "hubLinks": ["/souzoku/akiya"], "localesWithTranslations": ["en", "zh-tw", "zh"]},
  {"file": "213-akiya-kagi-azukari-hokan-henkyaku.md", "slug": "akiya-kagi-azukari-hokan-henkyaku", "title": "空き家の合鍵を預ける前に。遠方の家主が受取票に残したいこと", "publishedAt": "2026-11-30", "category": "相続", "excerpt": "空き家の鍵を預けるときは、本数だけでなく「何のために・誰が・いつまで使うか」を記録します。見回り、査定、内覧、工事は別の目的です。一度渡した鍵をどの目的にも使ってよいことにせず、依頼が終わったら返却まで照合します。", "keywords": ["空き家 合鍵 不動産会社 預ける 預かり証", "空き家 片付け前 相談", "遠方管理 空き家"], "tags": ["空き家", "遠方管理"], "locales": ["ja", "en", "zh-tw", "zh"], "hubLinks": ["/souzoku/akiya"], "localesWithTranslations": ["en", "zh-tw", "zh"]},
  {"file": "214-akiya-mansion-kagu-hanshutsu-kanri.md", "slug": "akiya-mansion-kagu-hanshutsu-kanri", "title": "空き家マンションから家具を出す日、管理室に先に聞くこと", "publishedAt": "2026-11-30", "category": "相続", "excerpt": "実家のマンションを片付ける日が決まったら、搬出業者を確定する前に管理室へ。作業時間・搬出経路・エレベーターの使い方は建物ごとに違います。売却や賃貸の相談を先に始め、実際に出す家具が決まってから日程を押さえる方法もあります。", "keywords": ["空き家 マンション 家具 搬出 管理組合", "空き家 片付け前 相談", "片付け 空き家"], "tags": ["空き家", "片付け"], "locales": ["ja", "en", "zh-tw", "zh"], "hubLinks": ["/souzoku/akiya"], "localesWithTranslations": ["en", "zh-tw", "zh"]},
  {"file": "215-akiya-amajimi-shuri-rireki-memo.md", "slug": "akiya-amajimi-shuri-rireki-memo", "title": "実家の天井に古い雨染み。見積りや査定で役立つ修繕履歴の残し方", "publishedAt": "2026-11-30", "category": "相続", "excerpt": "天井の染みを見つけたら、塗り直す前に場所と発見日を控えてください。「以前直したと聞いた」「請求書がある」「その後の雨で確認した」は、それぞれ違う情報です。出所を分けて残すと、不動産会社や建築の専門家に正確に伝えられます。", "keywords": ["空き家 雨染み 修理歴 記録 売る", "空き家 片付け前 相談", "売却準備 空き家"], "tags": ["空き家", "売却準備"], "locales": ["ja", "en", "zh-tw", "zh"], "hubLinks": ["/souzoku/akiya"], "localesWithTranslations": ["en", "zh-tw", "zh"]},
  {"file": "216-bunkyo-akiya-zumen-gaiyosho-daicho.md", "slug": "bunkyo-akiya-zumen-gaiyosho-daicho", "title": "文京区の実家の図面が見つからない。建築計画概要書と台帳証明で分かること", "publishedAt": "2026-11-30", "category": "相続", "excerpt": "引き出しに図面がないからといって、実家の賃貸・売却の相談を諦める必要はありません。ほしいのが部屋の寸法なのか、建築確認の記録なのかで探す先が違います。文京区の窓口で閲覧できる書類が、手元の設計図の代わりになるとは限りません。", "keywords": ["文京区 古い家 間取り図 ない 建築計画概要書", "空き家 片付け前 相談", "地域 空き家"], "tags": ["空き家", "地域"], "locales": ["ja", "en", "zh-tw", "zh"], "hubLinks": ["/souzoku/akiya"], "localesWithTranslations": ["en", "zh-tw", "zh"]},
  {"file": "217-akiya-kaigo-bed-rental-kaishu.md", "slug": "akiya-kaigo-bed-rental-kaishu", "title": "実家に介護ベッドが残ったら。家財整理の前に「返すもの」を見分ける方法", "publishedAt": "2026-11-30", "category": "相続", "excerpt": "介護ベッドや手すりは、室内にあるからといって家の所有物とは限りません。施設入居後に実家を貸す・売る予定でも、片付け業者へ一括で引き渡す前に、契約書や事業者ラベルで貸与品か購入品かを確認し、返却方法を貸与元に尋ねましょう。", "keywords": ["施設入居 実家 介護ベッド 返却 レンタル", "空き家 片付け前 相談", "施設 空き家"], "tags": ["空き家", "施設"], "locales": ["ja", "en", "zh-tw", "zh"], "hubLinks": ["/souzoku/akiya"], "localesWithTranslations": ["en", "zh-tw", "zh"]},
  {"file": "218-bunkyo-akiya-ame-naisui-genchi-zen.md", "slug": "bunkyo-akiya-ame-naisui-genchi-zen", "title": "文京区の空き家を見に行く前に。大雨時の内水・洪水マップはどう使い分ける？", "publishedAt": "2026-11-30", "category": "相続", "excerpt": "大雨の最中に実家や残した荷物を確認するために出かけるのは避けてください。普段のうちに、空き家の場所だけでなく、駅や道路からの経路を内水・洪水などの地図で確認します。災害時の行動は、自治体の最新の避難情報を優先します。", "keywords": ["文京区 空き家 内水ハザード 半地下 見回り", "空き家 片付け前 相談", "地域 空き家"], "tags": ["空き家", "地域"], "locales": ["ja", "en", "zh-tw", "zh"], "hubLinks": ["/souzoku/akiya"], "localesWithTranslations": ["en", "zh-tw", "zh"]},
  {"file": "219-akiya-jibun-de-tsukau-hi-kashikata.md", "slug": "akiya-jibun-de-tsukau-hi-kashikata", "title": "数年後に家族が使う空き家、いつまで貸せる？ 入居予定日から逆算する方法", "publishedAt": "2026-11-30", "category": "相続", "excerpt": "家族が使う日が決まっているなら、賃貸契約の終わりをその前日に置かないことです。退去後の点検・引越し準備の時間も引き算します。戻る時期が読めないなら、期限を決めて貸す案だけでなく、一定期間は貸さずに管理する案も残しましょう。", "keywords": ["空き家 子供が住むまで 貸す 戻る時期", "空き家 片付け前 相談", "貸す 空き家"], "tags": ["空き家", "貸す"], "locales": ["ja", "en", "zh-tw", "zh"], "hubLinks": ["/souzoku/akiya"], "localesWithTranslations": ["en", "zh-tw", "zh"]},
  {"file": "220-akiya-hitoma-nimotsu-kashihan-i.md", "slug": "akiya-hitoma-nimotsu-kashihan-i", "title": "実家の一部屋だけ荷物を残して貸したい。図面で先に確かめること", "publishedAt": "2026-11-30", "category": "相続", "excerpt": "一部屋を家主の物置として残せるかは、施錠できるかだけでは決まりません。借主が使える範囲、家主が出し入れする経路、設備や避難への影響を図面で確かめます。生活空間を通らないと荷物を出せない家では、外部保管も比較しましょう。", "keywords": ["空き家 家具 一部屋だけ残して 貸す", "空き家 片付け前 相談", "貸す 空き家"], "tags": ["空き家", "貸す"], "locales": ["ja", "en", "zh-tw", "zh"], "hubLinks": ["/souzoku/akiya"], "localesWithTranslations": ["en", "zh-tw", "zh"]},
  {"file": "221-akiya-pet-chintai-oya-boshu-joken.md", "slug": "akiya-pet-chintai-oya-boshu-joken", "title": "実家を「ペット可」で貸す前に。床を張り替えるより先に決める飼育条件", "publishedAt": "2026-11-30", "category": "相続", "excerpt": "空き家をペットと暮らせる住まいにしたいときは、まず建物で認められる条件と、家主が引き受けられる範囲を確認します。犬・猫の種類や頭数、既存の傷まで整理してから、必要な床や壁の工事を決めれば、改装が先走るのを防げます。", "keywords": ["空き家 ペット可 貸す オーナー 条件", "空き家 片付け前 相談", "貸す 空き家"], "tags": ["空き家", "貸す"], "locales": ["ja", "en", "zh-tw", "zh"], "hubLinks": ["/souzoku/akiya"], "localesWithTranslations": ["en", "zh-tw", "zh"]},
  {"file": "222-akiya-junkai-chintai-kanri-kirikae.md", "slug": "akiya-junkai-chintai-kanri-kirikae", "title": "空き家の見回り契約は、貸した後もそのまま？ 募集・入居時の引継ぎ表", "publishedAt": "2026-11-30", "category": "相続", "excerpt": "留守宅の換気や外観確認を委託していても、入居後の家賃管理・修繕受付まで頼んだことにはなりません。また、入居後は空き家の時と同じようには入れません。募集を始める日と鍵を渡す日の2回、誰が何をするかを見直しましょう。", "keywords": ["空き家管理 賃貸管理 切り替え 鍵 誰", "空き家 片付け前 相談", "管理から賃貸 空き家"], "tags": ["空き家", "管理から賃貸"], "locales": ["ja", "en", "zh-tw", "zh"], "hubLinks": ["/souzoku/akiya"], "localesWithTranslations": ["en", "zh-tw", "zh"]},
  {"file": "223-akiya-kasaihoken-mukyoju-tsutaekata.md", "slug": "akiya-kasaihoken-mukyoju-tsutaekata", "title": "実家が空き家になったら火災保険はどう伝える？ 解約する前の確認メモ", "publishedAt": "2026-11-30", "category": "相続", "excerpt": "親御さんが転居して誰も住んでいないときは、片付けや売却が終わるのを待たず、契約中の保険会社・代理店に現況を伝えてください。家財があるかだけでは分かりません。一時的な不在か、今後どう使う予定かを、分かる範囲で整理します。", "keywords": ["空き家 火災保険 施設入居 伝えること", "空き家 片付け前 相談", "維持 空き家"], "tags": ["空き家", "維持"], "locales": ["ja", "en", "zh-tw", "zh"], "hubLinks": ["/souzoku/akiya"], "localesWithTranslations": ["en", "zh-tw", "zh"]},
  {"file": "224-akiya-jutakuloan-chintai-ginko-sodan.md", "slug": "akiya-jutakuloan-chintai-ginko-sodan", "title": "住宅ローン返済中の自宅を貸したい。募集の前に金融機関に聞くこと", "publishedAt": "2026-11-30", "category": "相続", "excerpt": "住宅ローンが残る家は、空き家になったからすぐ貸せるとは限りません。借入先に「住めなくなった事情」「戻る見込み」「どんな期間、誰に貸したいか」を伝え、契約上の扱いを確認します。金融機関の回答前に入居日を確約しないことが大切です。", "keywords": ["住宅ローン 残る 空き家 貸す 銀行 相談 質問", "空き家 片付け前 相談", "融資と貸出 空き家"], "tags": ["空き家", "融資と貸出"], "locales": ["ja", "en", "zh-tw", "zh"], "hubLinks": ["/souzoku/akiya"], "localesWithTranslations": ["en", "zh-tw", "zh"]},
  {
    file: "225-jikan-kashi-chushajo-yochi-chushajoho-rogai-todokede.md",
    slug: "jikan-kashi-chushajo-yochi-chushajoho-rogai-todokede",
    title: "時間貸駐車場（コインパーキング）の用地を探す：駐車場法の路外駐車場届出と都市計画法で見る物件の可否",
    publishedAt: "2026-11-29",
    category: "投資・事業用不動産",
    excerpt:
      "駐車区画が500㎡以上の一般公共用路外駐車場は、無料・区域外でも出入口や車路の技術基準が適用されます。さらに都市計画区域内で料金を取る場合は事前の設置届が必要です。用地取得前に確認したい面積の数え方、出入口の例外、建築物を伴う計画の相談先を説明します。",
    keywords: [
      "コインパーキング 用地 要件",
      "路外駐車場 届出 駐車場法 500平方メートル",
      "時間貸駐車場 都市計画区域 開発許可",
      "駐車場 出入口 施行令 技術的基準",
      "機械式 立体駐車場 建築確認",
    ],
    tags: ["投資・事業用不動産", "許認可", "駐車場法", "都市計画"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "226-souzoku-chizu-konran-chiiki-hikkai-tokutei-tochi-baikyaku.md",
    slug: "souzoku-chizu-konran-chiiki-hikkai-tokutei-tochi-baikyaku",
    title: "相続した土地が地図混乱地域で公図と現況が合わない：売る前にやること、頼む先の順番",
    publishedAt: "2026-11-29",
    category: "相続",
    excerpt:
      "相続した土地の公図（地図）が現況と合わず売却・分筆・境界確定で止まっているときは、筆界（公法上の境界）と所有権界を分けて考えます。地図混乱地域で公図が信頼しにくいときは、民民の境界確定測量だけでなく、法務局の筆界特定制度（不動産登記法第123条以下）で筆界の位置を特定する道があります。申請できるのは所有権登記名義人等で相続人も含まれます。東京都文京区の宅地建物取引士兼行政書士が頼む先の順番を条文から整理します。",
    keywords: [
      "地図混乱地域 公図 現況 違う 売却",
      "筆界特定制度 不動産登記法123条 法務局",
      "筆界 所有権界 違い",
      "筆界特定 申請 手数料 期間 標準処理期間",
      "相続 土地 境界確定 分筆 順番",
    ],
    tags: ["相続", "筆界特定", "不動産登記法", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "227-chugokugo-buyer-chuko-jutaku-inspection-kashi-hoken-dd.md",
    slug: "chugokugo-buyer-chuko-jutaku-inspection-kashi-hoken-dd",
    title: "中古住宅を買う中国語の買主へ：既存住宅状況調査（インスペクション）と瑕疵保険をデューデリに組み込む",
    publishedAt: "2026-11-29",
    category: "投資・事業用不動産",
    excerpt:
      "中古住宅の調査報告書と瑕疵保険は別物です。構造や雨漏りの調査で確認できない部分、重要事項説明の対象となる調査期間、売主が宅建業者の場合と個人間売買で誰が保証するかを説明します。海外から契約前に取り寄せたい資料も整理します。",
    keywords: [
      "既存住宅状況調査 インスペクション 中古住宅",
      "宅地建物取引業法 35条 建物状況調査 重要事項説明",
      "既存住宅売買瑕疵保険 住宅瑕疵担保責任保険法人",
      "既存住宅状況調査技術者 建築士",
      "契約不適合責任 民法566条 中古住宅 買主",
    ],
    tags: ["投資・事業用不動産", "インスペクション", "宅地建物取引業法", "中国語"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi"],
  },
  {
    file: "228-juku-yobiko-bukken-youto-chiiki-tokutei-boka-hinan.md",
    slug: "juku-yobiko-bukken-youto-chiiki-tokutei-boka-hinan",
    title: "学習塾・予備校の物件は、契約前に何を確認するのか──用途地域・消防の用途区分・採光と避難",
    publishedAt: "2026-12-01",
    category: "投資・事業用不動産",
    excerpt:
      "学習塾・予備校のテナントで契約前に効くのは、①用途地域（学習塾は建築基準法別表第二で「学習塾、華道教室、囲碁教室その他これらに類する」用途として扱われ、第一種低層住居専用地域では独立店舗は原則不可〈兼用住宅50㎡以下〉・第二種低層住居専用地域と田園住居地域は150㎡以下、工業専用地域は不可）②消防法施行令別表第一の用途区分（認可された各種学校・専修学校の予備校は(7)項、認可のない学習塾や個人指導は原則(15)項。いずれも特定防火対象物ではない非特定防火対象物）③収容人員と延べ面積で決まる防火管理者・自動火災報知設備の要否、の3点です。東京都文京区の宅地建物取引士兼行政書士が、契約前に確認できることを条文から整理します。",
    keywords: [
      "学習塾 予備校 物件 用途地域",
      "学習塾 消防法 施行令別表第一 7項 15項",
      "学習塾 特定防火対象物 非特定",
      "予備校 用途変更 確認申請 200㎡",
      "学習塾 自動火災報知設備 延べ面積",
    ],
    tags: ["事業用不動産", "用途地域", "消防法", "建築基準法"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "229-lpgas-hanbai-chozo-bukken-hoan-kyori-youken.md",
    slug: "lpgas-hanbai-chozo-bukken-hoan-kyori-youken",
    title: "LPガス（液化石油ガス）販売所・貯蔵施設の物件要件は？保安距離と立地の見方",
    publishedAt: "2026-12-02",
    category: "投資・事業用不動産",
    excerpt:
      "LPガスの販売所・貯蔵施設に使えるかは、物件段階で三つを見ます。①貯蔵設備と敷地境界・火気・建物・保安物件（学校・病院など）の間に、貯蔵能力に応じた保安距離を確保できる敷地の広さ・形状があるか②貯蔵能力が経済産業省令で定める量（3,000kg＝3トン）以上かで、液化石油ガス法の設置許可（法第36条）が要るか登録申請時の記載で足りるか③用途地域（危険物の建築物は建築基準法別表第二で制限され、第一種低層住居専用地域などでは原則不可）。許認可は行政書士、高圧ガス保安法の貯蔵所は提出先の都道府県、消防は消防署、保安業務は指定保安機関に振り分けます。東京都文京区の宅地建物取引士兼行政書士が、契約前に確認できることを条文から整理します。",
    keywords: [
      "LPガス 販売所 物件",
      "液化石油ガス 貯蔵施設 設置許可",
      "LPガス 保安距離",
      "高圧ガス保安法 第一種貯蔵所 第二種貯蔵所 LPガス",
      "LPガス 貯蔵 用途地域",
    ],
    tags: ["事業用不動産", "許認可", "液化石油ガス法", "高圧ガス保安法"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "230-souzoku-kanri-fuzen-mansion-kanri-keikaku-nintei-baikyaku.md",
    slug: "souzoku-kanri-fuzen-mansion-kanri-keikaku-nintei-baikyaku",
    title: "相続した古いマンションは売れる？ 管理費の滞納・修繕積立金・管理計画認定の調べ方",
    publishedAt: "2026-12-02",
    category: "相続",
    excerpt:
      "築年数や管理計画認定の有無だけで売れないとは決まりません。売却前にそろえる管理資料、住戸の滞納と建物全体の積立不足の違い、相続登記を進める順番を整理します。",
    keywords: [
      "相続 管理不全 マンション 売却",
      "管理計画認定制度 マンション管理適正化法",
      "管理計画 認定 有効期間 5年",
      "区分所有法 第8条 特定承継人 滞納管理費",
      "相続登記 義務化 マンション",
    ],
    tags: ["相続", "区分所有", "マンション管理適正化法", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "231-muryo-teigaku-shukuhakujo-bukken-youken-shakaifukushiho.md",
    slug: "muryo-teigaku-shukuhakujo-bukken-youken-shakaifukushiho",
    title: "無料低額宿泊所を開くための物件要件：床面積・用途地域・防火はどう見るか",
    publishedAt: "2026-12-03",
    category: "投資・事業用不動産",
    excerpt:
      "無料低額宿泊所に使う物件を契約する前に、自治体の条例に基づく居室の面積・定員、建築基準法上の用途と用途変更の手続き、消防法上の区分に応じた設備を確認します。全国の省令だけで個別物件の可否は判断できません。図面と運営計画を持参し、所在地の福祉・建築・消防の各窓口に相談する順番を整理します。",
    keywords: [
      "無料低額宿泊所 物件要件",
      "無料低額宿泊所 居室 床面積 7.43平方メートル",
      "無料低額宿泊所 設備及び運営に関する基準 令和元年厚生労働省令第34号",
      "無料低額宿泊所 寄宿舎 用途地域 建築確認",
      "第2種社会福祉事業 社会福祉法 第2条第3項第8号",
    ],
    tags: ["投資・事業用不動産", "許認可", "社会福祉法", "用途地域"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "232-chugokugo-pro-nichiei-shasen-seigen-biru-volume-dd.md",
    slug: "chugokugo-pro-nichiei-shasen-seigen-biru-volume-dd",
    title: "日影規制・斜線制限で収益ビルの階数とボリュームはどう削られるか（中国語圏の実務者向け）",
    publishedAt: "2026-12-03",
    category: "投資・事業用不動産",
    excerpt:
      "収益ビルの建替えや開発を検討するときは、指定容積率だけでは建築できる延べ面積や階数は決まりません。前面道路の幅員、道路・隣地・北側の斜線制限、日影規制、高度地区などを重ねて、建築士に計画の成立性を確認するための資料を整理します。",
    keywords: [
      "斜線制限 日影規制 収益ビル デューデリ",
      "道路斜線 隣地斜線 北側斜線 建築基準法56条",
      "日影規制 別表第四 冬至日 条例指定",
      "前面道路幅員 容積率 低減 52条2項",
      "繁体字 プロ 収益ビル ボリューム",
    ],
    tags: ["投資・事業用不動産", "建築基準法", "斜線制限", "中国語"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi"],
  },
  {
    file: "233-kougyoujou-livehouse-gekijo-bukken-youto-boon-shoubou.md",
    slug: "kougyoujou-livehouse-gekijo-bukken-youto-boon-shoubou",
    title: "ライブハウスや小劇場を開くための物件要件——興行場の用途地域・特殊建築物・防音・消防",
    publishedAt: "2026-12-04",
    category: "投資・事業用不動産",
    excerpt:
      "ライブハウスや小劇場に使う物件は、契約前に用途地域・特殊建築物としての避難と内装・防音と近隣・消防区分を別々に確認します。多くは興行場法上の「興行場」に当たり、営業には都道府県知事等の許可が要ります。東京都文京区の宅地建物取引士兼行政書士が、契約前に確認できることを条文から順に整理します。",
    keywords: [
      "ライブハウス 物件 要件",
      "小劇場 興行場 許可",
      "興行場法 第2条 都道府県知事 許可",
      "劇場 用途地域 準住居 200平方メートル",
      "ライブハウス 防音 消防 用途変更",
    ],
    tags: ["投資・事業用不動産", "許認可", "興行場法", "用途地域"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "234-souzoku-sendensenka-chi-kubunchijoken-sensen-hosho-baikyaku.md",
    slug: "souzoku-sendensenka-chi-kubunchijoken-sensen-hosho-baikyaku",
    title: "送電線の下の土地（線下地）を相続したら——区分地上権・線下補償と売却の進め方",
    publishedAt: "2026-12-04",
    category: "相続",
    excerpt:
      "送電線が上空を通る線下地を相続したら、まず登記簿で区分地上権や地役権の有無を確認し、建築制限と線下補償契約の内容を別々に押さえます。制限は買主に承継され、相続税評価も下がり得ます。東京都文京区の宅地建物取引士兼行政書士が、売却・活用の前に確認できることを条文と財産評価基本通達から整理します。",
    keywords: [
      "線下地 相続 売却",
      "送電線 区分地上権 地役権",
      "線下補償 相続 承継",
      "財産評価基本通達 27-5 区分地上権に準ずる地役権",
      "送電線 建築制限 相続税評価",
    ],
    tags: ["相続", "区分地上権", "地役権", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "235-keito-yo-chikudenchi-storage-bukken-youto-shobo.md",
    slug: "keito-yo-chikudenchi-storage-bukken-youto-shobo",
    title: "系統用蓄電池（蓄電所）を遊休地に置けるか——用途地域・消防法・電気事業法の立地チェック",
    publishedAt: "2026-12-05",
    category: "投資・事業用不動産",
    excerpt:
      "遊休地に系統用蓄電所を置けるかは、用途地域より先に市街化調整区域かどうか、蓄電池が建築物・第一種特定工作物に当たるか、消防法の届出規模かで決まります。電気事業法の届出は事業者と経済産業省、消防の届出は所轄消防署、系統連系は一般送配電事業者の領域で、土地側の立地情報は不動産会社と行政書士が整理します。東京都文京区の宅地建物取引士兼行政書士が、契約前に確認できることを条文と公的資料から順に整理します。",
    keywords: [
      "系統用蓄電所 遊休地 立地",
      "系統用蓄電池 市街化調整区域 開発許可",
      "蓄電池 建築物 第一種特定工作物 国都計第7号",
      "蓄電池設備 消防法 届出 20kWh 火災予防条例",
      "系統用蓄電池 発電事業 電気事業法 1万kW",
    ],
    tags: ["投資・事業用不動産", "許認可", "都市計画法", "消防法"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "236-souzoku-miseinensha-tokubetsu-dairinin-fudosan-baikyaku.md",
    slug: "souzoku-miseinensha-tokubetsu-dairinin-fudosan-baikyaku",
    title: "相続人に未成年がいる不動産を売るには——特別代理人の選任から売却までの流れ",
    publishedAt: "2026-12-05",
    category: "相続",
    excerpt:
      "親と未成年の子が同じ相続で相続人になると、親が子を代理して遺産分割協議や売却契約を結ぶことは利益相反に当たり、家庭裁判所で子のために特別代理人を選ぶ必要があります。手続きの順は特別代理人の選任申立て、遺産分割協議、相続登記、売却です。東京都文京区の宅地建物取引士兼行政書士が、売る前に確認できることを民法の条文と裁判所の案内から整理します。",
    keywords: [
      "未成年 相続人 不動産 売却",
      "特別代理人 選任 家庭裁判所 民法826条",
      "親権者 子 利益相反 遺産分割",
      "特別代理人 子 複数 人数",
      "相続登記 義務化 3年 不動産登記法76条の2",
    ],
    tags: ["相続", "未成年", "特別代理人", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "237-golf-renshujo-bukken-youto-chosei-kuiki-kenchiku-kyoka.md",
    slug: "golf-renshujo-bukken-youto-chosei-kuiki-kenchiku-kyoka",
    title: "ゴルフ練習場を開くための物件は、どんな許認可と立地の確認が要りますか？",
    publishedAt: "2026-12-06",
    category: "投資・事業用不動産",
    excerpt:
      "打ちっぱなしの物件で最初に分かれるのは、その施設が都市計画法の第二種特定工作物（規模1ヘクタール以上の運動・レジャー施設）に当たるかどうかです。市街化調整区域でも、主として第二種特定工作物の建設目的の開発行為は立地基準（法第34条）の適用外。一方、防球ネットの鉄柱は高さ15メートル超で工作物の建築確認が要ります。東京都文京区の宅地建物取引士兼行政書士が、物件選定の観点を条文から整理します。",
    keywords: [
      "ゴルフ練習場 物件",
      "打ちっぱなし 市街化調整区域 開発許可",
      "第二種特定工作物 1ヘクタール 運動レジャー施設",
      "防球ネット 鉄柱 建築確認 15メートル",
      "ゴルフ練習場 農地転用",
    ],
    tags: ["事業用不動産", "許認可", "市街化調整区域", "開発許可"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "238-souzoku-shakuchi-tatemono-shakuchi-hishou-19jo-daidaku-baikyaku.md",
    slug: "souzoku-shakuchi-tatemono-shakuchi-hishou-19jo-daidaku-baikyaku",
    title: "相続した借地上の建物を地主が譲渡を認めてくれないとき、どう売れますか？",
    publishedAt: "2026-12-06",
    category: "相続",
    excerpt:
      "借地上の建物を第三者に売ると借地権も一緒に移るため、地主の承諾が要ります（民法第612条）。承諾が得られないときは、地主に不利となるおそれがなければ、裁判所が承諾に代わる許可を与える借地非訟という制度があります（借地借家法第19条）。介入権や申立ての流れまで、東京都文京区の宅地建物取引士兼行政書士が条文から整理します。",
    keywords: [
      "相続 借地 建物 売却",
      "借地非訟 承諾に代わる許可 借地借家法19条",
      "借地権 譲渡 地主 承諾 民法612条",
      "借地非訟 介入権 優先取得",
      "借地非訟 申立て 弁護士 管轄",
    ],
    tags: ["相続", "借地権", "借地非訟", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "239-chugokugo-pro-ryokan-hotel-eigyo-chii-shokei-ittoumai-dd.md",
    slug: "chugokugo-pro-ryokan-hotel-eigyo-chii-shokei-ittoumai-dd",
    title: "旅館・ホテルを一棟買いするとき、旅館業の営業許可は引き継げるか（地位承継のデューデリ・中国語圏の実務者向け）",
    publishedAt: "2026-12-08",
    category: "投資・事業用不動産",
    excerpt:
      "旅館・ホテルを一棟買いしても、営業許可は自動では付いてきません。許可は営業者に与えられたもので物件に付属しないからです（旅館業法第3条第1項）。株式譲渡で会社ごと取得するなら許可は会社に残りますが、事業譲渡（第3条の2・2023年12月13日施行）・合併分割（第3条の3）・相続（第3条の4）では都道府県知事等の承認が要ります。東京都文京区の宅地建物取引士兼行政書士が、取得の形ごとの扱いとデューデリの要点を条文から整理します。",
    keywords: [
      "旅館 ホテル 一棟買い 営業許可",
      "旅館業法 地位承継 第3条の2 事業譲渡 承認",
      "旅館業法 第3条の4 相続 60日 承認",
      "旅館業 株式譲渡 許可 承継不要",
      "旅館業法施行令 構造設備基準 一客室 7平方メートル",
    ],
    tags: ["投資・事業用不動産", "旅館業法", "許認可", "中国語"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "240-souzoku-tsuko-chiekiken-fuka-tochi-baikyaku-nagare.md",
    slug: "souzoku-tsuko-chiekiken-fuka-tochi-baikyaku-nagare",
    title: "相続した土地に『通行地役権』が付いていた——私道持分とどう違い、売却でどう扱うか",
    publishedAt: "2026-12-08",
    category: "相続",
    excerpt:
      "相続した土地に通行地役権が付いていたら、まず自分の土地が通路を使う側（要役地）か貸す側（承役地）かを登記で確かめます。通行地役権は私道の共有持分とは別の権利で、要役地の所有権に従って移転する物権です（民法第280条・第281条）。承役地の登記・地役権図面の見方、未登記の時効取得の扱い（最判平成10年2月13日）まで、東京都文京区の宅地建物取引士兼行政書士が条文から整理します。",
    keywords: [
      "通行地役権 相続 売却",
      "地役権 要役地 承役地 民法280条 281条",
      "地役権 登記 不動産登記法80条 地役権図面",
      "通行地役権 時効取得 民法283条 未登記 対抗",
      "通行地役権 私道持分 違い",
    ],
    tags: ["相続", "地役権", "私道", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "241-pachinko-7go-bukken-youken-hozen-taisho-kyori.md",
    slug: "pachinko-7go-bukken-youken-hozen-taisho-kyori",
    title:
      "ぱちんこ店（風営法4号営業）を出す物件はどう選ぶ？用途地域と保全対象施設からの距離",
    publishedAt: "2026-12-08",
    category: "投資・事業用不動産",
    excerpt:
      "ぱちんこ屋・まあじゃん屋は風営法第2条第1項第4号の営業（かつての7号営業）で、ゲームセンター（第5号）とは別です。物件の可否は、建築基準法の用途地域と、第4条第2項にもとづき政令の基準に従って都道府県条例が定める営業制限地域（住居集合地域・保全対象施設の周囲おおむね100メートル）の二重の網で決まります。東京都文京区の宅地建物取引士兼行政書士が、契約前に確認できることを条文と政令から整理します。",
    keywords: [
      "ぱちんこ 物件 風営法",
      "風営法 4号営業 ぱちんこ まあじゃん",
      "ぱちんこ 用途地域 遊技場 建築基準法 別表第二",
      "風営法 保全対象施設 距離 100メートル 施行令6条",
      "風営法 営業制限地域 都道府県条例",
    ],
    tags: ["事業用不動産", "許認可", "風営法", "用途地域"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "242-souzoku-kikaishiki-rittai-chushajo-tochi-baikyaku.md",
    slug: "souzoku-kikaishiki-rittai-chushajo-tochi-baikyaku",
    title:
      "機械式立体駐車場が建つ土地を相続した——撤去費用とピット埋戻しは誰の負担で売る？",
    publishedAt: "2026-12-08",
    category: "相続",
    excerpt:
      "機械式（タワー式・ピット式）立体駐車場付きの土地は、現況のまま売ることも、撤去・ピット埋戻しをして更地で売ることもできます。どちらが有利かは撤去・埋戻し費用、残置設備の契約不適合リスク、買主の使い道で決まります。現況有姿で設備の不具合をどこまで免責できるか（民法第562条〜第564条・第572条）まで、東京都文京区の宅地建物取引士兼行政書士が条文から整理します。",
    keywords: [
      "機械式駐車場 土地 相続 売却",
      "機械式立体駐車場 撤去費用 ピット 埋戻し",
      "駐車場 現況有姿 契約不適合 民法562条 572条",
      "機械式駐車装置 定期報告 建築基準法12条",
      "附置義務駐車場 撤去 駐車場法",
    ],
    tags: ["相続", "駐車場", "契約不適合責任", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "243-chugokugo-pro-kyutaishin-kubun-mansion-tatekae-ketsugi-dd.md",
    slug: "chugokugo-pro-kyutaishin-kubun-mansion-tatekae-ketsugi-dd",
    title:
      "旧耐震の区分マンションを買う前に確認する耐震診断と建替え決議（中国語圏の実務者向け）",
    publishedAt: "2026-12-08",
    category: "投資・事業用不動産",
    excerpt:
      "旧耐震（1981年〈昭和56年〉6月1日より前に建築確認）の区分マンションを買う前に、建替えという出口が合意形成できるかを見ます。建替え決議は区分所有法第62条で区分所有者及び議決権の各5分の4以上が原則。2026年4月1日施行の改正（令和7年法律第47号）で原則は維持しつつ、耐震性不足など一定の事由に限り4分の3へ緩和されました。東京都文京区の宅地建物取引士兼行政書士が、取得前デューデリの要点を条文と国交省資料から整理します。",
    keywords: [
      "旧耐震 区分マンション 購入前 DD",
      "建替え決議 区分所有法 第62条 5分の4",
      "区分所有法 改正 2026年4月1日 4分の3 令和7年法律第47号",
      "新耐震 1981年6月1日 建築確認",
      "マンション管理計画認定制度 修繕積立金",
    ],
    tags: ["投資・事業用不動産", "区分所有法", "旧耐震", "中国語"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi"],
  },
  {
    file: "244-chugokugo-pro-sokochi-toshi-jidai-kaitei-koshin-kyozetsu-dd.md",
    slug: "chugokugo-pro-sokochi-toshi-jidai-kaitei-koshin-kyozetsu-dd",
    title:
      "中国語話者の専門家向け：底地（そこち）に投資する前に確認する地代・更新・出口のデューデリ",
    publishedAt: "2026-12-11",
    category: "投資・事業用不動産",
    excerpt:
      "底地に投資するとは、借地権が付いた土地の所有権を、地代を受け取る立場として買うことです。取得前に見るのは地代の改定余地と滞納リスク、更新・建替えの見通し、将来の出口。普通借地権では更新拒絶に正当の事由が必要ですが、定期借地権には法定更新がありません。地代や更新料・建替承諾料は、適用法と契約内容を確認します。東京都文京区の宅地建物取引士兼行政書士が、中国本土・台湾の専門家向けに条文から整理します。",
    keywords: [
      "底地 投資 購入前 DD",
      "借地借家法 第11条 地代等増減請求権",
      "借地 更新拒絶 正当事由 第6条",
      "底地 借地権 同時売却 等価交換",
      "財産評価基本通達 借地権割合 底地 評価",
    ],
    tags: ["投資・事業用不動産", "借地権", "底地", "中国語"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi"],
  },
  {
    file: "245-nouka-restaurant-nouhaku-chosei-kuiki-nochi-tenyo-bukken.md",
    slug: "nouka-restaurant-nouhaku-chosei-kuiki-nochi-tenyo-bukken",
    title:
      "市街化調整区域の農地で農家レストラン・農泊を始める物件の要件は？",
    publishedAt: "2026-12-11",
    category: "投資・事業用不動産",
    excerpt:
      "市街化調整区域の農地で農家レストランや農泊を始める前に、農用地利用計画、農地転用、開発・建築規制を別々に確認します。農用地区域（青地）内でも、要件を満たす農家レストランは農業用施設用地への用途区分変更を検討できます。ただし同じ建物で宿泊を兼ねると、建物全体がこの扱いの対象外です。飲食・宿泊の営業許可や届出も整理します。",
    keywords: [
      "農家レストラン 市街化調整区域 農地 物件",
      "農泊 農家民宿 住宅宿泊事業法 旅館業法",
      "農地転用 農地法4条 5条 農振除外",
      "農用地区域 農業用施設用地 用途区分変更 農振除外",
      "都市計画法 34条 開発許可 調整区域",
    ],
    tags: ["投資・事業用不動産", "許認可", "農地転用", "市街化調整区域"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi"],
  },
  {
    file: "246-scrap-yard-kinzoku-kuzu-saisei-shigen-jorei-bukken-ricchi.md",
    slug: "scrap-yard-kinzoku-kuzu-saisei-shigen-jorei-bukken-ricchi",
    title:
      "金属スクラップ・再生資源ヤードを置ける土地か—近年の『ヤード条例』で物件選びはどう変わったか",
    publishedAt: "2026-12-13",
    category: "投資・事業用不動産",
    excerpt:
      "金属スクラップや再生資源の屋外保管用地を選ぶ際は、保管物の性状、所在地の条例と都市計画・建築上の要件を事前に確認します。千葉県の条例は2024年4月1日、埼玉県の条例は2025年1月1日施行です。青空置場と建築を伴う計画では、開発許可の扱いが異なります。条例の許可や届出と、国の法令に基づく手続が別であることも含め、契約前の確認点を整理します。",
    keywords: [
      "金属スクラップ ヤード 土地",
      "ヤード条例 特定再生資源 屋外保管 許可",
      "千葉県 特定再生資源屋外保管業 条例 令和6年",
      "廃棄物処理法 有害使用済機器 17条の2",
      "市街化調整区域 開発許可 都市計画法 29条 34条",
    ],
    tags: ["事業用不動産", "許認可", "ヤード条例", "市街化調整区域"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "247-souzoku-hisai-kubun-shoyu-mansion-saiken-torikowashi-baikyaku.md",
    slug: "souzoku-hisai-kubun-shoyu-mansion-saiken-torikowashi-baikyaku",
    title:
      "相続した被災マンションをどうするか：再建・取壊し・売却への備え",
    publishedAt: "2026-12-13",
    category: "相続",
    excerpt:
      "災害で被害を受けた分譲マンションの一室を相続したときは、まず建物の被災状況、管理組合の方針、適用される決議の種類を確認します。区分所有法と被災区分所有法では、災害指定や建物の状態などにより適用関係が異なります。相続登記、決議の進み方、売却時に調べる書類を、個別の法的判断や税務相談とは分けて整理します。",
    keywords: [
      "被災マンション 相続 売却",
      "被災区分所有建物 再建等 特別措置法 5条 2条",
      "区分所有法 建替え決議 62条 5分の4 4分の3",
      "取壊し決議 敷地売却決議 3分の2 被災",
      "被災マンション 持分 売却 空き家 3000万円控除",
    ],
    tags: ["相続", "区分所有法", "被災マンション法", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "248-chugokugo-pro-gaikoku-hojin-meigi-touki-sensei-kyojutsu-apostille.md",
    slug: "chugokugo-pro-gaikoku-hojin-meigi-touki-sensei-kyojutsu-apostille",
    title:
      "外国法人名義で日本の不動産を登記するとき、宣誓供述書とアポスティーユは？",
    publishedAt: "2026-12-14",
    category: "投資・事業用不動産",
    excerpt:
      "日本に支店登記のない外国法人でも、日本の不動産を法人名義で所有権の登記名義人になれます。ただし会社の登記事項証明書が取れないため、不動産登記令第7条第1項第1号が求める「代表者の資格を証する情報」を、代表者が本国の公証人の面前で宣誓する宣誓供述書（affidavit）で補うのが実務です。会社法人等番号を有しない外国法人の住所証明情報は令和5年12月15日付け法務省民二第1596号通達（令和6年4月1日以後の申請に適用）が扱います。外国書類を日本で使う認証は締約国かで分かれ、中国本土は2023年11月7日にアポスティーユ条約が発効（在日中国大使館の領事認証は同日停止）、台湾は非締約国で別ルートです。登記は司法書士、宣誓供述書の文案整理・認証取次は行政書士と公証役場、媒介は当社、課税は税理士に分けて、東京都文京区の宅地建物取引士兼行政書士が条文から整理します。",
    keywords: [
      "外国法人 名義 日本 不動産 登記",
      "宣誓供述書 affidavit 資格証明情報 不動産登記令 7条",
      "アポスティーユ 中国 2023年11月7日 領事認証 停止",
      "台湾 ハーグ条約 非締約 認証 台北駐日経済文化代表処",
      "会社法人等番号ない 外国法人 住所証明情報 民二1596号 通達",
    ],
    tags: ["投資・事業用不動産", "外国法人", "登記", "アポスティーユ", "中国語圏"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi"],
  },
  {
    file: "249-chugokugo-buyer-teiki-shakuchiken-mansion-zonzoku-kaitai-dd.md",
    slug: "chugokugo-buyer-teiki-shakuchiken-mansion-zonzoku-kaitai-dd",
    title:
      "定期借地権付き分譲マンションを買うときの残存期間・解体準備金・ローンの確認点（中国語投資家向け）",
    publishedAt: "2026-12-14",
    category: "投資・事業用不動産",
    excerpt:
      "定期借地権付き分譲マンションは、建物の専有部分は買主のものになりますが、土地は地主のもので、買主が取得するのは土地を一定期間使う定期借地権です。所有権マンションと違い地代を払い続け、一般定期借地権（借地借家法第22条）なら満了時に原則として建物を取り壊して更地で返します。残存期間が短いほど売りにくく担保評価も下がり、ローンの可否は残存期間と返済期間の関係等を見て金融機関が個別に判断します。地代・解体準備金・更新不可の条件は重要事項説明（宅地建物取引業法第35条・施行規則第16条の2）で確認します。登記は司法書士、税額の試算は税理士、融資可否は金融機関に分けて、東京都文京区の宅地建物取引士兼行政書士が条文から確認観点を整理します。",
    keywords: [
      "定期借地権付き分譲マンション 残存期間 ローン",
      "借地借家法 22条 一般定期借地権 50年 更新なし 建物買取請求なし",
      "事業用定期借地権 23条 居住用不可 建物譲渡特約付借地権 24条",
      "解体準備金 地代 保証金 重要事項説明 宅建業法35条 施行規則16条の2",
      "非居住者 外国法人 名義 定期借地権 賃借権 登記 司法書士",
    ],
    tags: ["投資・事業用不動産", "定期借地権", "区分所有", "中国語圏", "ローン"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi"],
  },
  {
    file: "250-souzoku-shikichiken-touki-nashi-kodai-mansion-bunri-shobun-baikyaku.md",
    slug: "souzoku-shikichiken-touki-nashi-kodai-mansion-bunri-shobun-baikyaku",
    title:
      "敷地権の登記がない古い区分マンションを相続したときの分離処分と売却の進め方",
    publishedAt: "2026-12-14",
    category: "相続",
    excerpt:
      "敷地権の登記がある区分マンションは建物の登記記録に土地の持分が一体化し、建物の移転登記だけで土地持分も動きます（不動産登記法第73条）。敷地権化されていない古い区分マンションは専有部分（建物）と土地の共有持分が別登記で、相続登記も移転登記も建物・土地それぞれに必要です。敷地権の一体化は昭和58年改正（昭和59年1月1日施行）で導入され、既存建物には分離処分できた時期があったため、数次相続で土地持分だけ名義がズレて残ることがあります。売る前に相続登記（2024年4月1日義務化・不動産登記法第76条の2）と名義の一致、共有者全員の同意を確定させます。相続登記・敷地権化は司法書士（表示は土地家屋調査士）、評価・譲渡課税は税理士、分割の争いは弁護士に分けて、東京都文京区の宅地建物取引士が条文から確認観点を整理します。",
    keywords: [
      "敷地権 登記ない 古い区分マンション 相続 売却",
      "区分所有法 22条 分離処分の禁止 2条6項 敷地利用権",
      "不動産登記法 44条1項9号 敷地権 46条 73条 敷地権である旨の登記",
      "昭和58年改正 昭和59年1月1日 施行 経過措置 分離処分",
      "相続登記 義務化 2024年4月1日 76条の2 164条 過料 数次相続",
    ],
    tags: ["相続", "区分所有法", "不動産登記法", "敷地権", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "251-neko-dobutsu-cafe-bukken-tenji-inshoku-nijyu-kyoninka.md",
    slug: "neko-dobutsu-cafe-bukken-tenji-inshoku-nijyu-kyoninka",
    title:
      "猫カフェ・動物カフェの物件を借りる前に——「展示」の動物取扱業登録と飲食店営業許可、二重の許認可で詰まる点",
    publishedAt: "2026-12-16",
    category: "投資・事業用不動産",
    excerpt:
      "猫カフェ・動物カフェは、来店客に動物を見せ触れ合わせる「展示」として第一種動物取扱業の登録（動物の愛護及び管理に関する法律第10条）が要り、飲み物や食事を出すなら別に飲食店営業許可（食品衛生法）が要ります。展示側は令和3年6月1日施行の飼養管理基準省令がケージ・運動スペース・温度管理・従業者数に応じた飼養頭数を求め、展示時間は原則午前8時から午後8時まで（生後1年以上の成猫は休息できる設備へ自由に移動できる状態で午後10時まで、1日の展示時間合計は12時間以内。幼齢は適用外）という細目があるため、休憩スペースを置ける間取りかが効きます。飲食側は令和3年6月1日施行の食品衛生法改正で施設基準が全国で共通化され、従事者専用の流水式手洗い・器具洗浄用のシンク・排水・換気・調理場と客席の区画が要ります。物件探しと賃貸借の媒介は当社、登録申請・営業許可申請の書類作成と提出代理は行政書士、施設基準の相談は保健所、用途変更の確認申請は建築士へ、東京都文京区の宅地建物取引士が契約前に確認できることを条文と自治体の案内から整理します。",
    keywords: [
      "猫カフェ 物件 許認可",
      "動物カフェ 展示 第一種動物取扱業 登録",
      "飼養管理基準省令 令和3年6月 展示時間 休息スペース",
      "猫カフェ 営業時間 午後10時 成猫 展示 12時間",
      "飲食店営業許可 施設基準 食品衛生法 手洗い シンク 保健所",
    ],
    tags: ["事業用不動産", "許認可", "動物取扱業", "飲食店営業許可"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "252-souzoku-genya-shoho-nijihigai-baikyaku-tehanashi.md",
    slug: "souzoku-genya-shoho-nijihigai-baikyaku-tehanashi",
    title:
      "原野商法で買った山林・別荘地を相続した——「買い取る」勧誘（二次被害）に注意し、出口を考える",
    publishedAt: "2026-12-16",
    category: "相続",
    excerpt:
      "原野商法で取得された山林・別荘地を相続したら、まず登記・現況・接道・利用規制を調べ、「買い取るので先に測量費・広告費を」という前払い勧誘（二次被害）に乗らないことが出発点です。原野商法は1970〜1980年代に値上がりの見込みがほぼない原野・山林・別荘地を偽って高値で売りつけた商法で、その土地の相続人・購入者を狙う二次被害を国民生活センターが繰り返し注意喚起しています（相談者は高齢者が多い）。売れないときの出口は、売却・相続土地国庫帰属制度（令和5年4月27日施行）・寄附・相続放棄で費用と可否が違い、相続登記は2024年4月1日から義務化されました（不動産登記法第76条の2）。詐欺的勧誘の被害相談は消費生活センター（188）・弁護士、売買の媒介は宅地建物取引業者、相続登記は司法書士、譲渡所得・税は税理士へ、東京都文京区の宅地建物取引士が調べ方・見分け方・出口の比較を公的注意喚起と条文から整理します。",
    keywords: [
      "原野商法 相続 山林 別荘地",
      "原野商法 二次被害 買い取る 前払い 測量費",
      "国民生活センター 原野商法 注意喚起 高齢者",
      "相続土地国庫帰属制度 令和5年4月27日 審査手数料 負担金",
      "相続登記 義務化 2024年4月 不動産登記法 76条の2",
    ],
    tags: ["相続", "原野商法", "二次被害", "相続土地国庫帰属制度", "相続登記"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "253-bouldering-climbing-gym-bukken-youto-henko-kenchiku-kakunin.md",
    slug: "bouldering-climbing-gym-bukken-youto-henko-kenchiku-kakunin",
    title:
      "ボルダリング・クライミングジムは、どんな物件で開けますか？用途地域と用途変更の確認申請",
    publishedAt: "2026-12-16",
    category: "投資・事業用不動産",
    excerpt:
      "ボルダリング・クライミングジムは、建築基準法施行令第115条の3第二号の「スポーツの練習場」として、同法別表第一（い）欄（三）項の特殊建築物に当たりうる用途です。既存の店舗・倉庫・工場を改修してジムにする場合、その用途に供する部分の床面積の合計が200平方メートルを超えるときは、原則として建築基準法第87条第1項により用途変更の確認申請が必要になります（200平方メートルの基準は平成30年法律第67号〔令和元年6月25日施行〕で100平方メートルから引き上げ）。ただし政令で指定する類似の用途相互間の変更は確認が不要で、同法施行令第137条の18第七号は体育館・ボーリング場・スケート場・水泳場・スキー場・ゴルフ練習場・バッティング練習場の相互間を挙げています。壁の構造安全性や用途変更の確認申請・構造計算は建築士・指定確認検査機関、消防用設備の要否は所轄消防署、用途地域の適否の最終確認は特定行政庁の領域です。物件の調査と賃貸借・売買の媒介は当社が担い、東京都文京区の宅地建物取引士が条文と公的資料から確認観点を整理します。",
    keywords: [
      "ボルダリング クライミングジム 物件 用途地域",
      "用途変更 確認申請 建築基準法 87条 200平方メートル",
      "スポーツの練習場 特殊建築物 別表第一 施行令 115条の3",
      "類似の用途 施行令 137条の18 ゴルフ練習場 体育館",
      "運動施設 第二種中高層住居専用地域 別表第二 建築不可",
    ],
    tags: ["事業用不動産", "用途変更", "確認申請", "用途地域", "運動施設"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "254-chugokugo-pro-takkengyo-menkyo-hosho-kyokai-partner-kakunin.md",
    slug: "chugokugo-pro-takkengyo-menkyo-hosho-kyokai-partner-kakunin",
    title:
      "日本の不動産会社（宅建業者）が合法か、どう確認しますか？免許番号・保証協会・取引態様の見分け方",
    publishedAt: "2026-12-16",
    category: "投資・事業用不動産",
    excerpt:
      "日本の不動産取引で相手方となる不動産会社が正当な事業者かは、宅地建物取引業の免許・営業保証金（または保証協会の弁済業務）・取引態様の明示という、宅地建物取引業法が定める3点から確かめられます。媒介・売買の当事者になれるのは免許を受けた宅地建物取引業者だけで、免許は2以上の都道府県に事務所を置くなら国土交通大臣、1の都道府県だけなら都道府県知事が与え、有効期間は5年で更新制です（第3条）。免許状況と行政処分歴は、国土交通省の「建設業者・宅建業者等企業情報検索システム」と「ネガティブ情報等検索サイト」で確認できます。買主の保護は、営業保証金（主たる事務所1000万円・その他の事務所ごと500万円。第25条、施行令第2条の4）か、保証協会の弁済業務（分担金は主たる事務所60万円・その他の事務所ごと30万円。第64条の9、施行令第7条）が担います。確認手順の案内と媒介は当社、宅建業免許の申請手続は行政書士、紛争の代理は弁護士に分けて、東京都文京区の宅地建物取引士が条文と公的制度から整理します。",
    keywords: [
      "日本 不動産会社 宅建業者 免許 確認",
      "宅建業 免許番号 括弧 更新回数 読み方",
      "営業保証金 1000万円 500万円 施行令 2条の4",
      "保証協会 弁済業務 分担金 60万円 30万円 64条の9",
      "取引態様の明示 34条 仲介手数料 46条 上限",
    ],
    tags: ["投資・事業用不動産", "宅建業免許", "営業保証金", "保証協会", "中国語圏"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi"],
  },
  {
    file: "255-kougyojo-live-house-theater-bukken-youto-tokushu-kenchiku-shobo.md",
    slug: "kougyojo-live-house-theater-bukken-youto-tokushu-kenchiku-shobo",
    title:
      "ライブハウス・小劇場を開きたい｜興行場の物件は用途地域・特殊建築物・消防のどこで決まる？",
    publishedAt: "2026-12-17",
    category: "投資・事業用不動産",
    excerpt:
      "ライブハウス・小劇場・ミニシアターの物件で先に外れるかどうかが決まるのは、用途地域・特殊建築物・消防の3つです。興行場法第1条第1項は興行場を「映画・演劇・音楽・スポーツ・演芸又は観せ物を公衆に見せ又は聞かせる施設」と定め、業として経営するには都道府県知事等の許可が要ります（第2条第1項）。構造設備・衛生の基準は都道府県の条例で定まるため自治体で中身が違います（第2条第2項・第3条）。建築基準法では劇場・映画館・演芸場・観覧場・公会堂・集会場が別表第一（い）欄（一）項の特殊建築物に当たりうるため、用途地域（第48条・別表第二。準住居地域は客席部分の床面積合計200平方メートル未満に限り建築可）で建てられる地域が限られ、既存建物を転用して客席部分が200平方メートルを超えるときは原則として用途変更の確認申請（第87条第1項）が必要です。消防では劇場等が消防法施行令別表第一（一）項の特定防火対象物に当たりうるため、自動火災報知設備・誘導灯・避難経路の確認が重くなります。興行場営業許可の該当性・施設基準適合の最終判断は都道府県（保健所）、特殊建築物・用途変更は建築士・指定確認検査機関・特定行政庁、消防用設備は所轄消防署の領域。物件の調査と媒介は当社が担い、それぞれ独立した事業体として別々にご契約いただく形でおつなぎします（紹介料のやりとりはありません）。",
    keywords: [
      "ライブハウス 小劇場 物件 興行場",
      "興行場法 第1条 第2条 第3条 都道府県 条例 構造設備基準",
      "劇場 映画館 演芸場 観覧場 別表第一 い欄 一項 特殊建築物",
      "別表第二 準住居地域 客席 200平方メートル 用途変更 確認申請 87条",
      "消防法施行令 別表第一 一項 特定防火対象物 自動火災報知設備 避難",
    ],
    tags: ["事業用不動産", "許認可", "興行場法", "用途地域", "消防法"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "256-souzoku-unyogata-hotel-kubun-shoyu-unei-itaku-baikyaku.md",
    slug: "souzoku-unyogata-hotel-kubun-shoyu-unei-itaku-baikyaku",
    title:
      "相続した「運用型ホテルの区分（コンドミニアム）」はどう売る？運営委託契約と旅館業の地位を踏まえて",
    publishedAt: "2026-12-17",
    category: "相続",
    excerpt:
      "相続した運用型ホテルの区分（コンドミニアムホテルの一室）は、普通の投資用マンションと同じく区分所有権として相続・売却できますが、運営委託契約と旅館業の地位という2つの引継ぎを先に読む必要があります。旅館業の営業許可は営業を営もうとする者に与えられ、建物や区分に付属しません（旅館業法第3条第1項）。許可は現に営業している運営受託者のまま、相続人は区分所有権（収益を受ける地位）を売るのが基本です。運営委託契約がマスターリース（賃貸借）型なら賃貸人たる地位は相続人が当然に承継し（民法第896条）、委任型なら委任者の死亡で原則終了する条文（民法第653条第1号）との関係を契約書で確かめます。相続税評価・取得費加算・譲渡所得は税理士、相続登記は司法書士、契約の承継や旅館業の地位・紛争は弁護士の領域。物件調査と媒介は当社が担い、それぞれ独立した事業体として別々にご契約いただく形でおつなぎします（紹介料のやりとりはありません）。",
    keywords: [
      "運用型ホテル コンドミニアム 区分 相続 売却",
      "運営委託契約 マスターリース 分配型 承継",
      "旅館業法 第3条第1項 営業許可 営業者 第3条の4 相続 60日",
      "民法 896条 相続 承継 653条 委任 終了",
      "取得費加算 租税特別措置法 39条 相続税 申告期限 3年",
    ],
    tags: ["相続", "区分所有", "旅館業法", "運営委託", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "257-tamokingata-jihatsu-houday-dou-bukken-shidoukunren-kyoyo-teiin.md",
    slug: "tamokingata-jihatsu-houday-dou-bukken-shidoukunren-kyoyo-teiin",
    title:
      "児童発達支援と放課後等デイを同じ物件で（多機能型）始めるには—指導訓練室の共用・面積・定員の考え方",
    publishedAt: "2026-12-18",
    category: "投資・事業用不動産",
    excerpt:
      "児童発達支援と放課後等デイサービスを一つの物件で運営するときは、発達支援室を共用できる条件、面積や定員の数え方、建物の用途や消防設備を契約前に確認します。多機能型事業所の指定を判断するのは指定権者です。物件調査と媒介は四葉不動産株式会社が担い、指定申請の書類作成や提出代理は行政書士に依頼できます。各事業体が別々に受任し、紹介料のやりとりはありません。",
    keywords: [
      "児童発達支援 放課後等デイ 多機能型 物件",
      "発達支援室 指導訓練室 共用 面積 2.47平方メートル",
      "多機能型 定員 合算 10人 第82条",
      "児童福祉施設等 建築基準法施行令 第19条 用途変更 確認申請",
      "消防法施行令別表第一 6項ハ 自動火災報知設備 スプリンクラー",
    ],
    tags: ["事業用不動産", "許認可", "障害児通所支援", "用途地域", "消防法"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "258-souzoku-oya-shakuya-shataku-koei-jutaku-shiyotaishaku-shokei.md",
    slug: "souzoku-oya-shakuya-shataku-koei-jutaku-shiyotaishaku-shokei",
    title:
      "親が借りて住んでいた家を相続したら—借家権は引き継げる？社宅・公営住宅・使用貸借はどうなる？",
    publishedAt: "2026-12-18",
    category: "相続",
    excerpt:
      "親が借りていた民間賃貸の借家権は原則として相続人が引き継ぎます。URの名義承継には要件を満たす同居親族の申請とURの承諾、公営住宅での継続居住には事業主体の承認が必要です。社宅は契約や社内規程によります。無償の使用貸借は原則として借主の死亡で終了します。相続放棄の申述先は、亡くなった方の最後の住所地を管轄する家庭裁判所です。放棄を検討中なら、解約や家財の処分の前に弁護士にご相談ください。",
    keywords: [
      "親 借家 相続 借家権 引き継げる",
      "使用貸借 借主死亡 終了 民法597条3項",
      "公営住宅 相続 承継 公営住宅法27条6項 同居者",
      "社宅 UR 相続 明渡し 残置物",
      "相続放棄 民法915条 939条 940条 敷金 622条の2",
    ],
    tags: ["相続", "借家権", "使用貸借", "公営住宅", "明渡し"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "259-dobutsu-byoin-juuiryo-bukken-youto-haisui-boon.md",
    slug: "dobutsu-byoin-juuiryo-bukken-youto-haisui-boon",
    title:
      "動物病院の物件は、契約前に何を確認するのか──用途地域・用途変更・排水と、開設届の主体",
    publishedAt: "2026-12-19",
    category: "投資・事業用不動産",
    excerpt:
      "動物病院の物件でまず効くのは、人の診療所とは別枠で「店舗・事務所」として用途地域の制限を受けること、居抜き・テナントで200㎡超の用途変更なら確認申請が要り得ること、そして診療排水・薬品・動物の遺体を物件側で処理できるかの3点です。診療施設の開設届は獣医師が都道府県知事へ、トリミングやペットホテルを預かりで併設するなら第一種動物取扱業の登録が別に加わります。東京都文京区の宅地建物取引士が、契約前に確認できる物件側の論点を条文と公的資料から整理します。",
    keywords: [
      "動物病院 物件",
      "動物病院 用途地域 店舗",
      "動物病院 用途変更 確認申請 200㎡",
      "動物病院 診療排水 下水道条例",
      "ペットホテル トリミング 第一種動物取扱業 登録",
    ],
    tags: ["事業用不動産", "許認可", "用途地域", "動物病院"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "260-souzoku-seisan-ryokuchi-tokutei-nozei-yuyo-kaitori-baikyaku.md",
    slug: "souzoku-seisan-ryokuchi-tokutei-nozei-yuyo-kaitori-baikyaku",
    title:
      "相続した農地が「生産緑地」だった──特定生産緑地・納税猶予・買取申出と、売る順番",
    publishedAt: "2026-12-19",
    category: "相続",
    excerpt:
      "相続した農地が「生産緑地」かどうかは、市区町村の都市計画図と生産緑地台帳で調べます。特定生産緑地に移行済みか未移行かで、買取りの申出ができる時期が変わります。相続税の納税猶予を受けているなら、買取りの申出や特定生産緑地の指定解除が猶予の打ち切り事由になり得るため、売る前の順番が特に重要です。生産緑地の指定解除・買取り申出の受理は市区町村、税額の判断は税理士で、東京都文京区の宅地建物取引士が、宅地化・売却の順番を条文と公的資料から整理します。",
    keywords: [
      "生産緑地 相続 売却",
      "特定生産緑地 移行 2022年問題",
      "生産緑地 買取りの申出 生産緑地法10条",
      "農地 相続税 納税猶予 打ち切り 70条の6",
      "生産緑地 行為制限 解除 宅地化",
    ],
    tags: ["相続", "農地", "生産緑地", "納税猶予", "売却"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "261-esports-gaming-cafe-bukken-youto-fuei-shobo-shinya.md",
    slug: "esports-gaming-cafe-bukken-youto-fuei-shobo-shinya",
    title:
      "eスポーツ施設・ゲーミングカフェの物件選び――用途地域・風営法該当性・消防・深夜営業の確認点",
    publishedAt: "2026-12-20",
    category: "投資・事業用不動産",
    excerpt:
      "eスポーツ施設・ゲーミングカフェの物件でまず切り分けるのは、風営法の「ゲームセンター等（5号営業）」に当たるかを所轄警察へ事前照会すること、用途地域と200㎡超の用途変更で建築確認が要り得ること、深夜の酒類提供や飲食で届出・許可が加わること、の3点です。風営法第2条第1項第5号のゲームセンター等は国家公安委員会規則で定める遊技設備で客に遊技をさせる営業で、ゲーミングPCが該当するかは設備と営業の実態で所轄警察が個別に判断します。許可・届出の申請支援は行政書士、用途変更は建築士・特定行政庁、消防は所轄消防署、食品営業許可は保健所です。東京都文京区の宅地建物取引士が、契約前に確認できる物件側の論点を条文と公的資料から整理します。",
    keywords: [
      "eスポーツ施設 物件",
      "ゲーミングカフェ 風営法 5号営業 該当",
      "eスポーツ 用途地域 用途変更 確認申請 200㎡",
      "深夜酒類提供飲食店営業 届出 風営法33条",
      "ゲーミングカフェ 消防 収容人員 原状回復 特約",
    ],
    tags: ["事業用不動産", "許認可", "用途地域", "風営法", "eスポーツ"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "262-chugokugo-buyer-chichu-shougaibutsu-kyu-jokaso-keiyaku-futekigo-dd.md",
    slug: "chugokugo-buyer-chichu-shougaibutsu-kyu-jokaso-keiyaku-futekigo-dd",
    title:
      "【簡体字・買主向け】古家付き土地の地中障害物・旧浄化槽と契約不適合責任――解体前デューデリジェンス",
    publishedAt: "2026-12-20",
    category: "投資・事業用不動産",
    excerpt:
      "古家付き土地の「地中障害物」は、地下に埋まった旧基礎・コンクリートガラ・旧浄化槽・古井戸などの物理的な埋設物で、化学物質による土壌汚染とは別の問題です。これがあると解体・造成費と工期が大きく変わり、売買契約の契約不適合責任（民法第562条〜、2020年4月1日施行の改正）に当たるかが争点になります。旧浄化槽の廃止は浄化槽法第11条の3の届出、売主の告知と不適合を知った時から1年以内の通知（民法第566条）、担保責任免除特約の限界（第572条）を押さえます。撤去工事は解体・地盤業者、契約の紛争は弁護士、登記は司法書士、税務は税理士に分けて、東京都文京区の宅地建物取引士が、非居住の買主が解体前DDで確認できる物件側の論点を条文から整理します。",
    keywords: [
      "古家付き土地 地中障害物 契約不適合責任",
      "旧浄化槽 撤去 浄化槽法 11条の3 廃止届",
      "地中障害物 土壌汚染 違い 地歴調査 レーダー探査",
      "民法 562条 566条 572条 契約不適合 期間制限",
      "非居住外国人 買主 特約 重要事項説明 宅建業法35条",
    ],
    tags: ["中国語圏", "契約不適合責任", "地中障害物", "浄化槽", "デューデリジェンス"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi"],
  },
  {
    file: "263-wedding-hiroen-kaijo-bukken-youto-chiiki-inshoku-shobo.md",
    slug: "wedding-hiroen-kaijo-bukken-youto-chiiki-inshoku-shobo",
    title:
      "結婚式場・ゲストハウスウェディング会場を開くとき、物件は何を確認する？用途地域・用途変更・飲食と消防",
    publishedAt: "2026-12-21",
    category: "投資・事業用不動産",
    excerpt:
      "披露宴の料理提供を伴う結婚式場・ゲストハウスウェディング会場は、建築基準法上おおむね「集会場」（別表第一（い）欄（一）項の特殊建築物）として用途地域の制限と避難・防火の基準を受け、既存建物を転用して集会場部分が200平方メートルを超えれば用途変更の確認申請（第87条第1項）が原則要ります。料理提供には食品衛生法第55条第1項の飲食店営業許可（保健所）が別に要り、深夜に酒類を提供するなら風営法第33条第1項の届出（公安委員会）が加わります。消防では集会場が消防法施行令別表第一（一）項ロ、厨房を伴う飲食部分が（三）項に当たりうるため区分で必要設備が変わります。用途変更の確認申請は建築士・特定行政庁、飲食店営業許可・深夜酒類提供の届出は行政書士、賃貸借・売買の媒介は宅建業（当社不動産）、近隣の騒音・日照紛争は弁護士の領域。物件調査と媒介は当社が担い、それぞれ独立した事業体として別々にご契約いただく形でおつなぎします（紹介料のやりとりはありません）。",
    keywords: [
      "結婚式場 ウェディング会場 物件",
      "結婚式場 集会場 別表第一 用途地域 第48条",
      "結婚式場 用途変更 確認申請 200平方メートル 87条",
      "披露宴 飲食店営業許可 食品衛生法 55条 深夜酒類提供 風営法33条",
      "結婚式場 消防法施行令別表第一 一項ロ 集会場 三項 飲食店",
    ],
    tags: ["事業用不動産", "許認可", "用途地域", "消防法", "飲食"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "264-souzoku-nochi-bank-chukan-kanri-kiko-riyoken-shoukei-kaiyaku-baikyaku.md",
    slug: "souzoku-nochi-bank-chukan-kanri-kiko-riyoken-shoukei-kaiyaku-baikyaku",
    title:
      "農地バンク（農地中間管理機構）に貸している農地を相続したら？契約の承継・中途解約・売却の進め方",
    publishedAt: "2026-12-21",
    category: "相続",
    excerpt:
      "農地バンク（農地中間管理機構）へ利用権を設定して貸していた農地を相続すると、賃貸人としての地位は相続人が民法第896条により承継し、機構との賃貸借は続きます。相続人は農地法第3条の3により農業委員会へ届出が必要で（おおむね10か月以内が目安）、貸付期間の途中で所有者の都合だけで解約して自分で使うことは原則できません（機構の賃貸借の解除は農地中間管理事業の推進に関する法律第20条・第21条第2項により知事の承認を受けて限定的な事由で行うもの）。売るときは貸付中のまま農地法第3条の許可で売るか、満了・解約後に第3条または第4条・第5条の許可（市街化区域内は届出）で売るかに分かれます。相続税の納税猶予を受けていた農地は、機構への特定貸付け（租税特別措置法第70条の6の2）なら打ち切り対象外ですが、売却すると原則打ち切りです。相続届出・転用許可は行政書士、登記は司法書士、税額は税理士、分割の紛争は弁護士の領域。物件調査と媒介は当社が担い、それぞれ独立した事業体として別々にご契約いただく形でおつなぎします（紹介料のやりとりはありません）。",
    keywords: [
      "農地バンク 相続 農地中間管理機構",
      "農地 利用権 相続 承継 民法896条",
      "農地中間管理事業法 第20条 第21条 解除 知事 承認",
      "農地法 3条の3 相続 届出 農業委員会 18条 解約",
      "農地 相続税 納税猶予 特定貸付け 措置法70条の6の2",
    ],
    tags: ["相続", "農地", "農地中間管理機構", "農地法", "納税猶予"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "265-ninkagai-hoiku-kigyoshudo-baby-hotel-bukken-todokede-kijun.md",
    slug: "ninkagai-hoiku-kigyoshudo-baby-hotel-bukken-todokede-kijun",
    title:
      "認可外保育施設（企業主導型・ベビーホテル）の物件はどこまで確認すればよい？用途地域・指導監督基準・59条の2の届出",
    publishedAt: "2026-12-23",
    category: "投資・事業用不動産",
    excerpt:
      "認可外保育施設（企業主導型・ベビーホテル等）の物件は、用途地域と用途変更、認可外保育施設指導監督基準に沿う面積・採光・避難・設備、そして児童福祉法第59条の2の届出の3点を契約前に確認します。認可保育所は児童福祉法第35条の認可を受けた児童福祉施設ですが、認可外は届出制で建築基準法上の『児童福祉施設等』に当然には該当せず、用途地域の扱いが分かれます。保育室の面積は概ね乳幼児1人当たり1.65㎡以上、2階以上に保育室を設ける場合は耐火・準耐火や避難施設の条件が課されます。届出は事業開始の日から1か月以内に都道府県知事等へ。物件調査・媒介は当社、届出書類は行政書士、建築確認・用途変更・採光・2方向避難・階段幅は建築士、保育士の配置・労務は社会保険労務士へ、それぞれ独立した事業体として別々にご契約いただく分離受任で、東京都文京区の宅地建物取引士が整理します。",
    keywords: [
      "認可外保育施設 物件 届出",
      "企業主導型保育 ベビーホテル 物件 用途地域",
      "認可外保育施設指導監督基準 面積 1.65平方メートル 避難",
      "児童福祉法 59条の2 届出 1か月 都道府県知事 62条の4",
      "認可外 建築基準法 児童福祉施設等 用途変更 消防法施行令別表第一",
    ],
    tags: ["事業用不動産", "許認可", "用途地域", "保育", "児童福祉法"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "266-chugokugo-pro-genjo-kaifuku-shikikin-seisan-guideline-chintai.md",
    slug: "chugokugo-pro-genjo-kaifuku-shikikin-seisan-guideline-chintai",
    title:
      "中文・海外オーナーが日本で賃貸を貸すとき、原状回復と敷金精算はどう扱う？退去時のガイドライン局面を貸主目線で整理",
    publishedAt: "2026-12-23",
    category: "投資・事業用不動産",
    excerpt:
      "日本で賃貸を貸す海外オーナー（貸主）の退去時精算では、通常損耗・経年変化は原則として貸主負担、賃借人の故意・過失・善管注意義務違反による特別損耗は賃借人負担です（民法第621条、2020年4月1日施行）。敷金は賃貸借の終了かつ明渡し時に未払賃料や賃借人負担分を控除した残額を返還します（第622条の2）。原状回復をめぐるトラブルとガイドライン（国土交通省・再改訂版 平成23年8月）は法的拘束力のない合意の目安で、経過年数（入居年数）の考え方が要点です。敷金等の額・授受の目的は宅地建物取引業法第35条の重要事項。管理業務の受託は賃貸住宅管理業者、費用負担の紛争は弁護士、非居住者オーナーの賃料・譲渡に係る源泉徴収・確定申告は税理士へ、それぞれ独立した事業体として別々にご契約いただく分離受任で、現地のプロ層向けに東京都文京区の宅地建物取引士が整理します。",
    keywords: [
      "海外オーナー 賃貸 原状回復 敷金 精算",
      "民法 621条 622条の2 原状回復 敷金 2020年4月1日施行",
      "原状回復ガイドライン 国土交通省 通常損耗 経過年数",
      "非居住者 賃料 源泉徴収 20.42% 所得税法212条 213条",
      "賃貸住宅管理業法 令和2年法律60号 宅建業法35条 重要事項説明",
    ],
    tags: ["中国語圏", "賃貸", "原状回復", "敷金", "非居住者"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi"],
  },
  {
    file: "267-souzoku-haigusha-kyojuken-1028jo-touki-baikyaku-seiyaku.md",
    slug: "souzoku-haigusha-kyojuken-1028jo-touki-baikyaku-seiyaku",
    title: "配偶者居住権が付いた実家、売れない？登記と売却の制約を整理する",
    publishedAt: "2026-12-25",
    category: "相続",
    excerpt:
      "配偶者居住権（長期・民法第1028条）が設定された建物は、所有権を相続した人が売ること自体はできますが、居住権が登記されていれば買主に対抗でき（第1031条）、買主は配偶者が住み続ける負担付き所有権を引き継ぎます。配偶者居住権は第三者に譲渡できない（第1032条第2項）ため、負担のない状態で売るには、配偶者に放棄・合意消滅してもらってから抹消登記を入れるのが実務の通例です。短期居住権（第1037条）との違い、存続期間（原則終身・第1030条）、相続税評価（相続税法第23条の2）、対価の有無で変わるみなし贈与・譲渡所得（相続税法第9条）、配偶者死亡で消滅する二次相続での扱い（民法第1036条・第597条第3項）までを整理します。抹消登記は司法書士、評価・相続税・二次相続は税理士、合意が調わない紛争は弁護士、売却の媒介は当社。それぞれ独立した事業体として別々にご契約いただき、紹介料のやりとりはありません。",
    keywords: [
      "配偶者居住権 売却 制約",
      "配偶者居住権 民法1028条 登記 1031条",
      "配偶者居住権 譲渡できない 1032条2項 負担付所有権",
      "配偶者短期居住権 1037条 違い",
      "配偶者居住権 消滅 みなし贈与 相続税法9条 23条の2",
    ],
    tags: ["相続", "配偶者居住権", "負担付所有権", "民法", "二次相続"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "268-seinen-kouken-kyojuyo-fudosan-shobun-kyoka-859jo3-ninchisho-oya-jitaku.md",
    slug: "seinen-kouken-kyojuyo-fudosan-shobun-kyoka-859jo3-ninchisho-oya-jitaku",
    title: "認知症の親の自宅を売る前に。居住用不動産の処分には家裁の許可がいる",
    publishedAt: "2026-12-25",
    category: "相続",
    excerpt:
      "認知症などで判断能力が低下した親の自宅は、本人が契約の意味を理解できない状態では家族が代わりに売ることはできません。本人に代わって売るには家庭裁判所が選ぶ成年後見人が要り（民法第7条・第8条・第843条）、売る物件が本人の居住用建物・敷地なら、後見人がついても別に家庭裁判所の許可が必要です（民法第859条の3）。許可を得ずにした居住用不動産の処分は無効とされます。意思能力を欠く契約の無効（民法第3条の2）、後見開始から売却までの順序、許可の前に契約を結んだ場合、相続後に相続人が売る場面との違いまで、本人存命の局面を一般情報として整理します。申立て書類の作成は司法書士・弁護士、登記は司法書士、譲渡所得・相続税は税理士、紛争は弁護士、媒介は当社。それぞれ独立した事業体として別々にご契約いただき、紹介料のやりとりはありません。",
    keywords: [
      "認知症 親 自宅 売却 成年後見",
      "成年後見人 居住用不動産 処分 家裁 許可 民法859条の3",
      "意思能力 民法3条の2 契約 無効",
      "後見開始 審判 民法7条 843条 選任",
      "居住用不動産 許可なき処分 無効",
    ],
    tags: ["相続", "成年後見", "居住用不動産", "民法", "認知症"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "269-souzoku-houki-kotei-shisanzei-genni-shoyusha-343jo.md",
    slug: "souzoku-houki-kotei-shisanzei-genni-shoyusha-343jo",
    title: "相続放棄したのに固定資産税の納付書が届いた。誰が払う？実家を手放す道筋を整理する",
    publishedAt: "2026-12-27",
    category: "相続",
    excerpt:
      "相続放棄をしても、亡くなった親の家の固定資産税の納付書が届くことがあります。固定資産税は賦課期日（1月1日・地方税法第359条）の所有者に課され、登記名義人が死亡していると第343条第2項後段により「現に所有している者」が納税義務者とされ、市区町村に放棄が届いていないと法定相続人だった人へ納付書や申告の求め（第384条の3）が送られることがあります。ただし放棄が受理されれば初めから相続人でなかったものとされ（民法第939条）、本来の納税義務者ではありません。放棄の時に占有していれば民法第940条の保存義務が残る点も別論点です。税額の計算・還付は市区町村と税理士、放棄の申述は弁護士・司法書士、相続土地国庫帰属の承認申請は行政書士、売却の媒介は当社。それぞれ独立した事業体として別々にご契約いただき、紹介料のやりとりはありません。",
    keywords: [
      "相続放棄 固定資産税 納付書 誰が払う",
      "地方税法343条2項 現に所有している者 納税義務者",
      "地方税法384条の3 現所有者 申告",
      "民法940条 相続放棄 保存義務 令和5年4月1日",
      "相続放棄 過誤納金 還付 地方税法17条",
    ],
    tags: ["相続", "相続放棄", "固定資産税", "地方税法", "空き家"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/souzoku"],
  },
  {
    file: "270-koshitsu-sauna-private-sauna-bukken-koshu-yokujoho-tekiyo-youto.md",
    slug: "koshitsu-sauna-private-sauna-bukken-koshu-yokujoho-tekiyo-youto",
    title: "個室サウナ・プライベートサウナの物件、公衆浴場法はかかる？用途地域と消防も確認する",
    publishedAt: "2026-12-27",
    category: "投資・事業用不動産",
    excerpt:
      "完全個室・貸切のプライベートサウナでも、業として不特定の客に入浴させるなら原則として公衆浴場法の営業許可が要ると考えて物件を選ぶのが安全です。公衆浴場法第1条は公衆浴場を「温湯、潮湯又は温泉その他を使用して、公衆を入浴させる施設」と定め、サウナ（蒸気浴・熱気浴）も行政の運用上その対象に含まれるとされ、第2条で知事（保健所設置市等ではその長）の許可が要ります。該当性の最終判断は保健所です。用途地域では公衆浴場（個室付浴場業に係るものを除く）は住居系でも建てられ得ますが、用途変更の確認申請（特殊建築物200㎡超）と、無人・個室の消防（消防法施行令別表第一（9）項イ）に注意。許可申請は行政書士、用途変更は建築士、賃貸借は当社、紛争は弁護士。それぞれ独立した事業体として別々にご契約いただき、紹介料のやりとりはありません。",
    keywords: [
      "個室サウナ プライベートサウナ 公衆浴場法 許可",
      "公衆浴場法 1条 定義 2条 営業許可 保健所",
      "個室付浴場業 風営法 違い 公衆浴場",
      "公衆浴場 用途地域 建築基準法 別表第二",
      "サウナ 消防法施行令 別表第一 9項イ 無人",
    ],
    tags: ["事業用不動産", "許認可", "公衆浴場法", "用途地域", "消防法"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/toushi", "/office"],
  },
  {
    file: "271-kaigai-owner-nyukyochu-yachin-minaoshi.md",
    slug: "kaigai-owner-nyukyochu-yachin-minaoshi",
    title: "日本のマンション、家賃を何年も据え置いたまま。入居中でも見直せる？",
    publishedAt: "2026-12-29",
    category: "海外オーナー向け",
    excerpt:
      "同じマンションで月25万円の募集を見つけたら、今の月20万円を見直せるでしょうか。最後に家賃を決めた日と成約事例を確かめ、弁護士費用が何か月分の増収に当たるかを、保有予定と比べます。金額は日本円です。",
    keywords: ["海外オーナー 家賃 見直し", "入居中 継続賃料", "賃貸中 売却 保有", "賃料改定 弁護士費用"],
    tags: ["賃貸経営", "海外オーナー", "継続賃料", "家賃の見直し"],
    locales: ["ja", "en", "zh-tw", "zh"],
    localesWithTranslations: ["en", "zh-tw", "zh"],
    hubLinks: ["/kaigai-owner/uru-kasu"],
  },
];

function toPlainText(md: string): string {
  return md
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .trim();
}

function parseFaq(content: string, label: string, heading = "よくある質問"): Faq[] {
  const escapedHeading = heading.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const m = content.match(new RegExp(`(?:^|\\n)## ${escapedHeading}\\n([\\s\\S]*?)(?=\\n## |$)`));
  if (!m) throw new Error(`${label}: 「## ${heading}」節が見つかりません`);
  const faqs: Faq[] = [];
  const re = /\*\*Q\.\s*([\s\S]*?)\*\*\n(A\.\s*[\s\S]*?)(?=\n\*\*Q\.|\s*$)/g;
  let q: RegExpExecArray | null;
  while ((q = re.exec(m[1])) !== null) {
    faqs.push({
      question: toPlainText(q[1]),
      answer: toPlainText(q[2].replace(/^A\.\s*/, "")),
    });
  }
  if (faqs.length === 0) throw new Error(`${label}: FAQを1件もパースできません`);
  return faqs;
}

function parseFrontmatter(raw: string, label: string): { meta: Record<string, string>; body: string } {
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`${label}: frontmatterが見つかりません`);
  const meta: Record<string, string> = {};
  for (const line of m[1].split("\n")) {
    const kv = line.match(/^([a-zA-Z-]+):\s*(.*)$/);
    if (kv) meta[kv[1]] = kv[2].replace(/^"(.*)"$/, "$1").trim();
  }
  for (const key of ["title", "excerpt", "category"]) {
    if (!meta[key]) throw new Error(`${label}: frontmatterに ${key} がありません`);
  }
  return { meta, body: m[2].trim() };
}

function readTranslation(spec: ArticleSpec, locale: "zh" | "zh-tw" | "en"): Translation {
  const p = resolve(process.cwd(), "scripts", "realestate-columns", locale, spec.file);
  const { meta, body } = parseFrontmatter(readFileSync(p, "utf-8"), `${locale}/${spec.file}`);
  // Legacy articles retain their original data. Reviewed drafts and future Daily
  // articles carry the exact translated FAQ heading so JSON-LD stays in that language.
  if (meta.faqHeading || REVIEWED_COLUMNS_20261010.has(spec.slug) || spec.publishedAt >= "2026-10-10") {
    if (!meta.faqHeading) throw new Error(`${locale}/${spec.file}: faqHeadingがありません`);
    const faq = parseFaq(body, `${locale}/${spec.file}`, meta.faqHeading);
    if (faq.length !== 4) throw new Error(`${locale}/${spec.file}: 公開前修正稿のFAQは4問必要です`);
    return { title: meta.title, excerpt: meta.excerpt, category: meta.category, content: body, faq };
  }
  return { title: meta.title, excerpt: meta.excerpt, category: meta.category, content: body };
}

function buildColumn(spec: ArticleSpec): SeedColumn {
  const jaPath = resolve(process.cwd(), "scripts", "realestate-columns", spec.file);
  const content = readFileSync(jaPath, "utf-8").trim();
  const translations: SeedColumn["translations"] = {};
  if (spec.localesWithTranslations?.includes("en")) translations.en = readTranslation(spec, "en");
  if (spec.localesWithTranslations?.includes("zh-tw")) translations["zh-tw"] = readTranslation(spec, "zh-tw");
  if (spec.localesWithTranslations?.includes("zh")) translations.zh = readTranslation(spec, "zh");
  return {
    business: "realestate",
    slug: spec.slug,
    title: spec.title,
    date: spec.publishedAt,
    category: spec.category,
    excerpt: spec.excerpt,
    content,
    status: "published",
    author: { ...AUTHOR },
    keywords: [...spec.keywords],
    tags: [...spec.tags],
    locales: [...spec.locales],
    faq: parseFaq(content, spec.file),
    translations: Object.keys(translations).length ? translations : undefined,
  };
}

/**
 * 検査は seed-realestate-columns-p6.ts のものを弱めずに引き継いでいる。
 * 追加した点は EXISTING_COLUMN_SLUGS を実行時に集めるようにしたことだけ。
 * ここの NG 判定を外して記事を通さない（記事側を直す）。
 */
function verify(cols: SeedColumn[], specs: ArticleSpec[]): string[] {
  const notes: string[] = [];
  const batchSlugs = new Set(cols.map((c) => c.slug));

  cols.forEach((c, i) => {
    const spec = specs[i];
    if (!c.content.startsWith("**結論（先に要点）**：")) {
      notes.push(`NG: ${spec.slug} が「**結論（先に要点）**：」で始まっていない`);
    }
    if (c.faq.length < 4) notes.push(`WARN: ${spec.slug} のFAQが${c.faq.length}件`);
    if (c.content.length < 1500) notes.push(`WARN: ${spec.slug} の本文が短い（${c.content.length}字）`);
    for (const hub of spec.hubLinks) {
      if (!c.content.includes(`](${hub})`)) notes.push(`NG: ${spec.slug} に ${hub} リンクなし`);
    }
    const links = [...c.content.matchAll(/\]\(\/column\/([a-z0-9-]+)\)/g)].map((x) => x[1]);
    for (const l of links) {
      if (l !== c.slug && !batchSlugs.has(l) && !EXISTING_COLUMN_SLUGS.has(l)) {
        // slug 自体は実在して、ルート接頭辞だけ間違っている場合がある。
        // 落とす条件は変えない。NG文面に直し方を書き足すだけ。
        const other = OTHER_BUSINESS_COLUMN_SLUGS.get(l);
        notes.push(
          other
            ? `NG: ${spec.slug} → 不明slug ${l}` +
                `（${other.label} ${other.prefix}/${l} に実在。ルート接頭辞の誤り。` +
                `リンクを ${other.prefix}/${l} に直す）`
            : `NG: ${spec.slug} → 不明slug ${l}`,
        );
      }
    }
    if (!c.content.includes("## この記事の出典（一次情報）")) notes.push(`NG: ${spec.slug} に出典節なし`);
    if (!c.content.includes("一般的な情報提供")) notes.push(`NG: ${spec.slug} に判断留保なし`);
    // 分離受任の明示（3事業体にまたがるため必須）
    if (!/それぞれ直接ご契約|独立した事業体|別々にご契約/.test(c.content)) {
      notes.push(`NG: ${spec.slug} に分離受任の明示なし`);
    }
    if (!/紹介料/.test(c.content)) notes.push(`NG: ${spec.slug} に紹介料の扱いの記載なし`);
    // 社労士は2026-09-01に開業した。開業**前**は「開業予定」の但し書きを必須にしていたが、
    // 開業後も掛け続けると、事実でない但し書きを本文に強制することになる。SR_LAUNCHED で切る。
    //
    // ★逆向きの検査（本文に「開業予定」「未開業」が残っていたらNG）は、ここに足さないこと。
    //   開業前に書かれた realestate 原稿6本（20/22/23/26/27/28）が「開業予定」を含んでおり、
    //   掃除より先に反転規則を入れると既存記事が一斉にNGになって seed dry-run が落ちる。
    //   順序は ①ここで切る → ②別PRで既存記事から「開業予定」を掃除 → ③そのあと反転規則
    //   （2026-09-01 浦松判断）。
    if (!SR_LAUNCHED && /社会保険労務士/.test(c.content) && !/開業予定/.test(c.content)) {
      notes.push(`NG: ${spec.slug} の社労士表記に「開業予定」の但し書きなし`);
    }
    // 助成金＝社会保険労務士の領域、補助金＝行政書士の領域。**業際の線であって開業の前後で
    // 変わる話ではない**ため、SR_LAUNCHED では切らない（2026-09-01：理由文が「開業前」に
    // なっていたのを業際に直しただけ。判定の挙動は変えていない）。
    if (/助成金/.test(c.content)) notes.push(`NG: ${spec.slug} に「助成金」（社労士の領域＝業際）あり`);

    if (c.translations) {
      for (const loc of ["en", "zh", "zh-tw"] as const) {
        const t = c.translations[loc];
        if (!t) continue;
        const relativeLinks = [...t.content.matchAll(/\]\((\/(?!\/)[^)]+)\)/g)].map(m => m[1]);
        if (relativeLinks.some(href => !isReviewedLocaleLink(spec.slug, loc, href))) {
          notes.push(`NG: ${spec.slug}/${loc} に未承認またはlocale不一致の相対内部リンクあり`);
        }
        if (!t.content.startsWith("**")) notes.push(`WARN: ${spec.slug}/${loc} が直答ブロックで始まっていない`);
      }
      if (c.translations.zh && !c.translations.zh.content.includes("四叶不动产株式会社")) {
        notes.push(`WARN: ${spec.slug}/zh のブランド表記を確認`);
      }
      if (c.translations["zh-tw"] && !c.translations["zh-tw"].content.includes("四葉不動產株式會社")) {
        notes.push(`WARN: ${spec.slug}/zh-tw のブランド表記を確認`);
      }
      if (c.translations.en && !c.translations.en.content.includes("Yotsuba Real Estate Co., Ltd.")) {
        notes.push(`WARN: ${spec.slug}/en のブランド表記を確認`);
      }
    }
  });

  const texts: Array<[string, string]> = [];
  for (const c of cols) {
    texts.push([c.slug, c.content + c.excerpt]);
    if (c.translations) {
      for (const loc of ["en", "zh", "zh-tw"] as const) {
        const t = c.translations[loc];
        if (t) texts.push([`${c.slug}/${loc}`, t.content + t.excerpt]);
      }
    }
  }
  for (const [label, text] of texts) {
    for (const w of FORBIDDEN_WORDS) {
      if (text.toLowerCase().includes(w.toLowerCase())) notes.push(`NG: ${label} に禁止語「${w}」あり`);
    }
  }

  // 追記型なのでバッチ内のslug重複を明示的に見る（同じ記事を2回書いても気づけるように）
  const seen = new Set<string>();
  for (const c of cols) {
    if (seen.has(c.slug)) notes.push(`NG: slug ${c.slug} が ARTICLES に重複している`);
    seen.add(c.slug);
  }

  return notes;
}

const EMIT_HEADER = `// このファイルは自動生成（npx tsx scripts/seed-realestate-columns-daily.ts --emit-ts）。直接編集しない。
// 原稿の正本＝scripts/realestate-columns/NN-<slug>.md（ja）＋{en,zh,zh-tw}/NN-<slug>.md（翻訳）。
// 修正はmd側→再生成で行う。用途＝/admin/columns/seed-realestate-daily からの管理者セッション経由upsert。
// 追記型。記事が増えてもこのファイルと管理画面ページは増やさない（枝番スクリプトを新設しないこと）。

export type RealestateSeedColumnDaily = {
  business: "realestate";
  slug: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  content: string;
  status: "published";
  author: { name: string; title: string };
  keywords: string[];
  tags: string[];
  locales: ("ja" | "en" | "zh-tw" | "zh")[];
  faq: { question: string; answer: string }[];
  translations?: {
    en?: { title: string; excerpt: string; content: string; category?: string; faq?: { question: string; answer: string }[] };
    "zh-tw"?: { title: string; excerpt: string; content: string; category?: string; faq?: { question: string; answer: string }[] };
    zh?: { title: string; excerpt: string; content: string; category?: string; faq?: { question: string; answer: string }[] };
  };
};

export const REALESTATE_COLUMNS_DAILY_SEED: RealestateSeedColumnDaily[] = `;

async function main() {
  const emitTs = process.argv.includes("--emit-ts");
  if (process.argv.includes("--write")) {
    console.error("--write は用意していません。本番投入は /admin/columns/seed-realestate-daily を正とします。");
    process.exit(1);
  }

  // ARTICLES が空でも例外を投げない（追記型なので「まだ0本」は正常な状態）。
  const cols = ARTICLES.map(buildColumn);

  // 許可リストは「リポジトリ由来 ∪ 本番sitemap由来」。verify() より前に union する。
  // 管理画面から直接作られた記事はリポジトリに原稿が無く、sitemap でしか実在を確認できない。
  const published = await fetchPublishedColumnSlugs();
  if (published) {
    const before = EXISTING_COLUMN_SLUGS.size;
    EXISTING_COLUMN_SLUGS = new Set([...EXISTING_COLUMN_SLUGS, ...published.realestate]);
    const added = EXISTING_COLUMN_SLUGS.size - before;
    console.log(
      `sitemap: /column/ を ${published.realestate.length} 件検出、` +
        `うち ${added} 件を許可リストに追加（許可リスト合計 ${EXISTING_COLUMN_SLUGS.size} 件）`,
    );
    // 許可リストではない。NG になったときに理由を言い当てるための対応表。
    OTHER_BUSINESS_COLUMN_SLUGS = published.other;
    if (OTHER_BUSINESS_COLUMN_SLUGS.size) {
      console.log(
        `sitemap: 他士業ルートを ${OTHER_BUSINESS_COLUMN_SLUGS.size} 件検出` +
          `（許可リストには入れない。ルート接頭辞の取り違えを指摘するためだけに使う）`,
      );
    }
  }

  const notes = verify(cols, ARTICLES);

  if (emitTs) {
    if (notes.some((n) => n.startsWith("NG"))) {
      console.error(notes.join("\n"));
      console.error("NGがあるため中断します。");
      process.exit(1);
    }
    const out = resolve(process.cwd(), "src/lib/data/realestate-columns-daily-seed.ts");
    writeFileSync(out, EMIT_HEADER + JSON.stringify(cols, null, 2) + ";\n");
    console.log(`emit-ts → ${out}（${cols.length}本）`);
    console.log(notes.length ? notes.join("\n") : "OK: 全チェック通過");
    return;
  }

  const preview = {
    generatedAt: new Date().toISOString(),
    note: "不動産コラム（追記型）。1本追加は ARTICLES に1エントリ追記。投入は /admin/columns/seed-realestate-daily。",
    articleCount: cols.length,
    verification: notes.length ? notes : ["OK: 全チェック通過"],
    articles: cols.map((c) => ({
      slug: c.slug,
      title: c.title,
      date: c.date,
      category: c.category,
      locales: c.locales,
      faq: c.faq.length,
      contentChars: c.content.length,
      translationChars: c.translations
        ? Object.fromEntries(
            Object.entries(c.translations).map(([k, v]) => [k, v ? v.content.length : 0]),
          )
        : undefined,
    })),
  };
  const out = resolve(process.cwd(), "scripts", "realestate-columns-daily.preview.json");
  writeFileSync(out, JSON.stringify(preview, null, 2));
  console.log(`dry-run → ${out}（${cols.length}本）`);
  console.log(preview.verification.join("\n"));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
