import Footer from "@/components/Footer";
import PortraitHero from "@/components/hero/PortraitHero";
import ContactCta from "@/components/home/ContactCta";
import IntroStatement from "@/components/home/IntroStatement";
import Process from "@/components/home/Process";
import Resume from "@/components/home/Resume";
import Services from "@/components/home/Services";
import StickyNav from "@/components/home/StickyNav";
import WorkStack from "@/components/home/WorkStack";
import JsonLd from "@/components/JsonLd";
import { getImageSize } from "@/lib/image-size";
import { homeLd, pageMeta } from "@/lib/seo";
import { site } from "@/content/site";
import type { Metadata } from "next";

export const metadata: Metadata = pageMeta({ description: site.description, path: "/" });

// Home: the framed hero (3D portrait + giant name), then the statement
// section, the Work stack, services, process, résumé, contact and the footer. More sections come back step by step; their text is in
// content/site.ts. The sticky menu appears once the hero scrolls away.
export default async function Home() {
  const portrait = await getImageSize(site.portrait);

  return (
    <>
      <JsonLd data={homeLd()} />
      <main id="main" className="min-h-svh bg-fg p-3 sm:p-4 lg:p-5">
        <StickyNav />
        <PortraitHero portrait={portrait} />
        <IntroStatement />
        <WorkStack />
        <Services />
        <Process />
        <Resume />
        <ContactCta />
      </main>
      {/* Outside main's padding, so the footer runs edge to edge; the cream
          backing shows behind its rounded top corners */}
      <div className="bg-fg">
        <Footer />
      </div>
    </>
  );
}
