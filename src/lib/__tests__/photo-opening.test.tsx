import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ColumnArticleHero } from "@/components/column/ColumnArticleHero";
import { HomeEditorialHero } from "@/components/shared/HomeEditorialHero";
import { languages } from "@/config/languages";
import { photoForColumn } from "@/lib/column-photos";

describe("first photograph without JavaScript", () => {
  it.each(languages)("serves the two children before dusk in $code", ({ code }) => {
    const html = renderToStaticMarkup(
      <HomeEditorialHero locale={code} heroAlt="黒と赤のランドセルを背負った二人の帰り道" />,
    );
    expect(html).toContain("school-route-pair.webp");
    expect(html).toContain('data-auto-reveal=""');
    expect(html).toContain('data-memory-src="/images/yotsuba/school-route-empty.webp"');
    expect(html.match(/<img\b[^>]*school-route-empty/g)).toBeNull();
    expect(html).toMatch(/<button[^>]*hidden[^>]*data-memory-toggle/);
  });

  it.each([
    "交割當天，實際上發生了什麼事？——誰在確認什麼",
    "交割当天，实际上发生了什么事？——谁在确认什么",
    "What actually happens on the day of completion? — Who is checking what",
  ])("keeps the translated headline and switches only the photo for %s", (title) => {
    const photo = photoForColumn("realestate", "kessai-toujitsu-nani-ga-okiru");
    const html = renderToStaticMarkup(
      <ColumnArticleHero
        title={title}
        date="2026-12-01"
        category="Column"
        illustration={{ src: "", alt: "", source: "", theme: "", photo }}
      />,
    );
    expect(html.match(/<h1\b/g)).toHaveLength(1);
    expect(html).toContain(">" + title + "</h1>");
    expect(html).toContain("18.webp");
    expect(html).not.toContain("data-auto-reveal");
    expect(html).toContain('data-memory-src="/images/yotsuba/B.webp"');
  });
});
