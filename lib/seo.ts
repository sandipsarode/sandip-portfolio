import type { Metadata } from "next";
import { site, stack } from "@/content/site";
import { siteUrl } from "@/lib/url";

// Page metadata for search engines and link previews. Every page gets a
// canonical URL (so Google only ever indexes one address for it) and its own
// Open Graph and Twitter title, description and URL. Page-level openGraph
// replaces the layout's, which is why the shared fields (and the site's social
// card, app/opengraph-image.tsx) are repeated here. Pages with their own
// opengraph-image file (case studies) pass ownImage, because a config image
// would override the file.
const card = { url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name} · ${site.role}` };

export function pageMeta({
  title,
  description,
  path,
  ownImage = false,
}: {
  title?: string;
  description: string;
  path: string;
  ownImage?: boolean;
}): Metadata {
  const full = title ? `${title} · ${site.name}` : `${site.name} · ${site.role}`;
  const images = ownImage ? {} : { images: [card] };
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: site.name, locale: "en_IN", url: path, title: full, description, ...images },
    twitter: { card: "summary_large_image", title: full, description, ...images },
  };
}

const abs = (path: string) => new URL(path, siteUrl).toString();

// Structured data (schema.org JSON-LD), so Google knows the site is about a
// person, what they do and where else they are online.
export const personLd = {
  "@type": "Person",
  "@id": abs("/#person"),
  name: site.name,
  jobTitle: site.role,
  url: abs("/"),
  image: abs(site.avatar),
  email: `mailto:${site.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Pune", addressRegion: "Maharashtra", addressCountry: "IN" },
  worksFor: { "@type": "Organization", name: "Speed IT Innovations" },
  sameAs: [site.linkedin, site.github],
  knowsAbout: [
    "Business analysis",
    "Requirements engineering",
    "UI/UX design",
    ...stack.flatMap((g) => g.items.map((i) => i.name)),
  ],
};

export function homeLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      personLd,
      { "@type": "WebSite", "@id": abs("/#website"), url: abs("/"), name: site.name, publisher: { "@id": abs("/#person") } },
    ],
  };
}

export function caseStudyLd({
  name,
  description,
  slug,
  image,
}: {
  name: string;
  description: string;
  slug: string;
  image: string;
}) {
  const url = abs(`/work/${slug}`);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${url}#work`,
        name,
        description,
        url,
        image: abs(image),
        author: personLd,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: abs("/") },
          { "@type": "ListItem", position: 2, name: "Work", item: abs("/work") },
          { "@type": "ListItem", position: 3, name, item: url },
        ],
      },
    ],
  };
}
