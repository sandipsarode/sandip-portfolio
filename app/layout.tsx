import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Anton, Bricolage_Grotesque } from "next/font/google";
import { site } from "@/content/site";
import { siteUrl } from "@/lib/url";
import FirstLoad from "@/components/FirstLoad";
import PageTransitions from "@/components/PageTransitions";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

// Condensed display face, used only for the giant name in the hero.
const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton", display: "swap" });
// Headline voice (sentence case): intro text, section headings, card titles.
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name} · ${site.role}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    title: `${site.name} · ${site.role}`,
    description: site.description,
    siteName: site.name,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#10232b",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${GeistSans.variable} ${GeistMono.variable} ${anton.variable} ${bricolage.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-ink text-fg">
        {/* Menu and footer live in app/(editorial)/layout.tsx; the home page and the 404 bring their own. */}
        <FirstLoad />
        <SmoothScroll />
        <PageTransitions />
        {children}
        {/* Vercel Web Analytics (cookieless page-view counts) and Speed Insights (how fast
            pages load for real visitors). Neither identifies a visitor; both are in
            the privacy policy (content/legal.ts). */}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
