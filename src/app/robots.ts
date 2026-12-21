import type { MetadataRoute } from "next";

import { KANONISCH } from "@/lib/seiten";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: "/intern-pruefliste" }],
    sitemap: `${KANONISCH}/sitemap.xml`,
  };
}
