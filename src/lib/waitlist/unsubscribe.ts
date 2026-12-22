"use server";

import { redirect } from "next/navigation";

import { cancelScheduledMail } from "@/lib/mail/send.server";
import { getWaitlistClient } from "@/lib/supabase/waitlist-rpc.server";
import { hashToken } from "./tokens.server";
import { UNSUBSCRIBE_PATH } from "@/lib/mail/templates/confirm-waitlist";

/**
 * Removes an address from the waitlist.
 *
 * Deletes the row outright. There is nothing worth keeping: it existed only to
 * send one invitation, and a suppression list of people who asked to be
 * forgotten would be its own privacy problem.
 *
 * Behind a POST for the same reason as the confirmation: mail scanners fetch
 * every link in a message before anyone reads it, and a GET that deleted rows
 * would let a security gateway silently remove people from the list.
 */
export async function unsubscribeFromWaitlist(
  formData: FormData,
): Promise<void> {
  const token = formData.get("token");
  let outcome = "not_listed";

  if (typeof token === "string" && token.length > 0) {
    const client = getWaitlistClient();

    if (!client) {
      console.error("[waitlist] unsubscribe attempted without configuration");
      outcome = "unavailable";
    } else {
      try {
        const { data, error } = await client.rpc("waitlist_unsubscribe_with_reminder", {
          p_token_hash: hashToken(token),
        });

        if (error) {
          console.error("[waitlist] unsubscribe failed", { code: error.code });
          outcome = "unavailable";
        } else {
          const row = Array.isArray(data) ? data[0] : null;
          if (!row || typeof row.result !== "string" ||
              (row.reminder_email_id !== null && typeof row.reminder_email_id !== "string")) {
            console.error("[waitlist] unsubscribe returned an unexpected result");
            outcome = "unavailable";
          } else {
            outcome = row.result === "removed" ? "removed" : "not_listed";
            if (row.result === "removed" && row.reminder_email_id) {
              // The DELETE returns the ID atomically. No address or message ID
              // is exposed to the visitor, including when Resend is unavailable.
              try {
                const cancelled = await cancelScheduledMail(row.reminder_email_id);
                if (!cancelled.ok) {
                  console.error("[waitlist] unsubscribe reminder cancellation failed", { reason: cancelled.reason });
                  outcome = "removed_reminder_pending";
                }
              } catch {
                console.error("[waitlist] unsubscribe reminder cancellation failed", { reason: "exception" });
                outcome = "removed_reminder_pending";
              }
            }
          }
        }
      } catch (cause) {
        console.error("[waitlist] unsubscribe crashed", {
          reason: cause instanceof Error ? "exception" : "unknown",
        });
        outcome = "unavailable";
      }
    }
  }

  redirect(`${UNSUBSCRIBE_PATH}?status=${outcome}`);
}
