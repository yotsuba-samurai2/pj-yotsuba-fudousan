import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ConsultationGuide } from "@/components/shared/ConsultationGuide";
import { clearGuideService, guideAttribution, guideHref, guideRoutes, takeGuideService, enterGuidePage } from "@/lib/shared/consultation-guide";
import { contactIntentPreset } from "@/lib/shared/contact-intent-preset";
import { contactIntentParam } from "@/lib/gtag";
import { addLocalePrefix } from "@/lib/locale";
import { INDEPENDENT_NOTES, INDEPENDENT_NOTES_TRIPLE } from "@/lib/cross-links";

const origins = ["realestate", "legal", "labor", "profile"] as const;
const locales = ["ja", "zh-tw", "zh", "en"] as const;

for (const launched of [false, true]) {
  describe.each(locales)("guide in %s, published offices " + (launched ? 3 : 2), locale => {
    it.each(origins)("links to a matching category and office from %s", source => {
      const html = renderToStaticMarkup(<ConsultationGuide locale={locale} source={source} launched={launched} />);
      const note = (launched ? INDEPENDENT_NOTES_TRIPLE : INDEPENDENT_NOTES)[locale];
      expect(html.split(note)).toHaveLength(2);
      expect(html.match(/<summary/g)).toHaveLength(4);
      if (!launched) expect(html).not.toMatch(/\/labor|社会保険労務士|Sharoushi|社會保險勞務士|社会保险劳务士/);
      const urls = [...html.matchAll(/href="([^"]+)"/g)].map(m => new URL(m[1].replaceAll("&amp;", "&"), "https://luck428.com"));
      const contacts = urls.filter(u => u.searchParams.has("intent"));
      expect(contacts).toHaveLength(launched ? 11 : 8);
      const routes = guideRoutes.filter(row => launched || row.business !== "labor");
      expect(routes).toHaveLength(contacts.length);
      for (const route of routes) {
        const { business, topic, intent, service } = route;
        const path = business === "realestate" ? "/contact" : "/" + business + "/contact";
        const dest = contacts.find(u => u.pathname === addLocalePrefix(path, locale)
          && u.searchParams.get("guide") === source + "." + topic);
        expect(dest?.hash).toBe("#contact-form");
        expect(dest?.searchParams.get("intent")).toBe(intent);
        expect(contactIntentParam(intent)).toBe(intent);
        expect(contactIntentPreset(intent, business, locale)).toBeTruthy();
        expect(guideAttribution(dest!.searchParams, business)).toEqual({ guide_source: source, guide_topic: topic });
        expect(urls.some(u => u.pathname === addLocalePrefix(service, locale) && u.searchParams.get("via") === source + "." + topic)).toBe(true);
      }
    });
  });
}

it("rejects free text, duplicate parameters, wrong destinations and impossible combinations", () => {
  for (const query of [
    "intent=visa&guide=email@example.com.hiring",
    "intent=visa&guide=legal.hiring&guide=profile.hiring",
    "intent=visa&guide=profile.hiring&intent=labor",
    "intent=visa&guide=labor.inheritance",
    "intent=visa&guide=profile.hiring.extra",
    "intent=visa&guide=profile.__proto__",
    "intent=visa", "guide=profile.hiring",
  ]) expect(guideAttribution(new URLSearchParams(query), "legal")).toBeNull();
  const valid = new URLSearchParams("intent=visa&guide=profile.hiring");
  expect(guideAttribution(valid, "legal")).toEqual({ guide_source: "profile", guide_topic: "hiring" });
  expect(guideAttribution(valid, "labor")).toBeNull();
});

it("only attaches guide attribution to the existing receipt-confirmed success event", () => {
  const form = readFileSync("src/components/ui/ContactForm.tsx", "utf8");
  expect(form.match(/gaEvent\("contact_submit",/g)).toHaveLength(1);
  expect(form.indexOf('gaEvent("contact_submit",')).toBeGreaterThan(form.indexOf("if (!isContactReceipt(data))"));
  expect(form.slice(form.indexOf('gaEvent("contact_submit",'), form.indexOf("router.push("))).toContain("...guide");
  expect(form).toMatch(/if \(sp\.has\("guide"\) \|\| service\) \{[^}]*return;\s*\}[^]*takeContactPrefill\(intent\)/);
  expect(form).toContain('gaEvent("contact_form_start"');
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.useRealTimers();
});

it("uses the common domain for production deployments only", () => {
  vi.stubEnv("NODE_ENV", "production");
  vi.stubEnv("NEXT_PUBLIC_GUIDE_CANONICAL", undefined);
  expect(guideHref("/zh/contact")).toBe("/zh/contact");
  vi.stubEnv("NEXT_PUBLIC_GUIDE_CANONICAL", "0");
  expect(guideHref("/zh/contact")).toBe("/zh/contact");
  vi.stubEnv("NEXT_PUBLIC_GUIDE_CANONICAL", "1");
  expect(guideHref("/zh/contact")).toBe("https://luck428.com/zh/contact");
});

it("only credits a matching detail, receiving office and intent within 15 minutes", () => {
  let saved = "";
  vi.useFakeTimers();
  vi.stubGlobal("window", { sessionStorage: {
    getItem: () => saved, setItem: (_key: string, v: string) => { saved = v; }, removeItem: () => { saved = ""; },
  } });
  const empty = new URLSearchParams();
  const visit = () => enterGuidePage("/zh-tw/legal/services/visa", "legal", new URLSearchParams("via=labor.hiring"));
  const read = (query = "") => takeGuideService("/zh-tw/legal/contact", "legal", new URLSearchParams(query));
  visit();
  expect(Object.keys(JSON.parse(saved))).toEqual(["code", "expires"]);
  enterGuidePage("/zh-tw/legal/contact", "legal", empty);
  expect(read()).toEqual({
    visit: { guide_source: "labor", guide_topic: "hiring", guide_step: "service" }, intent: "visa",
  });
  expect(read()).toBeNull(); // a later unrelated form must keep its own preset and draft
  visit();
  expect(read("intent=kyoninka")).toBeNull();
  visit();
  expect(takeGuideService("/legal/contact", "realestate", empty)).toBeNull();
  for (const other of ["/contact", "/legal/services/company", "/en/labor/contact", "/legal"]) {
    visit();
    enterGuidePage(other, "legal", empty);
    expect(read()).toBeNull();
  }
  for (const via of ["via=legal.hiring&via=labor.hiring", "via=labor.welfare", "via=text.hiring"]) {
    enterGuidePage("/legal/services/visa", "legal", new URLSearchParams(via));
    expect(read()).toBeNull();
  }
  const housing = () => enterGuidePage("/shataku", "realestate", new URLSearchParams("via=legal.hiring"));
  housing();
  expect(takeGuideService("/contact", "realestate", new URLSearchParams("intent=bukken"))?.intent).toBe("bukken-general");
  housing();
  expect(takeGuideService("/contact", "realestate", new URLSearchParams("intent=bukken-gh"))).toBeNull();
  housing();
  expect(takeGuideService("/contact", "legal", empty)).toBeNull();
  visit();
  clearGuideService();
  expect(read()).toBeNull();
  visit();
  vi.advanceTimersByTime(15 * 60 * 1000);
  expect(read()).toBeNull();
  saved = "not JSON";
  expect(read()).toBeNull();
});

it("separates clicks to navigate from opening an actual topic", () => {
  const panel = readFileSync("src/components/shared/GuideLink.tsx", "utf8");
  expect(panel).toContain('if (e.currentTarget.open) gaEvent("consultation_guide_open", event)');
  for (const path of ["src/components/ui/GroupSwitcher.tsx", "src/components/layout/TenantLayout.tsx"]) {
    const menu = readFileSync(path, "utf8");
    expect(menu).toContain("consultation_guide_nav");
    expect(menu).not.toContain("consultation_guide_open");
  }
});

it("docks the floating trigger only while the guide is on screen and disconnects on unmount", async () => {
  const { observeGuide } = await import("@/components/shared/GuideLink");
  const observe = vi.fn();
  const disconnect = vi.fn();
  let notify!: (changes: { isIntersecting: boolean }[]) => void;
  vi.stubGlobal("IntersectionObserver", class {
    constructor(callback: typeof notify) { notify = callback; }
    observe = observe;
    disconnect = disconnect;
  });
  const element = { toggleAttribute: vi.fn(), removeAttribute: vi.fn() };
  const cleanup = observeGuide(element as unknown as HTMLElement);
  expect(observe).toHaveBeenCalledWith(element);
  notify([{ isIntersecting: true }]);
  expect(element.toggleAttribute).toHaveBeenLastCalledWith("data-guide-in-view", true);
  notify([{ isIntersecting: true }, { isIntersecting: false }]);
  expect(element.toggleAttribute).toHaveBeenLastCalledWith("data-guide-in-view", false);
  cleanup?.();
  expect(disconnect).toHaveBeenCalledOnce();
  expect(element.removeAttribute).toHaveBeenCalledWith("data-guide-in-view");
  vi.stubGlobal("IntersectionObserver", undefined);
  expect(observeGuide(element as unknown as HTMLElement)).toBeUndefined();
});
