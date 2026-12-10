import "server-only";

import { SITE } from "@/lib/constants";
import {
  cancelScheduledMail,
  isMailConfigured,
  sendMail,
} from "@/lib/mail/send.server";
import { confirmWaitlistMail } from "@/lib/mail/templates/confirm-waitlist";
import { remindWaitlistMail } from "@/lib/mail/templates/remind-waitlist";
import {
  getWaitlistClient,
  isWaitlistConfigured,
} from "@/lib/supabase/waitlist-client.server";
import { parseReferralSource } from "./referral-source";
import type { WaitlistState } from "./state";
import {
  createToken,
  hashToken,
  isTokenSecretConfigured,
  unsubscribeTokenFor,
} from "./tokens.server";
import {
  normalizeAttributionValue,
  normalizeFirstName,
  validateEmail,
} from "./validation";

const REMINDER_DELAY_MS = 24 * 60 * 60 * 1000;

type ConfirmationRequestRow = {
  result: string;
  previous_reminder_email_id: string | null;
};

export type WaitlistSubmission = {
  email: unknown;
  firstName?: unknown;
  referralSource?: unknown;
  marketingConsent?: unknown;
  website?: unknown;
  utmSource?: unknown;
  utmMedium?: unknown;
  utmCampaign?: unknown;
  utmContent?: unknown;
  utmTerm?: unknown;
  referrer?: unknown;
};

export type WaitlistSubmissionResult = Exclude<
  WaitlistState,
  { status: "idle" }
>;

function readConfirmationRequest(value: unknown): ConfirmationRequestRow | null {
  if (!Array.isArray(value) || value.length === 0) return null;
  const row: unknown = value[0];
  if (!row || typeof row !== "object") return null;

  const candidate = row as Record<string, unknown>;
  if (
    typeof candidate.result !== "string" ||
    (candidate.previous_reminder_email_id !== null &&
      typeof candidate.previous_reminder_email_id !== "string")
  ) {
    return null;
  }

  return {
    result: candidate.result,
    previous_reminder_email_id: candidate.previous_reminder_email_id,
  };
}

const EMAIL_ERRORS: Record<string, string> = {
  missing: "Bitte gib deine E-Mail-Adresse ein.",
  too_long: "Diese E-Mail-Adresse ist zu lang.",
  invalid: "Diese E-Mail-Adresse sieht nicht ganz richtig aus.",
};

const UNAVAILABLE: WaitlistSubmissionResult = {
  status: "error",
  code: "unavailable",
  message:
    "Die Warteliste ist gerade nicht erreichbar. Bitte versuch es später noch einmal.",
};

const UNKNOWN: WaitlistSubmissionResult = {
  status: "error",
  code: "unknown",
  message: "Das hat gerade nicht funktioniert. Bitte versuch es noch einmal.",
};

const MAIL_FAILED: WaitlistSubmissionResult = {
  status: "error",
  code: "unknown",
  message:
    "Wir konnten dir gerade keine Bestätigungsmail schicken. Bitte versuch es noch einmal.",
};

/**
 * Starts one double-opt-in waitlist signup.
 *
 * Both the React Server Action and the static page's JSON route use this
 * function. It never stores health data, never uses a service-role key, and
 * only talks to the narrow security-definer RPCs from migrations 0003–0007.
 */
export async function submitWaitlist(
  submission: WaitlistSubmission,
): Promise<WaitlistSubmissionResult> {
  if (
    typeof submission.website === "string" &&
    submission.website.trim().length > 0
  ) {
    return { status: "success" };
  }

  const emailResult = validateEmail(submission.email);
  if (!emailResult.ok) {
    return {
      status: "error",
      code: "invalid_email",
      message: EMAIL_ERRORS[emailResult.reason] ?? EMAIL_ERRORS.invalid,
    };
  }

  const referralSource = parseReferralSource(submission.referralSource);
  if (!referralSource.ok) {
    return {
      status: "error",
      code: "invalid_referral_source",
      message: "Bitte wähle aus, wie du von evi erfahren hast, oder wähle Keine Angabe.",
    };
  }

  if (
    !isWaitlistConfigured() ||
    !isMailConfigured() ||
    !isTokenSecretConfigured()
  ) {
    console.error("[waitlist] not configured — signup rejected", {
      database: isWaitlistConfigured(),
      mail: isMailConfigured(),
      tokenSecret: isTokenSecretConfigured(),
    });
    return UNAVAILABLE;
  }

  const client = getWaitlistClient();
  if (!client) return UNAVAILABLE;

  const confirmationToken = createToken();
  const unsubscribeToken = unsubscribeTokenFor(emailResult.email);
  const firstName = normalizeFirstName(submission.firstName);

  try {
    const tokenHash = hashToken(confirmationToken);
    const { data, error } = await client.rpc(
      referralSource.value
        ? "waitlist_request_confirmation_with_referral"
        : "waitlist_request_confirmation_with_reminder",
      {
        ...(referralSource.value ? { p_referral_source: referralSource.value } : {}),
        p_email: emailResult.email,
        p_first_name: firstName,
        p_locale: SITE.locale,
        p_utm_source: normalizeAttributionValue(submission.utmSource),
        p_utm_medium: normalizeAttributionValue(submission.utmMedium),
        p_utm_campaign: normalizeAttributionValue(submission.utmCampaign),
        p_utm_content: normalizeAttributionValue(submission.utmContent),
        p_utm_term: normalizeAttributionValue(submission.utmTerm),
        p_referrer: normalizeAttributionValue(submission.referrer),
        p_marketing_consent: submission.marketingConsent === true,
        p_confirmation_token_hash: tokenHash,
        p_unsubscribe_token_hash: hashToken(unsubscribeToken),
      },
    );

    if (error) {
      console.error("[waitlist] request failed", {
        code: error.code,
        message: error.message,
      });
      return UNKNOWN;
    }

    const request = readConfirmationRequest(data);
    if (!request) {
      console.error("[waitlist] request returned an unexpected result");
      return UNKNOWN;
    }

    if (request.previous_reminder_email_id) {
      const cancelled = await cancelScheduledMail(
        request.previous_reminder_email_id,
      );
      if (!cancelled.ok) {
        console.error("[waitlist] previous reminder cancellation failed", {
          reason: cancelled.reason,
        });
      }
    }

    if (request.result !== "send") {
      return { status: "success" };
    }

    const mail = confirmWaitlistMail({
      token: confirmationToken,
      firstName,
      unsubscribeToken,
    });
    const sent = await sendMail({
      to: emailResult.email,
      subject: mail.subject,
      html: mail.html,
      text: mail.text,
      headers: mail.headers,
      idempotencyKey: `waitlist-confirm/${tokenHash}`,
    });

    if (!sent.ok) return MAIL_FAILED;

    const reminderAt = new Date(Date.now() + REMINDER_DELAY_MS).toISOString();
    const reminder = remindWaitlistMail({
      token: confirmationToken,
      firstName,
      unsubscribeToken,
    });
    const scheduled = await sendMail({
      to: emailResult.email,
      subject: reminder.subject,
      html: reminder.html,
      text: reminder.text,
      headers: reminder.headers,
      scheduledAt: reminderAt,
      idempotencyKey: `waitlist-confirm-reminder/${tokenHash}`,
    });

    if (!scheduled.ok) {
      console.error("[waitlist] reminder scheduling failed", {
        reason: scheduled.reason,
      });
    }

    const { data: markData, error: markError } = await client.rpc(
      "waitlist_mark_confirmation_delivery",
      {
        p_token_hash: tokenHash,
        p_reminder_email_id: scheduled.ok ? scheduled.id : null,
        p_reminder_scheduled_at: scheduled.ok ? reminderAt : null,
      },
    );
    if (markError || markData !== "recorded") {
      console.error("[waitlist] could not record delivery", {
        code: markError?.code ?? "unexpected_result",
      });
      if (scheduled.ok) await cancelScheduledMail(scheduled.id);
    }

    return { status: "success" };
  } catch (cause) {
    console.error("[waitlist] unexpected failure", {
      message: cause instanceof Error ? cause.message : "unknown",
    });
    return UNKNOWN;
  }
}
