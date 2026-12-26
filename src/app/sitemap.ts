import type { MetadataRoute } from "next";
import { resources } from "@/lib/resources";

const SITE = "https://www.sentieratech.com";
const GO_LIVE = "2026-12-08";
const PREVIOUS = "2026-11-18";
const COPY_V2 = "2026-12-26";

const staticRoutes: [string, string, number][] = [
  ["", COPY_V2, 1],
  ["/about", PREVIOUS, 0.7],
  ["/services", COPY_V2, 0.8],
  ["/services/branding-gtm", COPY_V2, 0.8],
  ["/products", PREVIOUS, 0.7],
  ["/products/sourza", PREVIOUS, 0.7],
  ["/cortex", GO_LIVE, 0.7],
  ["/aeo-agency-abu-dhabi", GO_LIVE, 0.8],
  ["/ai-visibility-retainer-gcc", GO_LIVE, 0.8],
  ["/free-ai-visibility-checker", GO_LIVE, 0.7],
  ["/use-cases", "2026-12-19", 0.8],
  ["/resources", GO_LIVE, 0.7],
  ["/contact", PREVIOUS, 0.7],
  ["/privacy", PREVIOUS, 0.7],
  ["/terms", PREVIOUS, 0.7],
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...staticRoutes.map(([path, lastModified, priority]) => ({
      url: `${SITE}${path || "/"}`,
      lastModified,
      changeFrequency: path === "" ? ("weekly" as const) : ("monthly" as const),
      priority,
    })),
    ...resources.map((article) => ({
      url: `${SITE}/resources/${article.slug}`,
      lastModified: article.isoDate,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
