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
    mock.rpc.mockResolvedValue({ data: "removed", error: null });
    await expect(
      unsubscribeFromWaitlist(form({ token: "synthetic" })),
    ).rejects.toThrow("REDIRECT /warteliste/abmelden?status=removed");
    expect(mock.rpc).toHaveBeenCalledWith("waitlist_unsubscribe", {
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
