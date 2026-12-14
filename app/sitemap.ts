import type { MetadataRoute } from "next";
import { caseStudies } from "@/content/work";
import { siteUrl } from "@/lib/url";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, priority: 1 },
    { url: `${siteUrl}/work`, priority: 0.9 },
    { url: `${siteUrl}/about`, priority: 0.7 },
    { url: `${siteUrl}/contact`, priority: 0.7 },
    { url: `${siteUrl}/privacy`, priority: 0.2 },
    { url: `${siteUrl}/terms`, priority: 0.2 },
    ...caseStudies.map((c) => ({ url: `${siteUrl}/work/${c.slug}`, priority: 0.8 })),
  ];
}
