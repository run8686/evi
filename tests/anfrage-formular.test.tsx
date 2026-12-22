import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";

import { Anfrage } from "@/components/anfrage/anfrage";
import { DatenschutzKnopf } from "@/components/anfrage/datenschutz-knopf";

const post = vi.fn();
beforeEach(() => {
  post.mockReset();
  vi.stubGlobal("fetch", post);
  window.history.replaceState(null, "", "/kontakt");
});
afterEach(cleanup);

const feld = (label: RegExp) => screen.getByLabelText(label) as HTMLInputElement;
const fuelle = () => {
  fireEvent.change(feld(/^Organisation$/), { target: { value: "Muster GmbH" } });
  fireEvent.change(feld(/Vor- und Nachname/), {
    target: { value: "Alex Beispiel" },
  });
  fireEvent.change(feld(/Geschäftliche E-Mail/), {
    target: { value: "alex@example.com" },
  });
  fireEvent.change(feld(/Ihre Funktion/), { target: { value: "hr" } });
  fireEvent.click(screen.getByRole("button", { name: "50–249" }));
};
const absenden = () =>
  fireEvent.click(screen.getByRole("button", { name: "Frühen Zugang sichern" }));

it("zählt fehlende Angaben und setzt den Fokus aufs erste Feld", () => {
  render(<Anfrage einstieg="unternehmen" />);
  absenden();
  expect(screen.getByText("Bitte prüfen Sie 5 Angaben.")).toBeTruthy();
  expect(document.activeElement).toBe(feld(/^Organisation$/));
  expect(feld(/^Organisation$/).getAttribute("aria-describedby")).toBe(
    "err-organisation",
  );
  expect(post).not.toHaveBeenCalled();
});

it("wechselt Vorauswahl, Felder und Knopf mit dem Einstieg", () => {
  render(<Anfrage einstieg="unternehmen" />);
  expect(feld(/Ihr Interesse/).value).toBe("einfuehren");
  fireEvent.click(screen.getByRole("button", { name: "Als Partnerorganisation" }));
  expect(feld(/Ihr Interesse/).value).toBe("partnerschaft");
  expect(feld(/Art der Organisation/)).toBeTruthy();
  expect(screen.queryByText(/Betriebskrankenkasse/)).toBeNull();
  expect(
    screen.getByRole("button", { name: "Partnerschaft besprechen" }),
  ).toBeTruthy();
});

it("übernimmt das Anliegen Datenschutz aus der Adresse", async () => {
  window.history.replaceState(null, "", "/kontakt?anliegen=datenschutz");
  render(<Anfrage einstieg="unternehmen" />);
  await waitFor(() => expect(feld(/Ihr Interesse/).value).toBe("datenschutz"));
});

it("übernimmt das Anliegen Datenschutz vom Knopf auf der Seite", () => {
  render(
    <>
      <DatenschutzKnopf />
      <Anfrage einstieg="unternehmen" />
    </>,
  );
  fireEvent.click(screen.getByText("Fragen zu Datenschutz klären"));
  expect(feld(/Ihr Interesse/).value).toBe("datenschutz");
});

it("weist bei Freemail-Adressen nur hin", () => {
  render(<Anfrage einstieg="unternehmen" />);
  const email = feld(/Geschäftliche E-Mail/);
  fireEvent.change(email, { target: { value: "alex@gmx.de" } });
  fireEvent.blur(email);
  expect(screen.getByText(/nutzen Sie bitte Ihre geschäftliche/)).toBeTruthy();
  expect(email.getAttribute("aria-invalid")).toBeNull();
});

it("zeigt den Dank mit Vornamen und setzt dort den Fokus", async () => {
  post.mockResolvedValue(Response.json({ ok: true }));
  render(<Anfrage einstieg="unternehmen" />);
  fuelle();
  absenden();
  const dank = await screen.findByText(
    "Danke, Alex. Ihre Anfrage ist angekommen.",
  );
  expect(document.activeElement).toBe(dank);
  expect(JSON.parse(post.mock.calls[0][1].body)).toMatchObject({
    einstieg: "unternehmen",
    interesse: "einfuehren",
    quelle: "/kontakt",
    website: "",
    dauer_ms: expect.any(Number),
  });
});

it.each([
  () => Promise.resolve(Response.json({ ok: false }, { status: 500 })),
  () => Promise.reject(new Error("offline")),
])("behält bei einem Fehler alle Eingaben", async (ergebnis) => {
  post.mockImplementation(ergebnis);
  render(<Anfrage einstieg="unternehmen" />);
  fuelle();
  absenden();
  await screen.findByText(/Das hat leider nicht geklappt/);
  expect(feld(/^Organisation$/).value).toBe("Muster GmbH");
});

it("zeigt Meldungen vom Server am Feld", async () => {
  post.mockResolvedValue(
    Response.json(
      { fehler: { email: "Bitte prüfen Sie die E-Mail-Adresse." } },
      { status: 400 },
    ),
  );
  render(<Anfrage einstieg="unternehmen" />);
  fuelle();
  absenden();
  await screen.findByText("Bitte prüfen Sie 1 Angabe.");
  expect(document.activeElement).toBe(feld(/Geschäftliche E-Mail/));
});

it("zeigt „Für mich selbst“ nur auf Wunsch und ohne Formularfelder", () => {
  const { unmount } = render(<Anfrage einstieg="unternehmen" />);
  expect(screen.queryByRole("button", { name: "Für mich selbst" })).toBeNull();
  unmount();

  render(<Anfrage einstieg="unternehmen" mitFuerMich />);
  fireEvent.change(feld(/^Organisation$/), { target: { value: "Muster GmbH" } });
  fireEvent.click(screen.getByRole("button", { name: "Für mich selbst" }));
  expect(screen.getByText("So kommst du an evi")).toBeTruthy();
  expect(screen.queryByRole("textbox")).toBeNull();
  expect(screen.queryByRole("button", { name: "Frühen Zugang sichern" })).toBeNull();

  // Zurück: Die Eingaben sind noch da.
  fireEvent.click(screen.getByRole("button", { name: "Für mein Unternehmen" }));
  expect(feld(/^Organisation$/).value).toBe("Muster GmbH");
});
