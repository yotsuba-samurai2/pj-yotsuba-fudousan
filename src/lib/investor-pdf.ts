export const INVESTOR_PDF_MAX_BYTES = 30 * 1024 * 1024;
export async function fetchInvestorFile(storageKey: string) {
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!base || !key) throw new Error("Private file storage is not configured");
  const url = new URL(base);
  if (url.protocol !== "https:" && !(process.env.NODE_ENV === "development" &&
       url.protocol === "http:" && ["localhost", "127.0.0.1"].includes(url.hostname))) {
    throw new Error("Invalid storage host");
  }
  url.pathname = "/storage/v1/object/authenticated/investor-private-pdfs/" + storageKey.split("/").map(encodeURIComponent).join("/");
  url.search = "";
  url.hash = "";
  const response = await fetch(url, {
    cache: "no-store", redirect: "error", signal: AbortSignal.timeout(35_000),
    headers: { Authorization: `Bearer ${key}`, apikey: key, "Accept-Encoding": "identity" },
  });
  const allowed: Record<string, string> = { pdf: "application/pdf", jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", webp: "image/webp" };
  const extension = storageKey.split(".").at(-1) || "";
  const type = allowed[extension];
  const size = Number(response.headers.get("content-length"));
  if (!response.ok || !response.body || !Number.isSafeInteger(size) || size < 5 ||
      size > INVESTOR_PDF_MAX_BYTES || !type ||
      response.headers.get("content-type")?.split(";")[0]?.trim() !== type) {
    await response.body?.cancel();
    return null;
  }
  return { response, type, extension };
}
