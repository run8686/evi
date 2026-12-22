/**
 * Absolute base URL for canonical links, Open Graph and the sitemap.
 *
 * No domain is hardcoded here on purpose. evi is the brand people see, so the
 * address should not carry another name, and guessing one would put the wrong
 * host into every share preview. The value is resolved in this order:
 *
 *   1. NEXT_PUBLIC_SITE_URL — set this once the real domain exists.
 *   2. VERCEL_PROJECT_PRODUCTION_URL — the project's stable production domain.
 *   3. VERCEL_URL — this specific deployment. Anonymous and preview
 *      deployments do not get a production domain, and without this the URLs
 *      would fall back to localhost, which silently breaks every link preview.
 *   4. localhost — development only.
 */
function resolveSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) return configured.replace(/\/+$/, "");

  const productionDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (productionDomain) return `https://${productionDomain.replace(/\/+$/, "")}`;

  const deploymentDomain = process.env.VERCEL_URL?.trim();
  if (deploymentDomain) return `https://${deploymentDomain.replace(/\/+$/, "")}`;

  if (process.env.NODE_ENV === "production") {
    // Loud rather than silently wrong: a bad canonical is hard to notice later.
    console.warn(
      "[evi] Neither NEXT_PUBLIC_SITE_URL nor VERCEL_PROJECT_PRODUCTION_URL is set. " +
        "Canonical, Open Graph and sitemap URLs will point at localhost.",
    );
  }

  return "http://localhost:3000";
}

export const SITE = {
  name: "evi",
  url: resolveSiteUrl(),
  locale: "de-DE",
} as const;

/** Öffentliche Kontaktadresse. */
export const SUPPORT_EMAIL = "mail@evi-health.eu";

/** Anbieter und Anschrift für Fußzeile, Impressum und strukturierte Daten. */
export const COMPANY = {
  legalName: "evi health GmbH i. G.",
  street: "Waldenserstraße 30",
  postalCode: "10551",
  locality: "Berlin",
  city: "10551 Berlin",
  geschaeftsfuehrer: ["Youssef Ayad", "Arun Meyappan"],
} as const;
