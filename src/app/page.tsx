import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { FactsStrip } from "@/components/landing/facts-strip";
import { FaqCards } from "@/components/landing/faq-cards";
import { Features } from "@/components/landing/features";
import { Hero } from "@/components/landing/hero";
import { HowItWorks } from "@/components/landing/how-it-works";
import { ReadyStrip } from "@/components/landing/ready-strip";
import { TopicsCarousel } from "@/components/landing/topics-carousel";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="inhalt" className="lp flex-1">
        <Hero />
        <FactsStrip />
        <TopicsCarousel />
        <Features />
        <HowItWorks />
        <ReadyStrip />
        <FaqCards />
        <aside id="akuthilfe" className="lp-acute" aria-label="Akute Hilfe">
          <p>
            <strong>Es ist gerade akut?</strong> evi ist kein Krisendienst. Bei
            unmittelbarer Gefahr: <a href="tel:112">112</a>.
          </p>
          <a href="/akute-hilfe">Direkt zu menschlicher Hilfe</a>
        </aside>
      </main>
      <SiteFooter />
    </>
  );
}
