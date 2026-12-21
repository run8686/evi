import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Newsreader } from "next/font/google";

import { Fusszeile } from "@/components/site/fusszeile";
import { Kopfzeile } from "@/components/site/kopfzeile";
import { SITE } from "@/lib/constants";
import "./globals.css";

// next/font liefert die Dateien vom eigenen Server: Beim Besuch geht keine
// Anfrage an Google.
const newsreader = Newsreader({
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz"],
  variable: "--font-newsreader",
});
const grotesk = Hanken_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-grotesk",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: "evi – KI-Begleiter für mentale Gesundheit",
  applicationName: SITE.name,
};

export const viewport: Viewport = { themeColor: "#f9f8f4" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="de"
      data-scroll-behavior="smooth"
      className={`${newsreader.variable} ${grotesk.variable}`}
    >
      <body className="flex min-h-dvh flex-col">
        <a
          href="#inhalt"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-4 focus:z-[100] focus:rounded-xl focus:bg-white focus:px-4 focus:py-3 focus:font-semibold focus:text-aubergine"
        >
          Zum Inhalt springen
        </a>
        <Kopfzeile />
        <main id="inhalt" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Fusszeile />
      </body>
    </html>
  );
}
