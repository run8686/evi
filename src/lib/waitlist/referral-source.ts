/** Self-reported acquisition channel; kept separate from UTM/referrer metadata. */
export const REFERRAL_SOURCES = [
  { value: "instagram", label: "Instagram" },
  { value: "tiktok", label: "TikTok" },
  { value: "social_other", label: "Andere soziale Medien" },
  { value: "search", label: "Google / Suchmaschine" },
  { value: "friends_family", label: "Freunde / Bekannte" },
  { value: "university", label: "Hochschule / Uni" },
  { value: "event", label: "Veranstaltung" },
  { value: "other", label: "Sonstiges" },
  { value: "prefer_not_to_say", label: "Keine Angabe" },
] as const;

export type ReferralSource = (typeof REFERRAL_SOURCES)[number]["value"];

/** Missing values remain compatible with already-open older forms. */
export function parseReferralSource(value: unknown):
  | { ok: true; value: ReferralSource | null }
  | { ok: false } {
  if (value === undefined || value === null || value === "") {
    return { ok: true, value: null };
  }
  if (typeof value !== "string") return { ok: false };
  const source = REFERRAL_SOURCES.find((option) => option.value === value);
  return source ? { ok: true, value: source.value } : { ok: false };
}
