import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import { photoForColumn } from "@/lib/column-photos";

describe("photoForColumn", () => {
  const examples = [
    ["realestate", "gakudou-houkago-jido-club-bukken-youken", "wide"],
    ["legal", "tsukemono-seizogyo-kyoka-2024-haccp", "portrait"],
    ["labor", "shogu-kaizen-sharoushi-gyoseishoshi-dochira", "side"],
  ] as const;

  it.each(examples)("selects an existing %s image for %s", (site, slug, layout) => {
    const photo = photoForColumn(site, slug);
    expect(photo?.layout).toBe(layout);
    expect(existsSync(join(process.cwd(), "public/images/yotsuba", photo!.id + ".webp"))).toBe(true);
    expect(photo!.id).not.toBe(photo!.reveal);
    expect(existsSync(join(process.cwd(), "public/images/yotsuba", photo!.reveal + ".webp"))).toBe(true);
    for (const [otherSite] of examples) {
      if (otherSite !== site) expect(photoForColumn(otherSite, slug)).toBeUndefined();
    }
  });

  it.each(["not-in-the-series", "constructor", "__proto__"])(
    "leaves the usual illustration intact for %s",
    (slug) => expect(photoForColumn("legal", slug)).toBeUndefined(),
  );
});
