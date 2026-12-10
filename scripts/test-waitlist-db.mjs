// Local, disposable PostgreSQL only. No .env file, Supabase API or live data.
import {
  mkdtemp,
  mkdir,
  readFile,
  readdir,
  chmod,
  writeFile,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { createServer } from "node:net";
import assert from "node:assert/strict";
import pg from "pg";

const root = new URL("../", import.meta.url);
const fixture = JSON.parse(
  await readFile(
    new URL("supabase/tests/live-schema-2026-12-02.json", root),
    "utf8",
  ),
);
const files = (await readdir(new URL("supabase/migrations/", root)))
  .filter((x) => x.endsWith(".sql"))
  .sort();
const allowed = new Set([
  "waitlist_request_confirmation_with_referral",
  "waitlist_confirm_with_receipt_v2",
  "waitlist_unsubscribe_with_reminder",
  "waitlist_mark_confirmation_delivery",
  "waitlist_mark_receipt_delivered",
  "waitlist_mark_reminder_cancelled",
]);
function run(bin, args, options = {}) {
  const result = spawnSync(bin, args, { encoding: "utf8", ...options });
  // Never echo SQL, connection strings or provider output on errors.
  if (result.status !== 0)
    throw new Error(`${bin} failed (exit ${result.status ?? "unavailable"})`);
  return result.stdout.trim();
}
const port = await new Promise((resolve) => {
  const server = createServer();
  server.listen(0, "127.0.0.1", () => {
    const address = server.address();
    server.close(() => resolve(address.port));
  });
});
for (const mode of ["fresh-0001-0006", "live-catalog-drift"]) {
  const scratch = await mkdtemp(join(tmpdir(), "evi-phase0-db-"));
  const data = join(scratch, "data"),
    socket = join(scratch, "socket");
  await mkdir(socket);
  let started = false,
    client;
  try {
    run("initdb", [
      "-D",
      data,
      "-U",
      "postgres",
      "--auth-local=trust",
      "--auth-host=scram-sha-256",
      "--encoding=UTF8",
      "--no-locale",
    ]);
    run("openssl", [
      "req",
      "-x509",
      "-newkey",
      "rsa:2048",
      "-nodes",
      "-days",
      "1",
      "-subj",
      "/CN=localhost",
      "-addext",
      "subjectAltName=DNS:localhost,IP:127.0.0.1",
      "-keyout",
      join(data, "server.key"),
      "-out",
      join(data, "server.crt"),
    ]);
    await chmod(join(data, "server.key"), 0o600);
    run("pg_ctl", [
      "-D",
      data,
      "-l",
      join(scratch, "postgres.log"),
      "-o",
      `-F -k ${socket} -h 127.0.0.1 -p ${port} -c ssl=on`,
      "-w",
      "start",
    ]);
    started = true;
    client = new pg.Client({
      host: socket,
      port,
      user: "postgres",
      database: "postgres",
    });
    await client.connect();
    assert.match((await client.query("SHOW server_version")).rows[0].server_version, /^17\./, "test:db requires PostgreSQL 17");
    await client.query(
      "CREATE ROLE anon NOLOGIN; CREATE ROLE authenticated NOLOGIN; CREATE ROLE service_role NOLOGIN; GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;",
    );
    if (mode === "fresh-0001-0006") {
      for (const file of files.filter((x) => /^000[1-6]_/.test(x)))
        await client.query(
          await readFile(new URL(`supabase/migrations/${file}`, root), "utf8"),
        );
    } else {
      const columns = fixture.columns.map(
        (c) =>
          `"${c.name}" ${c.type}${c.default_expr ? ` DEFAULT ${c.default_expr}` : ""}${c.not_null ? " NOT NULL" : ""}`,
      );
      await client.query(
        `CREATE TABLE public.waitlist_signups (${[...columns, ...fixture.constraints.map((c) => `CONSTRAINT ${c.name} ${c.definition}`)].join(", ")}); ALTER TABLE public.waitlist_signups ENABLE ROW LEVEL SECURITY;`,
      );
      for (const index of fixture.indexes.filter(
        (x) => x.indexname !== "waitlist_signups_pkey",
      ))
        await client.query(index.indexdef);
      for (const fn of fixture.functions) {
        await client.query(fn.definition);
        const signature = `public.${fn.proname}(${fn.identity_args})`;
        await client.query(`REVOKE EXECUTE ON FUNCTION ${signature} FROM PUBLIC`);
        for (const entry of fn.acl.slice(1, -1).split(",")) {
          const role = entry.split("=")[0] || "PUBLIC";
          assert.ok(["PUBLIC", "postgres", "anon", "authenticated", "service_role"].includes(role));
          await client.query(`GRANT EXECUTE ON FUNCTION ${signature} TO ${role}`);
        }
      }
      await client.query(fixture.triggers[0].definition);
      await client.query(
        "GRANT ALL ON public.waitlist_signups TO authenticated, service_role;",
      );
    }
    async function publicRights() {
      return (await client.query(`
        SELECT 'function' AS kind, p.proname AS name, role,
               has_function_privilege(role,p.oid,'execute') AS allowed
        FROM pg_proc p JOIN pg_namespace n ON n.oid=p.pronamespace
        CROSS JOIN (VALUES ('anon'),('authenticated')) AS roles(role)
        WHERE n.nspname='public' AND proname LIKE 'waitlist_%'
        UNION ALL
        SELECT 'table', privilege, role, has_table_privilege(role,'public.waitlist_signups',privilege)
        FROM (VALUES ('anon'),('authenticated')) AS roles(role)
        CROSS JOIN (VALUES ('SELECT'),('INSERT'),('UPDATE'),('DELETE'),('TRUNCATE'),('REFERENCES'),('TRIGGER'),('MAINTAIN')) AS privileges(privilege)
        ORDER BY kind,name,role`)).rows;
    }
    const originalRights = await publicRights();
    for (const file of files.filter((x) =>
      x.includes("phase0_live_waitlist_baseline"),
    ))
      await client.query(
        await readFile(new URL(`supabase/migrations/${file}`, root), "utf8"),
      );
    // Both installation paths must converge to the catalog snapshot, not an
    // approximation of the missing referral migration.
    const catalog = await client.query(
      "SELECT proname,pg_get_functiondef(p.oid) AS definition FROM pg_proc p JOIN pg_namespace n ON n.oid=p.pronamespace WHERE n.nspname='public' AND proname LIKE 'waitlist_%' ORDER BY proname",
    );
    assert.deepEqual(
      catalog.rows,
      fixture.functions.map(({ proname, definition }) => ({
        proname,
        definition,
      })),
    );
    const columns = await client.query(
      "SELECT a.attname AS name,pg_catalog.format_type(a.atttypid,a.atttypmod) AS type,a.attnotnull AS not_null,pg_get_expr(d.adbin,d.adrelid) AS default_expr FROM pg_attribute a LEFT JOIN pg_attrdef d ON d.adrelid=a.attrelid AND d.adnum=a.attnum WHERE a.attrelid='public.waitlist_signups'::regclass AND a.attnum>0 AND NOT a.attisdropped ORDER BY a.attnum",
    );
    assert.deepEqual(columns.rows, fixture.columns);
    // PG18 additionally catalogs NOT NULL constraints; PG17 records those only
    // in pg_attribute. They are already compared in the columns assertion.
    const constraints = await client.query(
      "SELECT conname AS name,pg_get_constraintdef(oid) AS definition FROM pg_constraint WHERE conrelid='public.waitlist_signups'::regclass AND contype <> 'n' ORDER BY conname",
    );
    assert.deepEqual(constraints.rows, fixture.constraints);
    const indexes = await client.query(
      "SELECT indexname,indexdef FROM pg_indexes WHERE schemaname='public' AND tablename='waitlist_signups' ORDER BY indexname",
    );
    assert.deepEqual(
      indexes.rows,
      fixture.indexes.toSorted((a, b) =>
        a.indexname.localeCompare(b.indexname, "en"),
      ),
    );
    const triggers = await client.query(
      "SELECT tgname,pg_get_triggerdef(oid) AS definition FROM pg_trigger WHERE tgrelid='public.waitlist_signups'::regclass AND NOT tgisinternal",
    );
    assert.deepEqual(triggers.rows, fixture.triggers);
    for (const file of files.filter((x) =>
      x.includes("phase0_waitlist_server_permissions"),
    ))
      await client.query(
        await readFile(new URL(`supabase/migrations/${file}`, root), "utf8"),
      );
    const preCutoverRights = await publicRights();
    const newApiRights = preCutoverRights.filter((row) => row.name === "waitlist_unsubscribe_with_reminder");
    assert.equal(newApiRights.length, 2);
    assert.ok(newApiRights.every((row) => row.allowed === false), "new server-only API must never be public, even before (b)");
    if (mode === "live-catalog-drift") assert.deepEqual(preCutoverRights.filter((row) => row.name !== "waitlist_unsubscribe_with_reminder"), originalRights, "baseline and (a) must preserve live caller rights");
    const revocation = files.find((x) => x.includes("phase0_waitlist_public_revocation"));
    assert.ok(revocation);
    const cutoverSql = await readFile(new URL(`supabase/migrations/${revocation}`, root), "utf8");
    await client.query(cutoverSql);
    const grants = await client.query(
      "SELECT proname,has_function_privilege('anon',p.oid,'execute') AS anon,has_function_privilege('authenticated',p.oid,'execute') AS authenticated,has_function_privilege('waitlist_server',p.oid,'execute') AS server FROM pg_proc p JOIN pg_namespace n ON n.oid=p.pronamespace WHERE n.nspname='public' AND proname LIKE 'waitlist_%'",
    );
    assert.equal(grants.rows.length, 14);
    for (const row of grants.rows) {
      assert.equal(row.anon, false);
      assert.equal(row.authenticated, false);
      assert.equal(row.server, allowed.has(row.proname));
    }
    const flags = (
      await client.query(
        "SELECT rolcanlogin,rolsuper,rolcreaterole,rolcreatedb,rolreplication,rolbypassrls FROM pg_roles WHERE rolname='waitlist_server'",
      )
    ).rows[0];
    assert.ok(Object.values(flags).every((x) => x === false));
    for (const privilege of ["SELECT", "INSERT", "UPDATE", "DELETE"])
      assert.equal(
        (
          await client.query(
            "SELECT has_table_privilege('waitlist_server','public.waitlist_signups',$1) AS allowed",
            [privilege],
          )
        ).rows[0].allowed,
        false,
      );
    await client.query(
      "INSERT INTO public.waitlist_signups(email,status,confirmed_at) VALUES ('existing@example.invalid','unconfirmed',NULL),('confirmed@example.invalid','pending',now())",
    );
    // Identical public SQL permission errors, for any address/state.
    for (const role of ["anon", "authenticated"]) {
      await client.query(`SET ROLE ${role}`);
      for (const address of [
        "new@example.invalid",
        "existing@example.invalid",
        "confirmed@example.invalid",
      ]) {
        await assert.rejects(
          client.query(
            "SELECT * FROM public.waitlist_request_confirmation_with_reminder($1,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,false,$2,$3)",
            [address, "a".repeat(64), "b".repeat(64)],
          ),
          { code: "42501" },
        );
      }
      await assert.rejects(
        client.query("SELECT public.waitlist_delete_stale_unconfirmed()"),
        { code: "42501" },
      );
      await client.query("RESET ROLE");
    }
    await client.query(
      "DELETE FROM public.waitlist_signups WHERE email IN ('existing@example.invalid','confirmed@example.invalid')",
    );
    await client.query(
      "ALTER ROLE waitlist_server LOGIN PASSWORD 'phase0-synthetic-password'",
    );
    const ca = await readFile(join(data, "server.crt"), "utf8");
    const result = spawnSync(
      process.execPath,
      ["--conditions=react-server", "scripts/test-waitlist-adapter.mjs"],
      {
        cwd: root,
        encoding: "utf8",
        env: {
          ...process.env,
          WAITLIST_DATABASE_URL: `postgresql://waitlist_server:phase0-synthetic-password@127.0.0.1:${port}/postgres`,
          WAITLIST_DATABASE_CA: ca,
        },
      },
    );
    if (result.status !== 0) {
      await writeFile(join(scratch, "adapter-test-error.log"), result.stderr);
      throw new Error(
        `adapter test failed; local diagnostic: ${scratch}/adapter-test-error.log`,
      );
    }
    assert.equal(
      (
        await client.query(
          "SELECT count(*)::int AS n FROM public.waitlist_signups",
        )
      ).rows[0].n,
      0,
    );
    if (mode === "live-catalog-drift") {
      await client.query(await readFile(new URL("supabase/rollback/phase0_waitlist_public_revocation.sql", root), "utf8"));
      assert.deepEqual(await publicRights(), preCutoverRights, "rollback must exactly restore live effective permissions");
      const restoredPublicTrigger = (await client.query("SELECT EXISTS (SELECT 1 FROM pg_proc p, LATERAL aclexplode(p.proacl) a WHERE p.proname='waitlist_stamp_invited_at' AND a.grantee=0 AND a.privilege_type='EXECUTE') AS restored")).rows[0].restored;
      assert.equal(restoredPublicTrigger, true);
      // Legacy application compatibility: execute the legacy live site's exact RPC family as anon after rollback.
      await client.query("SET ROLE anon");
      const oldHash = "c".repeat(64), oldUnsubscribe = "d".repeat(64);
      const request = await client.query("SELECT * FROM public.waitlist_request_confirmation_with_referral($1,NULL,'de-DE',NULL,NULL,NULL,NULL,NULL,NULL,false,$2,$3,'prefer_not_to_say')", ["legacy-local@example.invalid", oldHash, oldUnsubscribe]);
      assert.equal(request.rows[0].result, "send");
      assert.equal((await client.query("SELECT public.waitlist_mark_confirmation_delivery($1,NULL,NULL) AS result", [oldHash])).rows[0].result, "recorded");
      const confirmed = (await client.query("SELECT * FROM public.waitlist_confirm_with_receipt_v2($1)", [oldHash])).rows[0];
      assert.equal(confirmed.result, "confirmed");
      assert.equal(confirmed.recipient_email, "legacy-local@example.invalid");
      assert.equal((await client.query("SELECT public.waitlist_mark_receipt_delivered($1) AS result", [oldHash])).rows[0].result, "recorded");
      assert.equal((await client.query("SELECT public.waitlist_unsubscribe($1) AS result", [oldUnsubscribe])).rows[0].result, "removed");
      await client.query("RESET ROLE");
      console.log("PASS legacy anon RPC flow after rollback: request, confirmation, receipt, unsubscribe; no mail or PostgREST test");
      await client.query(cutoverSql);
      assert.ok((await publicRights()).every((row) => row.allowed === false));
      const repeat = spawnSync(process.execPath, ["--conditions=react-server", "scripts/test-waitlist-adapter.mjs"], { cwd: root, encoding: "utf8", env: { ...process.env, WAITLIST_DATABASE_URL: `postgresql://waitlist_server:phase0-synthetic-password@127.0.0.1:${port}/postgres`, WAITLIST_DATABASE_CA: ca } });
      assert.equal(repeat.status, 0, "full TLS flow after rollback and re-cutover");
      assert.equal((await client.query("SELECT count(*)::int AS n FROM public.waitlist_signups")).rows[0].n, 0);
      console.log("PASS live rollback (b): exact effective function/table grants restored, PUBLIC trigger restored; re-cutover and full TLS flow green");
    }
    console.log(
      `PASS ${mode}: 24 columns, 9 constraints, 13 exact function bodies; anonymous denial; six server grants; real TLS signup/confirmation/unsubscribe`,
    );
  } finally {
    if (client) await client.end();
    if (started) run("pg_ctl", ["-D", data, "-m", "fast", "-w", "stop"]);
  }
}
