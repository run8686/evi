import { beforeEach, expect, it, vi } from "vitest";
import { cleanup, render, waitFor } from "@testing-library/react";
import type { CaptureResult } from "posthog-js";

const sdk = vi.hoisted(() => ({
  __loaded: false,
  init: vi.fn(),
  capture: vi.fn(),
  opt_in_capturing: vi.fn(),
  opt_out_capturing: vi.fn(),
  reset: vi.fn(),
  imports: 0,
}));
vi.mock("posthog-js", () => {
  sdk.imports += 1;
  return { default: sdk };
});
vi.mock("next/navigation", () => ({
  usePathname: () => window.location.pathname,
}));

import { beforeSend, stripUrlSecrets } from "@/lib/analytics/privacy";
beforeEach(() => {
  cleanup();
  vi.resetModules();
  vi.clearAllMocks();
  sdk.__loaded = false;
  sdk.imports = 0;
  window.localStorage.clear();
  window.sessionStorage.clear();
  vi.stubEnv("NEXT_PUBLIC_POSTHOG_KEY", "synthetic-test-key");
});

it.each(["/warteliste/bestaetigen", "/warteliste/abmelden/"])(
  "never initializes analytics on %s, even with prior consent",
  async (path) => {
    window.history.replaceState({}, "", `${path}?token=SYNTHETIC_SECRET`);
    window.localStorage.setItem("evi.analytics-consent", "granted");
    const { AnalyticsProvider } =
      await import("@/lib/analytics/analytics-provider");
    render(<AnalyticsProvider>Page</AnalyticsProvider>);
    const { track, ANALYTICS_EVENTS } = await import("@/lib/analytics/events");
    await track(ANALYTICS_EVENTS.landingPageView);
    expect(sdk.init).not.toHaveBeenCalled();
    expect(sdk.imports).toBe(0);
    expect(sdk.capture).not.toHaveBeenCalled();
    expect(window.sessionStorage.getItem("evi.attribution")).toBeNull();
  },
);

it("stops a previously initialized SDK on client navigation into a token route", async () => {
  window.history.replaceState({}, "", "/");
  window.localStorage.setItem("evi.analytics-consent", "granted");
  const { AnalyticsProvider } =
    await import("@/lib/analytics/analytics-provider");
  const view = render(<AnalyticsProvider>Page</AnalyticsProvider>);
  await waitFor(() => expect(sdk.init).toHaveBeenCalledTimes(1));
  window.history.replaceState(
    {},
    "",
    "/warteliste/bestaetigen?token=SYNTHETIC_SECRET",
  );
  view.rerender(<AnalyticsProvider>Token page</AnalyticsProvider>);
  await waitFor(() => expect(sdk.opt_out_capturing).toHaveBeenCalled());
  const filter = sdk.init.mock.calls[0][1].before_send;
  expect(filter({ event: "$pageleave", properties: {} })).toBeNull();
});

it("removes queries/fragments/userinfo from URLs and nested initial referrers", () => {
  window.history.replaceState({}, "", "/");
  const event = {
    event: "landing_page_view",
    properties: {
      $current_url: "https://evi.invalid/?token=SYNTHETIC_SECRET#secret",
      $referrer: "https://mail.invalid/click?token=SYNTHETIC_SECRET",
      $set_once: {
        $initial_referrer:
          "https://mail.invalid/?next=%3Ftoken%3DSYNTHETIC_SECRET",
        token: "SYNTHETIC_SECRET",
      },
      referrer: "https://user:pass@mail.invalid/?TOKEN=SYNTHETIC_SECRET",
      location: "hero",
    },
  } as unknown as CaptureResult;
  const clean = beforeSend(event);
  expect(JSON.stringify(clean)).not.toContain("SYNTHETIC_SECRET");
  expect(JSON.stringify(clean)).not.toContain("user:pass");
  expect(clean?.properties?.location).toBe("hero");
  expect(stripUrlSecrets("malformed?token=secret")).toBe("");
  expect(stripUrlSecrets("https://evi.invalid/?%74oken=secret")).toBe(
    "https://evi.invalid/",
  );
  // The SDK object must stay untouched for other callbacks.
  expect(JSON.stringify(event)).toContain("SYNTHETIC_SECRET");
});

it("drops queued token-page events even after leaving that route", () => {
  window.history.replaceState({}, "", "/");
  expect(
    beforeSend({
      event: "$pageview",
      properties: {
        $current_url: "https://evi.invalid/warteliste/abmelden?token=synthetic",
      },
    } as unknown as CaptureResult),
  ).toBeNull();
});
