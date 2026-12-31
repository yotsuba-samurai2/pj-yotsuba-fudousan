import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { escapeHtml, NOTIFY_TO } from "@/lib/contact-mail";
import { businessLabels } from "@/lib/inquiries/contact-schema";
import { addLocalePrefix } from "@/lib/locale";
import { destinationCopy, type InheritanceOffice } from "@/lib/legal/inheritance-intake";

const h = vi.hoisted(() => ({
  send: vi.fn(), create: vi.fn(), find: vi.fn(), mark: vi.fn(), purge: vi.fn(), get: vi.fn(),
}));
vi.mock("resend", () => ({ Resend: class { emails = { send: h.send }; } }));
vi.mock("@/lib/inquiries/store", () => ({
  createInquiry: h.create, markNotification: h.mark, purgeExpiredInquiries: h.purge, getInquiry: h.get,
}));
vi.mock("@/lib/inquiries/contact-store", () => ({ findContactReceipt: h.find }));
vi.mock("@/lib/rate-limit", () => ({ rateLimit: () => ({ success: true }) }));
vi.mock("@/lib/api-auth", () => ({ verifyInquiryOwner: vi.fn(), AuthError: class extends Error {} }));
import { POST } from "@/app/api/contact/route";
import { GET as detail, POST as resend } from "@/app/api/admin/inquiries/route";

const inbox = { legal: "legal@example.invalid", realestate: "house@example.invalid" };
const ref = "Y261231-ABCD";
const receipts = new Map<string, { digest: string; receiptNo: string }>();
const send = (body: object) => POST(new NextRequest("http://localhost/api/contact", {
  method: "POST", body: JSON.stringify(body),
}));
const adminRequest = () => new NextRequest("http://localhost/api/admin/inquiries?id=test", {
  method: "POST", body: JSON.stringify({ action: "resend-notification", id: "test" }),
});

function example(business: InheritanceOffice) {
  return {
    business, category: business === "legal" ? "souzoku-legal" : "souzoku",
    name: "測試陳", email: "test@example.invalid", phone: "+886-000000000", locale: "zh-tw",
    message: business === "legal" ? "想詢問日本戶籍需要哪些文件" : "這次只需要管理，不考慮出售",
    inheritance: { replyLocale: "en", request: "", consent: true },
    idempotencyKey: crypto.randomUUID(),
    sourcePath: business === "legal" ? "/zh-tw/legal/contact" : "/zh-tw/contact",
  };
}

beforeEach(() => {
  vi.resetAllMocks();
  vi.stubEnv("RESEND_API_KEY", "mock-mail-only");
  vi.spyOn(console, "error").mockImplementation(() => {});
  vi.stubEnv("INHERITANCE_LEGAL_NOTIFY_TO", inbox.legal);
  vi.stubEnv("INHERITANCE_REALESTATE_NOTIFY_TO", inbox.realestate);
  h.send.mockResolvedValue({ data: { id: "test-only" }, error: null });
  receipts.clear();
  h.find.mockImplementation(async key => receipts.get(key) ?? null);
  h.create.mockImplementation(async data => {
    const duplicate = receipts.has(data.idempotencyKey);
    if (!duplicate) receipts.set(data.idempotencyKey, { digest: data.payload._contactDigest, receiptNo: ref });
    return { inquiry: { id: "test", receiptNo: ref }, duplicate };
  });
});
afterEach(() => { vi.restoreAllMocks(); vi.unstubAllEnvs(); });

it.each([
  ["estimate", "legal"], ["", "legal"], ["", "realestate"],
] as const)("request=%s → %s: one save, one operator, one TW receipt across concurrent submit and retry", async (request, business) => {
  const input = example(business);
  const copy = destinationCopy("zh-tw", business);
  const body = {
    ...input, inheritance: { ...input.inheritance, request }, sourcePath: input.sourcePath + "?private=discard#omit",
    to: "ignored@example.invalid", consentShare: "granted",
  };
  const attempts = await Promise.all([send(body), send(body)]);
  vi.stubEnv("INHERITANCE_LEGAL_NOTIFY_TO", "");
  vi.stubEnv("INHERITANCE_REALESTATE_NOTIFY_TO", "");
  for (const response of [...attempts, await send(body)]) {
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ ok: true, receiptNo: ref });
  }
  expect(receipts.size).toBe(1);
  const saved = h.create.mock.calls[0][0];
  expect(saved).toMatchObject({
    business, category: "contact-" + business, sourcePath: input.sourcePath, consentShare: "none",
    payload: { category: input.category, inheritance: body.inheritance },
  });
  expect(saved.payload).not.toHaveProperty("to");
  expect(h.send).toHaveBeenCalledTimes(2);
  const [notice, receipt] = h.send.mock.calls.map(([mail]) => mail);
  expect(notice.to).toBe(inbox[business]);
  expect(notice.subject).toContain(destinationCopy("ja", business).title);
  expect(notice.replyTo).toBe(input.email);
  expect(notice.subject).not.toContain(input.name);
  for (const text of [input.name, input.phone, input.message, "English", "繁體中文", "選択した事業者による今回の相談対応"]) {
    expect(notice.html).toContain(text);
  }
  expect(receipt.to).toBe(input.email);
  for (const mail of [notice, receipt]) {
    expect(mail.html).toContain(copy.operator);
    expect(mail.html).toContain(copy.title);
    expect(mail.html).toContain(ref);
    expect(mail).not.toHaveProperty("cc");
    expect(mail).not.toHaveProperty("bcc");
  }
  expect(receipt.html).toContain(copy.pending);
  expect(receipt.html).toContain('lang="zh-Hant"');
  for (const privateText of [input.name, input.phone, input.message, inbox.legal, inbox.realestate]) {
    expect(receipt.html).not.toContain(privateText);
  }
});

it.each(["ja", "en", "zh"] as const)("acknowledges management-only requests in %s", async locale => {
  const data = { ...example("realestate"), locale, sourcePath: addLocalePrefix("/contact", locale) };
  expect((await send(data)).status).toBe(200);
  const copy = destinationCopy(locale, "realestate");
  expect(h.send.mock.calls[0][0].to).toBe(inbox.realestate);
  expect(h.send.mock.calls[1][0].html).toContain(copy.title);
  expect(h.send.mock.calls[1][0].html).toContain(copy.pending);
});

it.each(["legal", "realestate"] as const)("rejects a conflicting route or missing consent for %s", async business => {
  const data = example(business);
  const other = example(business === "legal" ? "realestate" : "legal");
  for (const change of [
    { business: undefined }, { business: other.business }, { business: "labor" }, { category: other.category },
    { category: "unknown" }, { sourcePath: other.sourcePath }, { sourcePath: "//unknown" },
    { idempotencyKey: undefined }, { inheritance: undefined },
    { inheritance: { ...data.inheritance, consent: false } }, { inheritance: { ...data.inheritance, consent: undefined } },
    { inheritance: { ...data.inheritance, to: inbox[other.business] } },
    ...(business === "realestate" ? [{ inheritance: { ...data.inheritance, request: "estimate" } }] : []),
  ]) {
    expect((await send({ ...data, ...change })).status).toBe(400);
  }
  expect(h.create).not.toHaveBeenCalled();
  expect(h.send).not.toHaveBeenCalled();
});

function configure(legal?: string, realestate?: string) {
  vi.stubEnv("INHERITANCE_LEGAL_NOTIFY_TO", legal);
  vi.stubEnv("INHERITANCE_REALESTATE_NOTIFY_TO", realestate);
}

function savedRow(input: ReturnType<typeof example>) {
  return {
    id: "test", receiptNo: ref, business: input.business, category: "contact-" + input.business,
    locale: input.locale, idempotencyKey: "contact/v1/" + input.idempotencyKey,
    payload: input, notifyStatus: "failed",
  };
}

const offices = ["legal", "realestate"] as const;
const sharedText = { ja: "共有メール", "zh-tw": "共用信箱", zh: "共用邮箱", en: "shared inbox" };

for (const business of offices) {
  it.each(["ja", "zh-tw", "zh", "en"] as const)(business + " shared intake and owner retry in %s", async locale => {
    configure();
    expect(NOTIFY_TO).toBe("uramatsujoji@luck428.com");
    const copy = destinationCopy(locale, business);
    const tag = business === "legal" ? "書類" : "物件";
    const body = {
      ...example(business), locale,
      sourcePath: addLocalePrefix(business === "legal" ? "/legal/contact" : "/contact", locale),
      to: inbox.legal, cc: inbox.realestate, consentShare: "granted",
    };
    h.send.mockResolvedValueOnce({ data: null, error: { message: "mock failure" } });
    const attempts = await Promise.all([send(body), send(body)]);
    for (const response of [...attempts, await send(body)]) {
      expect(response.status).toBe(200);
      expect(await response.json()).toEqual({ ok: true, receiptNo: ref });
    }
    expect(receipts.size).toBe(1);
    const stored = h.create.mock.calls[0][0];
    expect(stored).toMatchObject({
      business, category: "contact-" + business, consentShare: "none", locale,
      payload: { category: body.category, inheritance: body.inheritance },
    });
    for (const key of ["to", "cc", "consentShare", "recipient"]) expect(stored.payload).not.toHaveProperty(key);
    expect(h.mark).toHaveBeenCalledWith("test", { notifyStatus: "failed", autoReplyStatus: "sent" });
    expect(h.send).toHaveBeenCalledTimes(2);
    const [notice, ack] = h.send.mock.calls.map(([mail]) => mail);
    expect(notice.to).toBe(NOTIFY_TO);
    expect(notice.subject).toContain(tag);
    expect(notice.html).toContain("共有メール");
    expect(notice.html).toContain(body.message);
    expect(ack.to).toBe(body.email);
    expect(ack.subject).toContain(copy.title);
    expect(ack.html).toContain(sharedText[locale]);
    for (const secret of [body.message, body.name, body.phone, NOTIFY_TO]) expect(ack.html).not.toContain(secret);
    for (const mail of [notice, ack]) {
      expect(mail.subject).toContain(copy.operator);
      expect(mail.subject).toContain(ref);
      expect(mail.html).toContain(copy.title);
      expect(mail).not.toHaveProperty("cc");
      expect(mail).not.toHaveProperty("bcc");
    }
    const row = { ...stored, id: "test", receiptNo: ref, notifyStatus: "failed" };
    h.get.mockResolvedValue(row);
    expect((await resend(adminRequest())).status).toBe(200);
    expect(h.send.mock.calls[2][0]).toEqual(notice);
    expect(h.send.mock.calls[2][1].idempotencyKey).not.toBe(h.send.mock.calls[0][1].idempotencyKey);
    expect(h.mark).toHaveBeenLastCalledWith("test", { notifyStatus: "sent" });
    h.get.mockResolvedValue({ ...row, notifyStatus: "sent" });
    expect((await resend(adminRequest())).status).toBe(200);
    expect(h.send).toHaveBeenCalledTimes(3);
    expect(receipts.size).toBe(1);
  });

  it(business + " combines simultaneous owner retries and rechecks consent", async () => {
    configure();
    const input = example(business);
    const row = savedRow(input);
    h.get.mockResolvedValueOnce({ ...row, payload: { ...input, inheritance: { ...input.inheritance, consent: undefined } } });
    expect((await resend(adminRequest())).status).toBe(400);
    expect(h.send).not.toHaveBeenCalled();
    h.get.mockResolvedValue(row);
    h.send.mockImplementationOnce(async () => {
      await new Promise(resolve => setImmediate(resolve));
      return { data: { id: "one-delivery" }, error: null };
    });
    const responses = await Promise.all([resend(adminRequest()), resend(adminRequest())]);
    expect(responses.map(response => response.status)).toEqual([200, 200]);
    expect(h.send).toHaveBeenCalledTimes(1);
    expect(h.send.mock.calls[0][0].to).toBe(NOTIFY_TO);
    expect(h.send.mock.calls[0][1].idempotencyKey).toBe("inquiry-notify/" + row.idempotencyKey + "/1");
    expect(h.create).not.toHaveBeenCalled();
  });

  it(business + " sends no second copy to the shared inbox if entered as the reply address", async () => {
    configure();
    expect((await send({ ...example(business), email: NOTIFY_TO.toUpperCase() })).status).toBe(200);
    expect(h.send).toHaveBeenCalledTimes(1);
    expect(h.send.mock.calls[0][0].to).toBe(NOTIFY_TO);
    expect(h.mark).toHaveBeenCalledWith("test", { notifyStatus: "sent", autoReplyStatus: "skipped" });
  });
}

it.each([
  [undefined, inbox.realestate], [inbox.legal, undefined], ["", ""], ["", undefined], [undefined, ""],
  ["", inbox.realestate], [inbox.legal, "  "], ["broken", inbox.realestate], [inbox.legal, "broken"],
  [inbox.legal + ",other@example.invalid", inbox.realestate], [inbox.legal, "a@example.invalid;b@example.invalid"],
  [inbox.legal, inbox.legal], [inbox.legal, "  LEGAL@example.invalid  "],
  [NOTIFY_TO, inbox.realestate], [inbox.legal, NOTIFY_TO.toUpperCase()],
] as const)("invalid configuration %# disables BOTH submissions and owner resends", async (legal, realestate) => {
  configure(legal, realestate);
  await expectUnavailable();
});

it.each([undefined, "", "   "])("missing delivery key %# stops both routing modes before saving", async key => {
  vi.stubEnv("RESEND_API_KEY", key);
  await expectUnavailable();
  configure();
  await expectUnavailable();
});

async function expectUnavailable() {
  for (const business of offices) {
    const input = example(business);
    expect((await send(input)).status).toBe(503);
    h.get.mockResolvedValue(savedRow(input));
    expect((await resend(adminRequest())).status).toBe(503);
  }
  expect(receipts.size).toBe(0);
  for (const action of [h.create, h.mark, h.purge, h.send]) expect(action).not.toHaveBeenCalled();
}

for (const [business, category, path] of [
  ["legal", "visa", "/legal/contact"], ["realestate", "other", "/contact"], ["labor", "labor", "/labor/contact"],
  ["realestate", "rental", "/contact"], ["realestate", "sale", "/contact"],
] as const) {
  it.each(["ja", "zh-tw", "en", "zh"] as const)(category + " retains ordinary contact delivery in %s", async locale => {
    const sourcePath = addLocalePrefix(path, locale);
    const listing = category === "rental" || category === "sale";
    const body = {
      name: "Sample", email: "guest@example.invalid", phone: category === "rental" ? "0000000000" : "",
      business, category, locale, sourcePath: sourcePath + "?private=discard#fragment",
      message: listing ? "Sample " + category + "\n" + addLocalePrefix("/bukken/sample-" + category, locale) : "General",
      to: "ignored@example.invalid", consentShare: "granted",
    };
    for (const pair of [[], [inbox.legal, inbox.legal], [inbox.legal, inbox.realestate]] as const) {
      configure(pair[0], pair[1]);
      h.send.mockClear();
      h.create.mockClear();
      const input = { ...body, idempotencyKey: crypto.randomUUID() };
      if (category === "rental") expect((await send({ ...input, phone: "" })).status).toBe(400);
      expect((await send(input)).status).toBe(200);
      expect((await send(input)).status).toBe(200);
      expect(h.create).toHaveBeenCalledTimes(1);
      expect(h.create.mock.calls[0][0]).toMatchObject({
        sourcePath, business, locale, category: "contact-" + business, consentShare: "none",
        payload: { category, message: input.message, phone: input.phone },
      });
      expect(h.create.mock.calls[0][0].payload).not.toHaveProperty("inheritance");
      expect(h.send).toHaveBeenCalledTimes(2);
      const [notice, ack] = h.send.mock.calls.map(([mail]) => mail);
      expect(notice.to).toBe(NOTIFY_TO);
      expect(notice.from).toContain(businessLabels[business]);
      expect(notice.html).toContain(escapeHtml(input.message));
      expect(ack.to).toBe(input.email);
      expect(ack.html).not.toContain(escapeHtml(input.message));
    }
  });
}

it("accepts a corrected retry after storage failure, and rejects reusing the key for a different office", async () => {
  const data = example("realestate");
  h.create.mockRejectedValueOnce(new Error("mock"));
  expect((await send(data)).status).toBe(503);
  expect(h.send).not.toHaveBeenCalled();
  expect((await send(data)).status).toBe(200);
  expect((await send({ ...example("legal"), idempotencyKey: data.idempotencyKey })).status).toBe(409);
  expect(h.send).toHaveBeenCalledTimes(2);
});

it.each(["legal", "realestate"] as const)("rechecks %s on owner resend, including legacy receipts", async business => {
  const input = example(business);
  const saved = {
    id: "test", receiptNo: ref, business, category: "contact-" + business, locale: input.locale,
    payload: { ...input, inheritance: undefined, _contactDigest: "INTERNAL" }, idempotencyKey: input.idempotencyKey,
  };
  h.get.mockResolvedValue(saved);
  const data = await (await detail(adminRequest())).json();
  expect(data.categoryLabel).toContain(destinationCopy("ja", business).operator);
  expect(JSON.stringify(data)).not.toContain("INTERNAL");
  expect((await resend(adminRequest())).status).toBe(200);
  expect(h.send.mock.calls[0][0].to).toBe(inbox[business]);
  expect(h.send.mock.calls[0][0].html).not.toContain("INTERNAL");
  h.get.mockResolvedValueOnce({ ...saved, business: "labor" });
  expect((await resend(adminRequest())).status).toBe(400);
  vi.stubEnv("INHERITANCE_LEGAL_NOTIFY_TO", "");
  vi.stubEnv("INHERITANCE_REALESTATE_NOTIFY_TO", "");
  expect((await resend(adminRequest())).status).toBe(503);
  expect(h.send).toHaveBeenCalledTimes(1);
});

it.each(["legal", "realestate"] as const)("records a lost %s notification separately from the saved receipt", async business => {
  const body = example(business);
  h.send.mockRejectedValueOnce(new Error("mail unavailable"));
  for (const attempt of [await send(body), await send(body)]) {
    expect(await attempt.json()).toEqual({ ok: true, receiptNo: ref });
  }
  expect(h.mark).toHaveBeenCalledWith("test", { notifyStatus: "failed", autoReplyStatus: "sent" });
  expect(h.create).toHaveBeenCalledTimes(1);
  expect(h.send).toHaveBeenCalledTimes(2);
  expect(h.send.mock.calls[0][0].to).toBe(inbox[business]);
  expect(h.send.mock.calls[1][0].to).toBe(body.email);
});
