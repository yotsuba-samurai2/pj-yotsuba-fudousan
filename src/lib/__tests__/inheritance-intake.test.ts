import { expect, it } from "vitest";
import { contactSchema } from "@/lib/inquiries/contact-schema";
import { consultationLocaleSuffix } from "@/lib/locale";
import { inheritanceEntry } from "@/lib/legal/inheritance-intake";

it("accepts explicit inheritance entries and never interprets arbitrary query data as a destination", () => {
  expect(inheritanceEntry({ intent: "souzoku-legal" })).toBe("inquiry");
  expect(inheritanceEntry({ intent: "souzoku-legal", guide: "legal.inheritance", request: "estimate" })).toBe("estimate");
  expect(inheritanceEntry({ intent: "souzoku-legal", guide: "legal.opening" })).toBe("conflict");
  expect(inheritanceEntry({ intent: ["rental", "sale"] }, "realestate")).toBe("general");
  expect(inheritanceEntry({ intent: ["visa", "souzoku-legal"] })).toBe("conflict");
  expect(inheritanceEntry({ intent: "souzoku" }, "realestate")).toBe("inquiry");
  expect(inheritanceEntry({ intent: "souzoku" })).toBe("conflict");
  expect(inheritanceEntry({ intent: "souzoku-legal" }, "realestate")).toBe("conflict");
  expect(inheritanceEntry({ intent: "souzoku", guide: "legal.hiring" }, "realestate")).toBe("conflict");
  expect(inheritanceEntry({ intent: "souzoku", listing: "abc" }, "realestate")).toBe("conflict");
  expect(inheritanceEntry({ intent: "souzoku-legal", request: "other" })).toBe("conflict");
  for (const intent of [undefined, "visa", "unknown"]) {
    expect(inheritanceEntry({ intent, request: "estimate" })).toBe("general");
  }
});
it("retains only public inheritance anchors and preset codes across languages", () => {
  expect(consultationLocaleSuffix("/legal/contact", "?intent=souzoku-legal&request=estimate&name=secret", "")).toBe("?intent=souzoku-legal&request=estimate");
  expect(consultationLocaleSuffix("/contact", "?intent=souzoku&name=secret", "")).toBe("?intent=souzoku");
  expect(consultationLocaleSuffix("/contact", "?intent=souzoku&guide=legal.hiring", "#contact-form")).toBe("");
  expect(consultationLocaleSuffix("/legal/contact", "?intent=souzoku-legal&request=unknown", "")).toBe("");
  expect(consultationLocaleSuffix("/contact", "?intent=souzoku&intent=sale", "")).toBe("");
  expect(consultationLocaleSuffix("/legal/services/inheritance", "", "#fee-examples")).toBe("#fee-examples");
  expect(consultationLocaleSuffix("/legal/ryokin", "?q=secret", "#international")).toBe("#international");
  expect(consultationLocaleSuffix("/legal/services/inheritance", "", "#us-heirs")).toBe("#us-heirs");
  expect(consultationLocaleSuffix("/legal/ryokin", "", "#private")).toBe("");
});
it("validates inheritance options only for this office and category", () => {
  const input = { name: "Test", email: "test@example.invalid", message: "Sample", business: "legal", category: "souzoku-legal" };
  const inheritance = { replyLocale: "zh-tw", request: "estimate", consent: true };
  expect(contactSchema.parse({ ...input, inheritance })).toMatchObject({ inheritance });
  expect(contactSchema.safeParse(input).success).toBe(false);
  for (const change of [{ business: "labor" }, { business: "realestate" }, { category: "visa" },
    { inheritance: { ...inheritance, request: "other" } }, { inheritance: { ...inheritance, replyLocale: "unknown" } },
    { inheritance: { ...inheritance, to: "test@example.invalid" } }, { email: "" }]) {
    expect(contactSchema.safeParse({ ...input, inheritance, ...change }).success).toBe(false);
  }
});

it("keeps a draft in memory for only the intended language transition", async () => {
  const { registerInheritanceDraft, switchInheritanceLanguage, takeInheritanceDraft } = await import("@/lib/legal/inheritance-draft");
  const draft = { name: "Test", email: "test@example.invalid", phone: "", source: "", message: "Test", request: "estimate" } as const;
  const stop = registerInheritanceDraft(() => draft);
  const destination = "/en/legal/contact?intent=souzoku-legal";
  switchInheritanceLanguage(destination);
  expect(takeInheritanceDraft("/contact")).toBeUndefined();
  expect(takeInheritanceDraft(destination)).toBeUndefined();
  switchInheritanceLanguage(destination);
  stop();
  expect(takeInheritanceDraft(destination)).toEqual(draft);
  expect(takeInheritanceDraft(destination)).toBeUndefined();
  switchInheritanceLanguage(destination);
  expect(takeInheritanceDraft(destination)).toBeUndefined();
});

it("preserves only intended legal destinations, never free-form text", () => {
  expect(consultationLocaleSuffix("/legal/contact", "?intent=visa&name=omit", "")).toBe("?intent=visa");
  expect(consultationLocaleSuffix("/legal/contact", "?intent=kyoninka&guide=realestate.opening", "#contact-form")).toBe("?intent=kyoninka#contact-form");
  expect(consultationLocaleSuffix("/legal/services", "", "#other-services")).toBe("#other-services");
  expect(consultationLocaleSuffix("/legal/services/inheritance", "", "#tax-administrator")).toBe("#tax-administrator");
  expect(consultationLocaleSuffix("/legal/services", "?intent=visa", "#untrusted")).toBe("");
});
