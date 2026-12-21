import type { MetadataRoute } from "next";

import { kanonischeAdresse, SEITEN, type Pfad } from "@/lib/seiten";

export default function sitemap(): MetadataRoute.Sitemap {
  return (Object.keys(SEITEN) as Pfad[]).map((pfad) => ({
    url: kanonischeAdresse(pfad),
  }));
}
