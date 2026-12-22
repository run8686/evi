import { afterEach, expect, it, vi } from "vitest";

afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); vi.restoreAllMocks(); });

it.each([200, 401, 429, 500])("handles Resend cancellation status %s without exposing provider bodies", async (status) => {
  vi.resetModules();
  vi.stubEnv("RESEND_API_KEY", "synthetic-test-credential");
  const request = vi.fn().mockResolvedValue(new Response("synthetic private provider detail", { status }));
  vi.stubGlobal("fetch", request);
  const log = vi.spyOn(console, "error").mockImplementation(() => {});
  const { cancelScheduledMail } = await import("@/lib/mail/send.server");
  expect(await cancelScheduledMail("scheduled-mail")).toEqual(status === 200
    ? { ok: true, id: "scheduled-mail" } : { ok: false, reason: `http_${status}` });
  expect(request).toHaveBeenCalledWith("https://api.resend.com/emails/scheduled-mail/cancel", expect.objectContaining({ method: "POST" }));
  expect(JSON.stringify(log.mock.calls)).not.toContain("synthetic private provider detail");
});

it("contains a cancellation network failure", async () => {
  vi.resetModules();
  vi.stubEnv("RESEND_API_KEY", "synthetic-test-credential");
  vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("synthetic private network detail")));
  const log = vi.spyOn(console, "error").mockImplementation(() => {});
  const { cancelScheduledMail } = await import("@/lib/mail/send.server");
  expect(await cancelScheduledMail("scheduled-mail")).toEqual({ ok: false, reason: "network" });
  expect(JSON.stringify(log.mock.calls)).not.toContain("synthetic private network detail");
});
