import { expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
const actions = vi.hoisted(() => ({ confirm: vi.fn(), unsubscribe: vi.fn() }));
vi.mock("@/lib/waitlist/confirm", () => ({ confirmWaitlist: actions.confirm }));
vi.mock("@/lib/waitlist/unsubscribe", () => ({
  unsubscribeFromWaitlist: actions.unsubscribe,
}));
import ConfirmPage from "@/app/warteliste/bestaetigen/page";
import UnsubscribePage from "@/app/warteliste/abmelden/page";

it.each([
  ["confirmation", ConfirmPage],
  ["unsubscribe", UnsubscribePage],
] as const)(
  "GET %s only renders a POST form; mail scanners cannot mutate data",
  async (_name, page) => {
    const html = renderToStaticMarkup(
      await page({
        searchParams: Promise.resolve({ token: "synthetic-token" }),
      }),
    );
    expect(html).toContain('type="submit"');
    expect(html).toContain('name="token"');
    expect(html).toContain('value="synthetic-token"');
    expect(actions.confirm).not.toHaveBeenCalled();
    expect(actions.unsubscribe).not.toHaveBeenCalled();
  },
);

it.each([
  [UnsubscribePage, "removed_reminder_pending"],
  [ConfirmPage, "confirmed_reminder_pending"],
] as const)("shows an honest warning rather than promising no further mail (%#)", async (page, status) => {
  const html = renderToStaticMarkup(await page({ searchParams: Promise.resolve({ status }) }));
  expect(html).toContain("Eine bereits geplante Erinnerung konnten wir nicht stoppen.");
  expect(html).toContain("Sie kann dich noch erreichen.");
  expect(html).not.toContain("schreiben dir nicht mehr");
});

it.each(["removed", "not_listed"])("does not promise no further mail after repeated deletion (%s)", async (status) => {
  const html = renderToStaticMarkup(await UnsubscribePage({ searchParams: Promise.resolve({ status }) }));
  expect(html).toContain("Eine schon geplante oder versandte Erinnerung kann dich noch erreichen.");
  expect(html).not.toContain("wir schreiben dir nicht");
});
