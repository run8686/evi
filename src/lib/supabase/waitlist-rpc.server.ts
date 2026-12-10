import "server-only";

import { Pool } from "pg";

// Dedicated waitlist_server login. Never use postgres, service_role or an anon
// key here. The migration grants EXECUTE on six functions, no table access.
const calls = {
  waitlist_request_confirmation_with_referral: {
    args: [
      "p_email",
      "p_first_name",
      "p_locale",
      "p_utm_source",
      "p_utm_medium",
      "p_utm_campaign",
      "p_utm_content",
      "p_utm_term",
      "p_referrer",
      "p_marketing_consent",
      "p_confirmation_token_hash",
      "p_unsubscribe_token_hash",
      "p_referral_source",
    ],
    table: true,
  },
  waitlist_confirm_with_receipt_v2: { args: ["p_token_hash"], table: true },
  waitlist_unsubscribe_with_reminder: { args: ["p_token_hash"], table: true },
  waitlist_mark_confirmation_delivery: {
    args: ["p_token_hash", "p_reminder_email_id", "p_reminder_scheduled_at"],
    table: false,
  },
  waitlist_mark_receipt_delivered: { args: ["p_token_hash"], table: false },
  waitlist_mark_reminder_cancelled: {
    args: ["p_token_hash", "p_reminder_email_id"],
    table: false,
  },
} as const;

type CallName = keyof typeof calls;
let pool: Pool | null = null;

export function isWaitlistConfigured(): boolean {
  if (!process.env.WAITLIST_DATABASE_CA?.trim()) {
    console.error("[waitlist] WAITLIST_DATABASE_CA is required; database access disabled");
    return false;
  }
  const value = process.env.WAITLIST_DATABASE_URL;
  if (!value) return false;
  try {
    const url = new URL(value);
    return (
      ["postgres:", "postgresql:"].includes(url.protocol) &&
      /^waitlist_server(?:\.[a-z0-9]+)?$/.test(
        decodeURIComponent(url.username),
      ) &&
      Boolean(url.password) &&
      Boolean(url.hostname)
    );
  } catch {
    return false;
  }
}

export function getWaitlistClient() {
  if (!isWaitlistConfigured()) return null;
  if (!pool) {
    const url = new URL(process.env.WAITLIST_DATABASE_URL!);
    // URL SSL options must not override certificate verification in pg.
    url.search = "";
    pool = new Pool({
      connectionString: url.toString(),
      ssl: {
        rejectUnauthorized: true,
        ...(process.env.WAITLIST_DATABASE_CA
          ? { ca: process.env.WAITLIST_DATABASE_CA }
          : {}),
      },
      max: 2,
      connectionTimeoutMillis: 5000,
      idleTimeoutMillis: 10000,
      statement_timeout: 10000,
      application_name: "evi-waitlist",
    });
    // pg emits background connection errors. Do not log connection strings,
    // server messages, SQL parameters, email addresses or token hashes.
    pool.on("error", () =>
      console.error("[waitlist] database connection lost"),
    );
  }
  const database = pool;
  return {
    async rpc(name: CallName, parameters: Record<string, unknown>) {
      if (!Object.hasOwn(calls, name))
        return { data: null, error: { code: "RPC_NOT_ALLOWED" } };
      const call = calls[name];
      if (
        Object.keys(parameters).length !== call.args.length ||
        call.args.some((key) => !Object.hasOwn(parameters, key))
      ) {
        return { data: null, error: { code: "RPC_INVALID_ARGUMENTS" } };
      }
      // Function and argument identifiers come only from the static allowlist.
      const args = call.args
        .map((key, index) => `${key} => $${index + 1}`)
        .join(", ");
      try {
        const result = await database.query(
          `SELECT * FROM public.${name}(${args})`,
          call.args.map((key) => parameters[key]),
        );
        return {
          data: call.table ? result.rows : (result.rows[0]?.[name] ?? null),
          error: null,
        };
      } catch (error) {
        const code =
          error &&
          typeof error === "object" &&
          "code" in error &&
          typeof error.code === "string" &&
          /^[A-Z0-9_]{2,32}$/.test(error.code)
            ? error.code
            : "DATABASE_UNAVAILABLE";
        return { data: null, error: { code } };
      }
    },
  };
}
