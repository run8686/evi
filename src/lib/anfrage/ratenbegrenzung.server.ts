import "server-only";

/**
 * Höchstens fünf Anfragen pro IP und Stunde.
 *
 * Der Zähler liegt im Arbeitsspeicher der jeweiligen Instanz: Die IP wird
 * nirgends gespeichert oder protokolliert. Laufen mehrere Instanzen, zählt jede
 * für sich. Die harte Grenze ist deshalb eine Firewall-Regel in Vercel.
 */
const FENSTER_MS = 60 * 60 * 1000;
const HOECHSTENS = 5;
const MAX_EINTRAEGE = 5000;

const zugriffe = new Map<string, number[]>();

export function istBegrenzt(ip: string, jetzt = Date.now()): boolean {
  const letzte = (zugriffe.get(ip) ?? []).filter((t) => t > jetzt - FENSTER_MS);
  if (letzte.length >= HOECHSTENS) return true;

  // Neu einfügen, damit der am längsten ungenutzte Eintrag vorn steht.
  zugriffe.delete(ip);
  zugriffe.set(ip, [...letzte, jetzt]);
  if (zugriffe.size > MAX_EINTRAEGE) {
    const aeltester = zugriffe.keys().next().value;
    if (aeltester !== undefined) zugriffe.delete(aeltester);
  }
  return false;
}

export function ipAus(headers: Headers): string {
  return (
    headers.get("x-real-ip")?.trim() ||
    headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    "unbekannt"
  );
}
