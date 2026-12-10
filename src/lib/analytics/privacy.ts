import type { CaptureResult } from "posthog-js";

export function isPrivateWaitlistPath(pathname: string): boolean {
  // Match subpaths and trailing slashes too. Decode to cover encoded routing.
  try {
    pathname = decodeURIComponent(pathname);
  } catch {
    return true;
  }
  return /^\/warteliste\/(bestaetigen|abmelden)(?:\/|$)/i.test(pathname);
}

export function stripUrlSecrets(value: string): string {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" && url.protocol !== "http:") return "";
    // Drop all query parameters and fragments, including encoded/nested links.
    // Also remove URL userinfo. Attribution has separate allowlisted fields.
    return `${url.origin}${url.pathname}`;
  } catch {
    return "";
  }
}

function sanitize(value: unknown, key = ""): unknown {
  if (/token|authorization|cookie/i.test(key)) return undefined;
  if (typeof value === "string") {
    if (/url|referr?er|href/i.test(key) || /^https?:\/\//i.test(value))
      return stripUrlSecrets(value);
    return value;
  }
  if (Array.isArray(value)) return value.map((item) => sanitize(item));
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).flatMap(([name, item]) => {
        const safe = sanitize(item, name);
        return safe === undefined ? [] : [[name, safe]];
      }),
    );
  }
  return value;
}

export function beforeSend(event: CaptureResult | null): CaptureResult | null {
  if (!event) return null;
  if (
    typeof window !== "undefined" &&
    isPrivateWaitlistPath(window.location.pathname)
  )
    return null;
  const currentUrl = event.properties?.$current_url;
  if (typeof currentUrl === "string") {
    try {
      if (isPrivateWaitlistPath(new URL(currentUrl).pathname)) return null;
    } catch {
      return null;
    }
  }
  return sanitize(event) as CaptureResult;
}
