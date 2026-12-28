export const OWNER_COMPARISON_PATH = "/kaigai-owner/uru-kasu";
export const RENT_REVIEW_SLUG = "kaigai-owner-nyukyochu-yachin-minaoshi";

export const ownerSituations = [
  { id: "occupied", intent: "management" },
  { id: "vacant", intent: "sale" },
  { id: "inherited", intent: "souzoku" },
] as const;
