"use server";

import { submitWaitlist } from "./submit.server";
import type { WaitlistState } from "./state";

/**
 * React Server Action used by the existing Next.js form.
 *
 * The new static landing page uses the JSON route at `/api/waitlist`; both
 * entry points call the same server-only submission service.
 */
export async function joinWaitlist(
  _previousState: WaitlistState,
  formData: FormData,
): Promise<WaitlistState> {
  return submitWaitlist({
    email: formData.get("email"),
    firstName: formData.get("first_name"),
    referralSource: formData.get("referral_source"),
    marketingConsent: formData.get("marketing_consent") === "on",
    website: formData.get("website"),
    utmSource: formData.get("utm_source"),
    utmMedium: formData.get("utm_medium"),
    utmCampaign: formData.get("utm_campaign"),
    utmContent: formData.get("utm_content"),
    utmTerm: formData.get("utm_term"),
    referrer: formData.get("referrer"),
  });
}
