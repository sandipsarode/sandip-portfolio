// The site's public URL, used for SEO tags, the sitemap and social previews.
// Every Vercel deploy (production and previews) points at the custom domain,
// so search engines only ever see one address. NEXT_PUBLIC_SITE_URL overrides it.
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL ? "https://www.sandipsarode.in" : "http://localhost:3000");
