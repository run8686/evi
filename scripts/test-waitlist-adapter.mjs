import assert from "node:assert/strict";
import {
  getWaitlistClient,
  isWaitlistConfigured,
} from "../src/lib/supabase/waitlist-rpc.server.ts";

// Parent creates a disposable local cluster. Fail before any query if a caller
// tries to supply a remote database URL to this test helper.
assert.equal(new URL(process.env.WAITLIST_DATABASE_URL).hostname, "127.0.0.1");
const savedCa = process.env.WAITLIST_DATABASE_CA;
const savedLog = console.error;
const messages = [];
console.error = (...parts) => messages.push(parts);
delete process.env.WAITLIST_DATABASE_CA;
assert.equal(isWaitlistConfigured(), false);
assert.equal(getWaitlistClient(), null);
assert.deepEqual(messages[0], ["[waitlist] WAITLIST_DATABASE_CA is required; database access disabled"]);
process.env.WAITLIST_DATABASE_CA = savedCa;
console.error = savedLog;
assert.equal(isWaitlistConfigured(), true);
const client = getWaitlistClient();
const hash = "a".repeat(64),
  unsubscribe = "b".repeat(64);
const parameters = {
  p_email: "synthetic@example.invalid",
  p_first_name: null,
  p_locale: "de-DE",
  p_utm_source: null,
  p_utm_medium: null,
  p_utm_campaign: null,
  p_utm_content: null,
  p_utm_term: null,
  p_referrer: null,
  p_marketing_consent: false,
  p_confirmation_token_hash: hash,
  p_unsubscribe_token_hash: unsubscribe,
  p_referral_source: "prefer_not_to_say",
};
assert.equal(
  (await client.rpc("not_allowed", {})).error.code,
  "RPC_NOT_ALLOWED",
);
assert.equal(
  (await client.rpc("waitlist_unsubscribe_with_reminder", {})).error.code,
  "RPC_INVALID_ARGUMENTS",
);
assert.equal(
  (await client.rpc("waitlist_request_confirmation_with_referral", parameters))
    .data[0].result,
  "send",
);
assert.equal(
  (
    await client.rpc("waitlist_mark_confirmation_delivery", {
      p_token_hash: hash,
      p_reminder_email_id: "synthetic-scheduled-reminder",
      p_reminder_scheduled_at: new Date(Date.now() + 86400000).toISOString(),
    })
  ).data,
  "recorded",
);
assert.equal(
  (await client.rpc("waitlist_request_confirmation_with_referral", parameters))
    .data[0].result,
  "throttled",
);
assert.equal(
  (
    await client.rpc("waitlist_confirm_with_receipt_v2", {
      p_token_hash: "c".repeat(64),
    })
  ).data[0].result,
  "invalid",
);
let receipt = (
  await client.rpc("waitlist_confirm_with_receipt_v2", { p_token_hash: hash })
).data[0];
assert.equal(receipt.result, "confirmed");
assert.equal(receipt.reminder_email_id, "synthetic-scheduled-reminder");
assert.equal(receipt.should_send_receipt, true);
assert.equal(
  (await client.rpc("waitlist_request_confirmation_with_referral", parameters))
    .data[0].result,
  "already_confirmed",
);
assert.equal(
  (await client.rpc("waitlist_mark_receipt_delivered", { p_token_hash: hash }))
    .data,
  "recorded",
);
receipt = (
  await client.rpc("waitlist_confirm_with_receipt_v2", { p_token_hash: hash })
).data[0];
assert.equal(receipt.result, "already");
assert.equal(receipt.should_send_receipt, false);
assert.deepEqual(
  (await client.rpc("waitlist_unsubscribe_with_reminder", { p_token_hash: unsubscribe })).data,
  [{ result: "removed", reminder_email_id: "synthetic-scheduled-reminder" }],
);
assert.equal(
  (await client.rpc("waitlist_unsubscribe_with_reminder", { p_token_hash: unsubscribe }))
    .data[0].result,
  "not_listed",
);
// Delete an unconfirmed signup and retain its scheduled ID for cancellation.
const otherHash = "d".repeat(64), otherUnsubscribe = "e".repeat(64);
assert.equal((await client.rpc("waitlist_request_confirmation_with_referral", {
  ...parameters, p_confirmation_token_hash: otherHash, p_unsubscribe_token_hash: otherUnsubscribe,
})).data[0].result, "send");
assert.equal((await client.rpc("waitlist_mark_confirmation_delivery", {
  p_token_hash: otherHash, p_reminder_email_id: "synthetic-before-due",
  p_reminder_scheduled_at: new Date(Date.now() + 86400000).toISOString(),
})).data, "recorded");
assert.deepEqual((await client.rpc("waitlist_unsubscribe_with_reminder", { p_token_hash: otherUnsubscribe })).data,
  [{ result: "removed", reminder_email_id: "synthetic-before-due" }]);
// A signup completing after deletion must get invalid and cancel its own job.
assert.equal((await client.rpc("waitlist_mark_confirmation_delivery", {
  p_token_hash: otherHash, p_reminder_email_id: "synthetic-racing-job",
  p_reminder_scheduled_at: new Date(Date.now() + 86400000).toISOString(),
})).data, "invalid");

// pg's idle timer closes the test connections. Do not expose a production pool
// shutdown capability in the application just to simplify this test.
