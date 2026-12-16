import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import AboutHero from "@/components/about/AboutHero";
import AboutStory from "@/components/about/AboutStory";
import BehindTheWork from "@/components/about/BehindTheWork";
import HeroPhoto from "@/components/about/HeroPhoto";
import PathSoFar from "@/components/about/PathSoFar";
import Principles from "@/components/about/Principles";
import ContactCta from "@/components/home/ContactCta";
import { about, site } from "@/content/site";

export const metadata: Metadata = pageMeta({
  title: "About",
  description: `About ${site.name}, ${site.role} in Pune: business analysis, UI/UX design and frontend, from the first workshop to go-live.`,
  path: "/about",
});

// About: headline and desk photo, the story and tools, principles, the path
// so far, photos from behind the work, then the contact card. Text and photos
// are in content/site.ts (about).
export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <HeroPhoto />
      <AboutStory />
      <Principles />
      <PathSoFar />
      <BehindTheWork />
      <div className="mt-32 lg:mt-48">
        <ContactCta {...about.contact} />
      </div>
    </>
  );
}
