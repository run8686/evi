import { beforeEach, describe, expect, it, vi } from "vitest";

const mock = vi.hoisted(() => ({
  rpc: vi.fn(),
  send: vi.fn(),
  cancel: vi.fn(),
  configured: true,
}));
vi.mock("@/lib/supabase/waitlist-rpc.server", () => ({
  getWaitlistClient: () => (mock.configured ? { rpc: mock.rpc } : null),
  isWaitlistConfigured: () => mock.configured,
}));
vi.mock("@/lib/mail/send.server", () => ({
  isMailConfigured: () => true,
  sendMail: mock.send,
  cancelScheduledMail: mock.cancel,
}));
vi.mock("@/lib/waitlist/tokens.server", () => ({
  createToken: () => "synthetic-confirmation",
  hashToken: (s: string) => `hashed-${s}`,
  unsubscribeTokenFor: () => "synthetic-unsubscribe",
  isTokenSecretConfigured: () => true,
}));
vi.mock("next/navigation", () => ({
  redirect: (url: string) => {
    throw new Error(`REDIRECT ${url}`);
  },
}));

import { joinWaitlist } from "@/lib/waitlist/actions";
import { confirmWaitlist } from "@/lib/waitlist/confirm";
import { unsubscribeFromWaitlist } from "@/lib/waitlist/unsubscribe";

function form(values: Record<string, string>) {
  const data = new FormData();
  for (const [k, v] of Object.entries(values)) data.set(k, v);
  return data;
}
beforeEach(() => {
  mock.configured = true;
  mock.rpc.mockReset();
  mock.send.mockReset();
  mock.cancel.mockReset();
  mock.send.mockResolvedValue({ ok: true, id: "synthetic-mail-id" });
  mock.cancel.mockResolvedValue({ ok: true });
  vi.spyOn(console, "error").mockImplementation(() => {});
});

describe("Formular / Server Action", () => {
  it("rejects invalid addresses before any database/mail access", async () => {
    expect(
      await joinWaitlist({ status: "idle" }, form({ email: "invalid" })),
    ).toMatchObject({ status: "error", code: "invalid_email" });
    expect(mock.rpc).not.toHaveBeenCalled();
    expect(mock.send).not.toHaveBeenCalled();
  });
  it.each([undefined, "", "invented", "friends_family; DROP TABLE waitlist_signups"])("rejects absent or unknown discovery channels (%s)", async (source) => {
    const values: Record<string, string> = { email: "synthetic@example.invalid" };
    if (source !== undefined) values.referral_source = source;
    expect(await joinWaitlist({ status: "idle" }, form(values))).toMatchObject({ status: "error", code: "invalid_referral_source" });
    expect(mock.rpc).not.toHaveBeenCalled();
    expect(mock.send).not.toHaveBeenCalled();
  });
  it("ignores honeypots without writing", async () => {
    expect(
      await joinWaitlist({ status: "idle" }, form({ website: "bot" })),
    ).toEqual({ status: "success" });
    expect(mock.rpc).not.toHaveBeenCalled();
  });
  it.each(["send", "already_confirmed", "throttled"])(
    "same public result for %s",
    async (result) => {
      mock.rpc.mockImplementation(async (name: string) => ({
        data: name.startsWith("waitlist_request")
          ? [{ result, previous_reminder_email_id: null }]
          : "recorded",
        error: null,
      }));
      expect(
        await joinWaitlist(
          { status: "idle" },
          form({ email: "synthetic@example.invalid", referral_source: "prefer_not_to_say" }),
        ),
      ).toEqual({ status: "success" });
      expect(mock.send).toHaveBeenCalledTimes(result === "send" ? 2 : 0);
      const args = mock.rpc.mock.calls[0][1];
      expect(args.p_confirmation_token_hash).toBe(
        "hashed-synthetic-confirmation",
      );
      expect(args.p_marketing_consent).toBe(false);
      expect(mock.rpc.mock.calls[0][0]).toBe("waitlist_request_confirmation_with_referral");
      expect(args.p_referral_source).toBe("prefer_not_to_say");
    },
  );
  it("fails closed when the dedicated database role is not configured", async () => {
    mock.configured = false;
    expect(
      await joinWaitlist(
        { status: "idle" },
        form({ email: "synthetic@example.invalid", referral_source: "prefer_not_to_say" }),
      ),
    ).toMatchObject({ status: "error", code: "unavailable" });
    expect(mock.rpc).not.toHaveBeenCalled();
  });
  it("does not claim success after a database or mail failure", async () => {
    mock.rpc.mockResolvedValueOnce({ data: null, error: { code: "42501" } });
    expect(
      await joinWaitlist(
        { status: "idle" },
        form({ email: "synthetic@example.invalid", referral_source: "prefer_not_to_say" }),
      ),
    ).toMatchObject({ status: "error" });
    mock.rpc.mockResolvedValueOnce({
      data: [{ result: "send", previous_reminder_email_id: null }],
      error: null,
    });
    mock.send.mockResolvedValueOnce({ ok: false, reason: "http_401" });
    expect(
      await joinWaitlist(
        { status: "idle" },
        form({ email: "synthetic@example.invalid", referral_source: "prefer_not_to_say" }),
      ),
    ).toMatchObject({ status: "error" });
  });
});

describe("Bestaetigung und Abmeldung", () => {
  it("never forwards the raw token to the database; cancels reminder and sends receipt", async () => {
    mock.rpc.mockImplementation(async (name: string) => ({
      data:
        name === "waitlist_confirm_with_receipt_v2"
          ? [
              {
                result: "confirmed",
                recipient_email: "synthetic@example.invalid",
                should_send_receipt: true,
                reminder_email_id: "old-reminder",
              },
            ]
          : "recorded",
      error: null,
    }));
    await expect(
      confirmWaitlist(form({ token: "synthetic-raw-token" })),
    ).rejects.toThrow("REDIRECT /warteliste/bestaetigen?status=confirmed");
    expect(mock.rpc.mock.calls[0]).toEqual([
      "waitlist_confirm_with_receipt_v2",
      { p_token_hash: "hashed-synthetic-raw-token" },
    ]);
    expect(mock.cancel).toHaveBeenCalledWith("old-reminder");
    expect(mock.send).toHaveBeenCalledTimes(1);
    const receipt = mock.send.mock.calls[0][0];
    expect(receipt.text).toContain("/warteliste/abmelden?token=synthetic-unsubscribe");
    expect(receipt.html).toContain('href="http://localhost:3000/warteliste/abmelden?token=synthetic-unsubscribe"');
    expect(receipt.headers["List-Unsubscribe"]).toContain("/warteliste/abmelden?token=synthetic-unsubscribe");
    expect(receipt.headers).not.toHaveProperty("List-Unsubscribe-Post");
  });
  it.each(["invalid", "expired"])(
    "does not send a receipt for %s",
    async (result) => {
      mock.rpc.mockResolvedValue({
        data: [
          {
            result,
            recipient_email: null,
            should_send_receipt: false,
            reminder_email_id: null,
          },
        ],
        error: null,
      });
      await expect(
        confirmWaitlist(form({ token: "synthetic" })),
      ).rejects.toThrow(`?status=${result}`);
      expect(mock.send).not.toHaveBeenCalled();
    },
  );
  it("removes via POST action and redirects without token", async () => {
    mock.rpc.mockResolvedValue({ data: [{ result: "removed", reminder_email_id: null }], error: null });
    await expect(
      unsubscribeFromWaitlist(form({ token: "synthetic" })),
    ).rejects.toThrow("REDIRECT /warteliste/abmelden?status=removed");
    expect(mock.rpc).toHaveBeenCalledWith("waitlist_unsubscribe_with_reminder", {
      p_token_hash: "hashed-synthetic",
    });
  });
  it("does not access the database for a missing token", async () => {
    await expect(confirmWaitlist(form({}))).rejects.toThrow("?status=invalid");
    await expect(unsubscribeFromWaitlist(form({}))).rejects.toThrow(
      "?status=not_listed",
    );
    expect(mock.rpc).not.toHaveBeenCalled();
  });
  it("surfaces confirmation/unsubscribe backend failures", async () => {
    mock.rpc.mockResolvedValue({ data: null, error: { code: "42501" } });
    await expect(confirmWaitlist(form({ token: "synthetic" }))).rejects.toThrow(
      "?status=unavailable",
    );
    await expect(
      unsubscribeFromWaitlist(form({ token: "synthetic" })),
    ).rejects.toThrow("?status=unavailable");
  });
});


describe("planned reminder lifecycle", () => {
  function pendingSignup() {
    let removed = false;
    let confirmed = false;
    let reminder: string | null = null;
    mock.send.mockResolvedValueOnce({ ok: true, id: "confirmation-mail" })
      .mockResolvedValueOnce({ ok: true, id: "scheduled-reminder" });
    mock.rpc.mockImplementation(async (name: string, args: Record<string, unknown>) => {
      if (name === "waitlist_request_confirmation_with_referral")
        return { data: [{ result: "send", previous_reminder_email_id: null }], error: null };
      if (name === "waitlist_mark_confirmation_delivery") reminder = args.p_reminder_email_id as string;
      if (name === "waitlist_unsubscribe_with_reminder") {
        removed = true;
        return { data: [{ result: "removed", reminder_email_id: reminder }], error: null };
      }
      if (name === "waitlist_confirm_with_receipt_v2") {
        confirmed = true;
        return { data: [{ result: "confirmed", recipient_email: "synthetic@example.invalid", should_send_receipt: true, reminder_email_id: reminder }], error: null };
      }
      if (name === "waitlist_mark_reminder_cancelled") reminder = null;
      return { data: "recorded", error: null };
    });
    return { removed: () => removed, confirmed: () => confirmed };
  }
  async function signup() {
    expect(await joinWaitlist({ status: "idle" }, form({ email: "synthetic@example.invalid", referral_source: "prefer_not_to_say" }))).toEqual({ status: "success" });
    expect(mock.send.mock.calls[1][0].scheduledAt).toBeTruthy();
  }
  it("cancels the actual saved reminder when unsubscribing before it is due", async () => {
    const state = pendingSignup();
    await signup();
    await expect(unsubscribeFromWaitlist(form({ token: "synthetic" }))).rejects.toThrow("?status=removed");
    expect(state.removed()).toBe(true);
    expect(mock.cancel).toHaveBeenCalledExactlyOnceWith("scheduled-reminder");
  });
  it("cancels the actual saved reminder when confirming before it is due", async () => {
    const state = pendingSignup();
    await signup();
    await expect(confirmWaitlist(form({ token: "synthetic" }))).rejects.toThrow("?status=confirmed");
    expect(state.confirmed()).toBe(true);
    expect(mock.cancel).toHaveBeenCalledExactlyOnceWith("scheduled-reminder");
    expect(mock.rpc).toHaveBeenCalledWith("waitlist_mark_reminder_cancelled", { p_token_hash: "hashed-synthetic", p_reminder_email_id: "scheduled-reminder" });
  });
  it.each(["http_401", "timeout"])("keeps deletion successful but warns when cancellation fails (%s)", async (reason) => {
    const state = pendingSignup();
    await signup();
    mock.cancel.mockResolvedValue({ ok: false, reason });
    await expect(unsubscribeFromWaitlist(form({ token: "synthetic" }))).rejects.toThrow("?status=removed_reminder_pending");
    expect(state.removed()).toBe(true);
    expect(console.error).toHaveBeenCalledWith("[waitlist] unsubscribe reminder cancellation failed", { reason });
  });
  it("warns after confirmation failure and retains the reminder for a later cancellation retry", async () => {
    const state = pendingSignup();
    await signup();
    mock.cancel.mockResolvedValueOnce({ ok: false, reason: "http_401" });
    await expect(confirmWaitlist(form({ token: "synthetic" }))).rejects.toThrow("?status=confirmed_reminder_pending");
    expect(state.confirmed()).toBe(true);
    expect(mock.rpc).not.toHaveBeenCalledWith("waitlist_mark_reminder_cancelled", expect.anything());
    await expect(confirmWaitlist(form({ token: "synthetic" }))).rejects.toThrow("?status=confirmed");
    expect(mock.cancel).toHaveBeenCalledTimes(2);
    expect(mock.cancel).toHaveBeenLastCalledWith("scheduled-reminder");
  });
  it("keeps the warning if the cancellation unexpectedly throws", async () => {
    pendingSignup();
    await signup();
    mock.cancel.mockRejectedValue(new Error("synthetic private failure"));
    await expect(unsubscribeFromWaitlist(form({ token: "synthetic" }))).rejects.toThrow("?status=removed_reminder_pending");
  });
});

it("cancels a reminder whose ID cannot be saved because confirmation/deletion won the race", async () => {
  mock.rpc.mockResolvedValueOnce({ data: [{ result: "send", previous_reminder_email_id: null }], error: null })
    .mockResolvedValueOnce({ data: "invalid", error: null });
  mock.send.mockResolvedValueOnce({ ok: true, id: "confirmation" })
    .mockResolvedValueOnce({ ok: true, id: "racing-reminder" });
  await joinWaitlist({ status: "idle" }, form({ email: "synthetic@example.invalid", referral_source: "prefer_not_to_say" }));
  expect(mock.cancel).toHaveBeenCalledExactlyOnceWith("racing-reminder");
});
