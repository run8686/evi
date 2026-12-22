export const REFERRAL_SOURCES = [
  { value: "instagram", label: "Instagram" },
  { value: "tiktok", label: "TikTok" },
  { value: "social_other", label: "Andere soziale Medien" },
  { value: "search", label: "Suchmaschine" },
  { value: "friends_family", label: "Freunde oder Familie" },
  { value: "university", label: "Hochschule" },
  { value: "event", label: "Veranstaltung" },
  { value: "other", label: "Anderswo" },
  { value: "prefer_not_to_say", label: "Keine Angabe" },
] as const;

export function isReferralSource(value: unknown): value is string {
  return typeof value === "string" && REFERRAL_SOURCES.some((item) => item.value === value);
}
