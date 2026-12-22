import { beforeEach, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({ insert: vi.fn(), sendMail: vi.fn() }));
vi.mock("@/lib/supabase/waitlist-client.server", () => ({
  getWaitlistClient: () => ({ from: () => ({ insert: h.insert }) }),
}));
vi.mock("@/lib/mail/send.server", () => ({ sendMail: h.sendMail }));

import { POST } from "@/app/api/anfrage/route";

const GUELTIG = {
  einstieg: "unternehmen",
  organisation: "Muster GmbH",
  name: "Alex Beispiel",
  email: "alex@example.com",
  funktion: "hr",
  groesse: "50-249",
  interesse: "einfuehren",
  quelle: "/unternehmen",
  website: "",
  dauer_ms: 5000,
};

let ip = 0;
const sende = (daten: unknown, von = `192.0.2.${++ip}`) =>
  POST(
    new Request("http://localhost/api/anfrage", {
      method: "POST",
      headers: { "x-real-ip": von },
      body: typeof daten === "string" ? daten : JSON.stringify(daten),
    }),
  );
const antwort = (error: unknown) => ({
  abortSignal: () => Promise.resolve({ error }),
});

beforeEach(() => {
  h.insert.mockReset().mockReturnValue(antwort(null));
  h.sendMail.mockReset().mockResolvedValue({ ok: true, id: "m" });
  vi.stubEnv("ANFRAGE_ABSENDER", "evi <absender@example.com>");
  vi.stubEnv("ANFRAGE_EMPFAENGER", "team@example.com");
});

it.each([
  {},
  { einstieg: "partner", art: "eap", groesse: "", interesse: "partnerschaft" },
  { einstieg: "forschung", groesse: "na", interesse: "forschung" },
])("speichert und verschickt zwei Mails (%o)", async (teil) => {
  const r = await sende({ ...GUELTIG, ...teil });
  expect(r.status).toBe(200);
  expect(await r.json()).toEqual({ ok: true });
  expect(h.insert).toHaveBeenCalledOnce();
  expect(h.sendMail).toHaveBeenCalledTimes(2);
  const [[team], [bestaetigung]] = h.sendMail.mock.calls;
  expect(team).toMatchObject({
    to: "team@example.com",
    replyTo: "alex@example.com",
  });
  expect(bestaetigung).toMatchObject({
    to: "alex@example.com",
    replyTo: "mail@evi-health.eu",
    subject: "Ihre Anfrage bei evi",
    inlineImages: [{ contentId: "evi-logo", contentType: "image/png" }],
  });
  expect(bestaetigung.html).toMatch(/<img src="cid:evi-logo"[^>]*><\/div>$/);
  expect(bestaetigung.text).toContain("unter mail@evi-health.eu.");
  expect(bestaetigung.text).toContain(
    "Waldenserstraße 30 · 10551 Berlin\nGeschäftsführer: Youssef Ayad, Arun Meyappan",
  );
  expect(team.inlineImages).toBeUndefined();
});

it("verwirft Angaben, die nicht zum Einstieg gehören, und fremde Felder", async () => {
  await sende({
    ...GUELTIG,
    art: "eap",
    bkk: "nein",
    bkk_name: "BKK Muster",
    status: "erledigt",
    quelle: "https://boese.example",
  });
  const zeile = h.insert.mock.calls[0][0];
  expect(zeile).toMatchObject({
    art: null,
    bkk: "nein",
    bkk_name: null,
    quelle: null,
  });
  expect(zeile).not.toHaveProperty("status");
  expect(zeile).not.toHaveProperty("website");
});

it.each([
  ["organisation", " "],
  ["name", ""],
  ["email", "alex@example"],
  ["telefon", "030-123"],
  ["funktion", "erfunden"],
  ["groesse", ""],
  ["groesse", "na"],
  ["interesse", ""],
  ["nachricht", "x".repeat(2001)],
  ["einstieg", "erfunden"],
])("lehnt %s=%j ab, ohne zu speichern", async (feld, wert) => {
  const r = await sende({ ...GUELTIG, [feld]: wert });
  expect(r.status).toBe(400);
  expect(Object.keys((await r.json()).fehler)).toEqual([feld]);
  expect(h.insert).not.toHaveBeenCalled();
});

it.each([{ website: "x" }, { dauer_ms: 2999 }, { dauer_ms: undefined }])(
  "antwortet Bots mit 200, speichert aber nichts (%o)",
  async (teil) => {
    const r = await sende({ ...GUELTIG, ...teil });
    expect(await r.json()).toEqual({ ok: true });
    expect(h.insert).not.toHaveBeenCalled();
    expect(h.sendMail).not.toHaveBeenCalled();
  },
);

it.each(["kein json", "[]", "null", `"${"x".repeat(21_000)}"`])(
  "lehnt unlesbare Körper ab",
  async (koerper) => expect((await sende(koerper)).status).toBe(400),
);

it("lässt höchstens fünf Anfragen pro IP zu", async () => {
  for (let i = 0; i < 5; i++) {
    expect((await sende(GUELTIG, "198.51.100.1")).status).toBe(200);
  }
  expect((await sende(GUELTIG, "198.51.100.1")).status).toBe(429);
  expect((await sende(GUELTIG, "198.51.100.2")).status).toBe(200);
  expect(h.insert).toHaveBeenCalledTimes(6);
});

it("meldet 500 ohne Mail und ohne Personendaten im Log, wenn Speichern scheitert", async () => {
  const log = vi.spyOn(console, "error").mockImplementation(() => {});
  h.insert.mockReturnValue(
    antwort({ code: "23514", message: "alex@example.com" }),
  );
  const r = await sende(GUELTIG);
  expect(r.status).toBe(500);
  expect(await r.json()).toEqual({ ok: false });
  expect(h.sendMail).not.toHaveBeenCalled();
  expect(JSON.stringify(log.mock.calls)).not.toMatch(/alex|Muster/i);
});

it("bleibt bei 200, wenn nur der Mailversand scheitert", async () => {
  const log = vi.spyOn(console, "error").mockImplementation(() => {});
  h.sendMail.mockResolvedValue({ ok: false, reason: "timeout" });
  expect((await sende(GUELTIG)).status).toBe(200);
  expect(log).toHaveBeenCalledTimes(2);
  expect(JSON.stringify(log.mock.calls)).not.toMatch(/alex|Muster/i);
});

it("entschärft HTML und Zeilenumbrüche in den Mails", async () => {
  await sende({
    ...GUELTIG,
    organisation: "Böse\r\nBcc: x",
    name: "<b>Alex</b>",
  });
  const [[team], [bestaetigung]] = h.sendMail.mock.calls;
  expect(team.subject).toBe("Neue Anfrage: Böse Bcc: x (unternehmen)");
  expect(team.html).not.toContain("<b>");
  expect(bestaetigung.html).toContain("&lt;b&gt;Alex");
});
