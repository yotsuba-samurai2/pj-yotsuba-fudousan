import type { NextConfig } from "next";
import { INVESTOR_ART, INVESTOR_ROBOTS } from "./src/lib/investor-path";
import { OPTIMIZABLE_REMOTE_PATTERNS } from "./src/lib/shared/image-hosts";

const securityHeaders = [
  { key: "X-DNS-Prefetch-Control", value: "on" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  // These directives preserve static/ISR pages, inline Next.js bootstrap and
  // JSON-LD, analytics, maps and the AI widget. This is not a script allowlist.
  { key: "Content-Security-Policy", value: "base-uri 'self'; object-src 'none'; frame-ancestors 'self'" },
  { key: "Referrer-Policy", value: "origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  // Use the deployment target, not NODE_ENV (which is also production for previews).
  env: { NEXT_PUBLIC_GUIDE_CANONICAL: process.env.VERCEL_ENV === "production" ? "1" : "0" },
  ...(process.env.INVESTOR_LOCAL_DEMO === "1" ? { devIndicators: false as const } : {}),
  images: {
    // Allow opt-in lighter hero images; other images keep the default 75.
    qualities: [60, 75],
    // 小型端末のDPR 1でも640pxを取得していたため420pxを追加。
    // 高DPR端末・PC用の標準サイズは維持する。
    deviceSizes: [420, 640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    // 物件写真（自社 Supabase Storage の公開バケットのみ）。定義は image-hosts.ts が正本
    remotePatterns: [...OPTIMIZABLE_REMOTE_PATTERNS],
  },
  // app/[locale]/ の値は任意のServer Componentから next/root-params で読む
  // （getRequestLocale.ts）。リクエストAPI（headers/cookies）と違い静的生成と両立する。
  // ※Next 16.3 で next/root-params が既定で使えるようになり、
  //   experimental.rootParams は不要（残すと非推奨警告＋型エラー）。
  experimental: {
    // ローカルのビルド検証用ノブ：prisma dev の使い捨てDBは最大10接続のため、
    // NEXT_BUILD_WORKERS=2 等で静的生成ワーカー数を絞る（未設定＝Vercel本番はデフォルト）。
    ...(process.env.NEXT_BUILD_WORKERS
      ? { cpus: Number(process.env.NEXT_BUILD_WORKERS) }
      : {}),
  },
  async rewrites() {
    // The proxy validates the exact active monthly path before this internal rewrite.
    return { beforeFiles: [{source:"/folia-aurea-:label/:tail*", destination:"/toushi/folia-aurea-:label/:tail*"}], afterFiles:[], fallback:[] };
  },
  async headers() {
    const nonIndex = [{key:"X-Robots-Tag",value:INVESTOR_ROBOTS}];
    const inheritancePreview = process.env.VERCEL_ENV === "preview" || process.env.NODE_ENV === "development"
      || (!process.env.VERCEL_ENV && process.env.INHERITANCE_LOCAL_PREVIEW === "1");
    return [
      ...(inheritancePreview ? ["/legal", "/legal/services/inheritance", "/legal/ryokin",
        "/legal/contact", "/souzoku/taiwan", "/souzoku", "/contact"].map(path => ({
        source: "/:locale(ja|en|zh|zh-tw)?" + path,
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      })) : []),
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
      {source: "/admin/investor-access", headers: [...nonIndex, {key:"Cache-Control",value:"private, no-store, max-age=0"}]},
      {source: INVESTOR_ART, headers: nonIndex},
      {source: "/investor-brand/:asset*", headers: nonIndex},
      {source:"/_next/image", has:[{type:"query",key:"url",value:INVESTOR_ART.replace(".","\\.")}], headers:nonIndex},
    ];
  },
  // GSC「見つかりませんでした(404)」対策の 301（Googleが保持する旧URL→現行URL）。
  // 正規のロケール構造は「/{locale}/legal/...」（locale先頭）。旧構造「/legal/{locale}/...」を恒久移転する。
  // ※locale セグメントは (en|zh-tw|zh) に限定＝ ja 素パス（/legal/about 等の現行ページ）には一致しない。
  //   zh-tw は zh より前に置く（最長一致でセグメント全体を取るため）。
  async redirects() {
    return [
      // statusCode: 301 を明示（permanent:true は 308 になるため。GSCレポート整合と互換性優先で 301 を使う）
      {
        source: "/legal/:locale(en|zh-tw|zh)/:path*",
        destination: "/:locale/legal/:path*",
        statusCode: 301,
      },
      {
        source: "/legal/:locale(en|zh-tw|zh)",
        destination: "/:locale/legal",
        statusCode: 301,
      },
      // 旧WordプレスのEN版トップ相当 → 現行EN版トップへ（リンク評価を温存）
      {
        source: "/en/home-en",
        destination: "/en",
        statusCode: 301,
      },
      // 社宅ページの統一（指示書10C・2026-07-29）。社宅は投資用でも事業用でもなく福利厚生のため
      // /toushi 配下から外し、主力の /shataku へ恒久統合する。4ロケールとも実在するため全て張る。
      {
        source: "/toushi/shataku",
        destination: "/shataku",
        statusCode: 301,
      },
      {
        source: "/:locale(en|zh-tw|zh)/toushi/shataku",
        destination: "/:locale/shataku",
        statusCode: 301,
      },
      // GSC 404対策（2026-08-15）: 台湾シリーズのコラム9本は zh-tw 版のみ実在する
      // （src/lib/data/taiwan-columns-seed.ts）。Googleが保持する ja素パス・en・zh の
      // ロケール違いURLを、実在する zh-tw の同一記事へ恒久移転してリンク評価を温存する。
      // ※スラッグは完全一致の列挙。ja に実在する /column/taiwan-inkan-shomei-isan-bunkatsu
      //   等には一致しない。将来 ja/en/zh 版を公開する場合は該当スラッグをここから外すこと。
      {
        source:
          "/column/:slug(taiwan|taiwan-souzoku-japan-fudosan|taiwan-souzoku-baikyaku|taiwan-souzoku-kanri-katsuyo|taiwan-jin-souzoku-tetsuzuki|taiwan-souzoku-guide|taiwan-tokyo-fudosan-toshi|bunkyo-shueki-bukken|taiwan-tetsuzuki-onestop)",
        destination: "/zh-tw/column/:slug",
        statusCode: 301,
      },
      {
        source:
          "/:locale(en|zh)/column/:slug(taiwan|taiwan-souzoku-japan-fudosan|taiwan-souzoku-baikyaku|taiwan-souzoku-kanri-katsuyo|taiwan-jin-souzoku-tetsuzuki|taiwan-souzoku-guide|taiwan-tokyo-fudosan-toshi|bunkyo-shueki-bukken|taiwan-tetsuzuki-onestop)",
        destination: "/zh-tw/column/:slug",
        statusCode: 301,
      },
      // ゴミURL「/&」（GSCが2026/05に検出）。samurai-app と同じ作法でトップへ逃がす。
      {
        source: "/&",
        destination: "/",
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
