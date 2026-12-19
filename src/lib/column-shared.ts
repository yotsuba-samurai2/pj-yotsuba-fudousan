import type { LangCode } from "@/config/languages";

/**
 * コラムの型定義とロケール判定ヘルパー（クライアント/サーバー共用）。
 * Prisma を import しないこと（クライアントバンドルに含められる前提の純粋モジュール）。
 */

export type BusinessKey = "realestate" | "legal" | "labor";

export type ColumnStatus = "draft" | "published" | "deleted";

export type ColumnTranslation = {
  title: string;
  excerpt: string;
  content: string;
  category?: string;
  keywords?: string[];
  tags?: string[];
  author?: { name: string; title: string };
  faq?: Array<{ question: string; answer: string }>;
};

/** 旧 columns.ts の ColumnTranslationLocalized と同形（互換エイリアス） */
export type ColumnTranslationLocalized = ColumnTranslation;

/** 公開ページ用のコラム型（旧 src/lib/columns.ts の Column と同形） */
export type Column = {
  id?: string;
  business: BusinessKey;
  slug: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  content: string;
  status?: string;
  modifiedDate?: string;
  ogImage?: string;
  author?: { name: string; title: string };
  keywords?: string[];
  faq?: Array<{ question: string; answer: string }>;
  tags?: string[];
  /** このコラムを公開する言語。空配列＝全言語（Firestore時代の「未設定」と等価） */
  locales?: LangCode[];
  translations?: {
    en?: ColumnTranslationLocalized;
    "zh-tw"?: ColumnTranslationLocalized;
    zh?: ColumnTranslationLocalized;
  };
};

/** DBでローカライズ済みの一覧専用型。本文・翻訳オブジェクトを含めない。 */
export type ColumnSummary = Pick<Column,
  "business" | "slug" | "title" | "date" | "category" | "excerpt" | "tags"
>;

export type ColumnIndexEntry = Pick<Column, "slug" | "date" | "modifiedDate" | "locales">;

/** admin CRUD用のコラム型（旧 FirestoreColumn と同形。timestampはISO文字列） */
export type AdminColumn = {
  id: string;
  business: BusinessKey;
  slug: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  content: string;
  status: ColumnStatus;
  modifiedDate?: string;
  ogImage?: string;
  author?: { name: string; title: string };
  keywords?: string[];
  faq?: Array<{ question: string; answer: string }>;
  tags?: string[];
  /** このコラムを公開する言語。空配列＝全言語（後方互換のデフォルト） */
  locales?: LangCode[];
  translations?: {
    en?: ColumnTranslation;
    "zh-tw"?: ColumnTranslation;
    zh?: ColumnTranslation;
  };
  createdAt?: string;
  updatedAt?: string;
};

/** 互換エイリアス（旧 src/lib/firestore/columns.ts の FirestoreColumn） */
export type FirestoreColumn = AdminColumn;

/** 作成・upsert用の入力型 */
export type ColumnInput = Omit<AdminColumn, "id" | "createdAt" | "updatedAt">;

// ── Locale-aware helpers ──

/** locales 空配列（旧: 未設定）＝全言語許可。設定済みなら現在ロケールを含むかで判定 */
export function isLocaleAllowed(column: Pick<Column, "locales">, locale: LangCode): boolean {
  return (
    !column.locales ||
    column.locales.length === 0 ||
    column.locales.includes(locale)
  );
}

/**
 * 管理画面フォーム「公開する言語」チェックボックスの初期値。
 *
 * DBの `locales` は **空配列＝全言語公開**（上の isLocaleAllowed・sitemap.ts の
 * expandColumn と同じ規約）。seed-labor-columns.ts は翻訳3言語が揃った記事に
 * `locales: []` を書き込むため、社労士コラムの多くが空配列で保存されている。
 *
 * ColumnForm は初期値を `initialData?.locales ?? 全言語` としていたが、`??` は
 * null/undefined しか拾わず **空配列が素通り**する。その結果、全4言語で公開中の
 * 記事がフォーム上「1言語もチェックなし」と表示され、「最低1言語は選択してください」
 * が出て保存ボタンまで無効化されていた。表示を信じて日本語だけにチェックして保存すると
 * `locales: ["ja"]` が確定し、en/zh-tw/zh の3言語が404に落ちる（翻訳はDBに残るため
 * 気づきにくい）。
 *
 * 空配列を undefined と同じ「未設定」として扱い、全言語チェック済みで復元する。
 * `["ja","en","zh-tw","zh"]` は `[]` と挙動が等価なので、そのまま保存しても既存の
 * 公開状態は変わらない。
 */
export function initialLocaleSelection(
  locales: LangCode[] | undefined,
  allLocales: readonly LangCode[],
): LangCode[] {
  return locales && locales.length > 0 ? [...locales] : [...allLocales];
}

export function getLocalizedColumn(column: Column, locale: LangCode): Column;
export function getLocalizedColumn(column: ColumnSummary, locale: LangCode): ColumnSummary;
export function getLocalizedColumn(column: Column | ColumnSummary, locale: LangCode): Column | ColumnSummary {
  // 一覧は既にSQL側でローカライズ済み。
  if (!("content" in column)) return column;
  // 表示用データに全言語の翻訳を含めない。元の column は他言語の生成でも使う。
  const { translations, ...base } = column;
  const trans = locale === "ja" ? undefined : translations?.[locale];
  if (!trans) return base;

  return {
    ...base,
    title: trans.title || column.title,
    excerpt: trans.excerpt || column.excerpt,
    content: trans.content || column.content,
    category: trans.category || column.category,
    keywords: trans.keywords?.length ? trans.keywords : column.keywords,
    tags: trans.tags?.length ? trans.tags : column.tags,
    faq: trans.faq?.length ? trans.faq : column.faq,
    author:
      trans.author && (trans.author.name || trans.author.title)
        ? trans.author
        : column.author,
  };
}

// ── Internal linking helpers（main由来の純関数。Prisma非依存＝クライアント共用可） ──

/**
 * ある記事に関連する記事を最大 `limit` 本選ぶ。
 * 優先度: タグ一致数（重み2）→ カテゴリ一致（重み1）→ 公開日の新しい順。自身は除外。
 * 呼び出し側は現在ロケールで取得済み・ローカライズ済みの配列を渡す想定。
 */
export function pickRelatedColumns<T extends ColumnSummary>(
  all: T[],
  opts: { excludeSlug?: string; category?: string; tags?: string[]; limit?: number },
): T[] {
  const { excludeSlug, category, tags, limit = 3 } = opts;
  const score = (c: T): number => {
    let s = 0;
    if (tags?.length && c.tags?.length) {
      s += c.tags.filter((t) => tags.includes(t)).length * 2;
    }
    if (category && c.category === category) s += 1;
    return s;
  };
  return all
    .filter((c) => c.slug !== excludeSlug)
    .slice()
    .sort((a, b) => {
      const diff = score(b) - score(a);
      if (diff !== 0) return diff;
      return b.date.localeCompare(a.date);
    })
    .slice(0, limit);
}

/** ハブページのテーマ。カテゴリ・タグ文言はロケール依存・自由記述のためキーワードで横断照合する。 */
export type ColumnTheme = "souzoku" | "toushi" | "global";

const THEME_KEYWORDS: Record<ColumnTheme, string[]> = {
  // 相続・継承
  souzoku: ["相続", "繼承", "继承", "inherit", "inheritance", "estate"],
  // 投資・収益物件・グループホーム・社宅
  toushi: [
    "投資", "投资", "収益", "收益", "グループホーム", "社宅",
    "invest", "yield", "rental income",
  ],
  // 外国人・多言語・台湾・在留資格
  global: [
    "外国人", "外國人", "台湾", "台灣", "在留", "ビザ", "査証",
    "foreign", "overseas", "visa", "resident",
  ],
};

/**
 * テーマに合致するコラムを新着順で最大 `limit` 本返す。
 * category・tags のいずれかにキーワード（部分一致・大文字小文字無視）が含まれれば合致とみなす。
 */
export function filterColumnsByTheme<T extends ColumnSummary>(
  all: T[],
  theme: ColumnTheme,
  limit = 3,
): T[] {
  const keywords = THEME_KEYWORDS[theme].map((k) => k.toLowerCase());
  const matches = (c: T): boolean => {
    const haystack = [c.category, ...(c.tags ?? [])]
      .join(" ")
      .toLowerCase();
    return keywords.some((k) => haystack.includes(k));
  };
  return all
    .filter(matches)
    .slice()
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, limit);
}

// ── 不動産コラム末尾CTAの出し分け（2026-09-05 月次点検 INIT-04） ──

/** column/[slug] の末尾 CtaBand に渡す variant / intent（intent は contact-intake.ts の realestate キー） */
export type RealestateColumnCta = {
  variant: "sale";
  intent: "souzoku" | "sale" | "management";
};

/**
 * 不動産コラム詳細の末尾 CtaBand を、売る側・相続人向けの "sale" バリアントに切り替えるかを決める純関数。
 * 判定は **ja 正本の category のみ**（tags は見ない。tags「非居住者」等で判定すると、買主向け記事
 * （投資・事業用不動産）に売主向けCTAが出る誤爆が起きるため）。
 * ★呼び出し側は getLocalizedColumn 前の base（ja）を渡すこと。en/zh の category は
 *   "Inheritance"／"继承" 等に差し替わるため一致しない＝既定CTAに落ちる。
 * - 「相続」で始まる（相続／相続不動産ガイド 等）→ intent "souzoku"
 * - 「離日・売却」「土地・売却」→ intent "sale"
 * - 「海外オーナー向け」→ intent "management"
 * - それ以外（投資・事業用不動産／グループホーム／賃貸の基礎 等）→ undefined＝現行既定のCTAのまま
 */
export function resolveRealestateColumnCta(
  col: Pick<Column, "category">,
): RealestateColumnCta | undefined {
  const category = (col.category ?? "").trim();
  if (category.startsWith("相続")) return { variant: "sale", intent: "souzoku" };
  if (category === "離日・売却" || category === "土地・売却") return { variant: "sale", intent: "sale" };
  if (category === "海外オーナー向け") return { variant: "sale", intent: "management" };
  return undefined;
}
