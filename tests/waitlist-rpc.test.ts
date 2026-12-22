import { beforeEach, expect, it, vi } from "vitest";
const database = vi.hoisted(() => ({
  query: vi.fn(),
  on: vi.fn(),
  options: {} as Record<string, unknown>,
}));
vi.mock("pg", () => ({
  Pool: class {
    constructor(options: Record<string, unknown>) {
      database.options = options;
    }
    query = database.query;
    on = database.on;
  },
}));
beforeEach(() => {
  vi.resetModules();
  database.query.mockReset();
  vi.stubEnv(
    "WAITLIST_DATABASE_URL",
    "postgresql://waitlist_server:synthetic@db.invalid/postgres?sslmode=no-verify&options=untrusted",
  );
  vi.stubEnv("WAITLIST_DATABASE_CA", "synthetic-ca");
});
it.each([
  "",
  "postgresql://postgres:synthetic@db.invalid/postgres",
  "postgresql://service_role:synthetic@db.invalid/postgres",
  "postgresql://anon:synthetic@db.invalid/postgres",
])(
  "rejects absent or broad credentials before constructing a client (%#)",
  async (url) => {
    vi.stubEnv("WAITLIST_DATABASE_URL", url);
    const { getWaitlistClient, isWaitlistConfigured } =
      await import("@/lib/supabase/waitlist-rpc.server");
    expect(isWaitlistConfigured()).toBe(false);
    expect(getWaitlistClient()).toBeNull();
  },
);
it("keeps TLS certificate verification enabled and binds values instead of interpolating them", async () => {
  database.query.mockResolvedValue({
    rows: [{ result: "not_listed", reminder_email_id: null }],
  });
  const { getWaitlistClient } =
    await import("@/lib/supabase/waitlist-rpc.server");
  const client = getWaitlistClient()!;
  expect(database.options.ssl).toEqual({
    rejectUnauthorized: true,
    ca: "synthetic-ca",
  });
  expect(new URL(database.options.connectionString as string).search).toBe("");
  const input = "synthetic'); DROP TABLE waitlist_signups; --";
  expect(
    await client.rpc("waitlist_unsubscribe_with_reminder", { p_token_hash: input }),
  ).toEqual({ data: [{ result: "not_listed", reminder_email_id: null }], error: null });
  expect(database.query).toHaveBeenCalledWith(
    "SELECT * FROM public.waitlist_unsubscribe_with_reminder(p_token_hash => $1)",
    [input],
  );
});
it("never exposes database exception messages or connection strings", async () => {
  database.query.mockRejectedValue({
    code: "42501",
    message: "synthetic private data",
  });
  const { getWaitlistClient } =
    await import("@/lib/supabase/waitlist-rpc.server");
  expect(
    await getWaitlistClient()!.rpc("waitlist_unsubscribe_with_reminder", {
      p_token_hash: "synthetic",
    }),
  ).toEqual({ data: null, error: { code: "42501" } });
});

it.each(["", "   "])("fails closed and logs the variable name when CA is missing (%#)", async (ca) => {
  vi.stubEnv("WAITLIST_DATABASE_CA", ca);
  const log = vi.spyOn(console, "error").mockImplementation(() => {});
  const { getWaitlistClient, isWaitlistConfigured } = await import("@/lib/supabase/waitlist-rpc.server");
  expect(isWaitlistConfigured()).toBe(false);
  expect(getWaitlistClient()).toBeNull();
  expect(database.query).not.toHaveBeenCalled();
  expect(log).toHaveBeenCalledWith("[waitlist] WAITLIST_DATABASE_CA is required; database access disabled");
});
