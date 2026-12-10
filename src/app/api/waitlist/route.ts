import { submitWaitlist } from "@/lib/waitlist/submit.server";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 4_096;

type JsonObject = Record<string, unknown>;

function isJsonObject(value: unknown): value is JsonObject {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

export async function POST(request: Request): Promise<Response> {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().startsWith("application/json")) {
    return Response.json({ error: "Ungültige Anfrage" }, { status: 415 });
  }

  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return Response.json({ error: "Anfrage zu groß" }, { status: 413 });
  }

  let body: JsonObject;
  try {
    const raw = await request.text();
    if (new TextEncoder().encode(raw).byteLength > MAX_BODY_BYTES) {
      return Response.json({ error: "Anfrage zu groß" }, { status: 413 });
    }
    const parsed: unknown = JSON.parse(raw);
    if (!isJsonObject(parsed)) throw new Error("not an object");
    body = parsed;
  } catch {
    return Response.json({ error: "Ungültige Anfrage" }, { status: 400 });
  }

  const result = await submitWaitlist({
    email: body.email,
    firstName: body.firstName,
    referralSource: body.referralSource,
    marketingConsent: body.marketingConsent,
    website: body.website,
  });

  if (result.status === "success") {
    return Response.json({ ok: true, doubleOptIn: true });
  }

  const status =
    result.code === "invalid_email" || result.code === "invalid_referral_source"
      ? 400
      : result.code === "unavailable"
        ? 503
        : 502;

  return Response.json({ error: result.message }, { status });
}
