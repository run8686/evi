import { beforeEach, expect, it, vi } from "vitest";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";

const action = vi.hoisted(() => vi.fn());
vi.mock("@/lib/waitlist/actions", () => ({ joinWaitlist: action }));
vi.mock("@/lib/analytics/events", () => ({
  ANALYTICS_EVENTS: {},
  track: vi.fn(),
}));
import { WaitlistForm } from "@/components/waitlist/waitlist-form";

beforeEach(() => {
  cleanup();
  action.mockReset();
});
it("submits the real form with consent off by default and shows the action result", async () => {
  action.mockResolvedValue({ status: "success" });
  const view = render(<WaitlistForm />);
  expect((screen.getByRole("checkbox") as HTMLInputElement).checked).toBe(
    false,
  );
  fireEvent.change(screen.getByLabelText("E-Mail-Adresse"), {
    target: { value: "synthetic@example.invalid" },
  });
  const referral = screen.getByLabelText("Wie hast du von evi erfahren?") as HTMLSelectElement;
  expect(referral.required).toBe(true);
  expect(referral.value).toBe("");
  fireEvent.change(referral, { target: { value: "prefer_not_to_say" } });
  fireEvent.submit(view.container.querySelector("form")!);
  await waitFor(() => expect(action).toHaveBeenCalledTimes(1));
  expect(action.mock.calls[0][1].get("email")).toBe(
    "synthetic@example.invalid",
  );
  expect(action.mock.calls[0][1].get("marketing_consent")).toBeNull();
  expect(action.mock.calls[0][1].get("referral_source")).toBe("prefer_not_to_say");
  await waitFor(() => expect(view.container.querySelector("form")).toBeNull());
});
it("renders and focuses a server validation error", async () => {
  action.mockResolvedValue({
    status: "error",
    code: "invalid_email",
    message: "Test validation error",
  });
  const view = render(<WaitlistForm />);
  const referral = screen.getByLabelText("Wie hast du von evi erfahren?") as HTMLSelectElement;
  expect(referral.required).toBe(true);
  expect(referral.value).toBe("");
  fireEvent.change(referral, { target: { value: "prefer_not_to_say" } });
  fireEvent.submit(view.container.querySelector("form")!);
  const error = await screen.findByRole("alert");
  expect(error.textContent).toBe("Test validation error");
  expect(document.activeElement).toBe(error);
  expect(
    screen.getByLabelText("E-Mail-Adresse").getAttribute("aria-invalid"),
  ).toBe("true");
});
