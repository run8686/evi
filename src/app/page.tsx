import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Hero } from "@/components/sections/hero";
import { SupportContinuum } from "@/components/sections/support-continuum";
import {
  ProductApproach,
  Mission,
  AudienceAndBoundaries,
  ResearchAndPartners,
} from "@/components/sections/landing-story";
import { EarlyAccess } from "@/components/sections/early-access";
import { LandingMotion } from "@/components/ui/landing-motion";
import { Faq } from "@/components/sections/faq";

export default function Home() {
  return (
    <>
      <SiteHeader floating />
      <main id="inhalt" className="evi-landing flex-1">
        <LandingMotion />
        <Hero />
        <SupportContinuum />
        <ProductApproach />
        <Mission />
        <AudienceAndBoundaries />
        <ResearchAndPartners />
        <EarlyAccess />
        <Faq />
        <aside
          id="akuthilfe"
          className="evi-acute-strip"
          aria-label="Akute Hilfe"
        >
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
