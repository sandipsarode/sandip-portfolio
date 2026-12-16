import type { MetadataRoute } from "next";
import { caseStudies } from "@/content/work";
import { siteUrl } from "@/lib/url";

// Date the site's content last changed. Bump it when pages are edited, so
// search engines know to crawl again. A fixed date (not the build time) keeps
// it honest: a redeploy with no content change doesn't claim new content.
const lastModified = new Date("2026-12-17");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, priority: 1, lastModified },
    { url: `${siteUrl}/work`, priority: 0.9, lastModified },
    { url: `${siteUrl}/about`, priority: 0.7, lastModified },
    { url: `${siteUrl}/contact`, priority: 0.7, lastModified },
    { url: `${siteUrl}/privacy`, priority: 0.2, lastModified },
    { url: `${siteUrl}/terms`, priority: 0.2, lastModified },
    ...caseStudies.filter((c) => c.page).map((c) => ({ url: `${siteUrl}/work/${c.slug}`, priority: 0.8, lastModified })),
  ];
}
