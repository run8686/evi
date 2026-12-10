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
