import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import ContactCta from "@/components/home/ContactCta";
import ProjectStack from "@/components/home/ProjectStack";
import WorkIntro from "@/components/work/WorkIntro";

export const metadata: Metadata = pageMeta({
  title: "Work",
  description: "Case studies in business analysis, UX design and frontend: the MEDA grievance portal, Siemens Energy's Intelligent FAT and SpeedIn Attendance.",
  path: "/work",
});

// Work: the headline and a few numbers, every project as a stacking card (the
// same cards as on home), then the contact card.
export default function WorkPage() {
  return (
    <>
      <WorkIntro />
      <section aria-label="Projects" className="mt-16 px-2 sm:px-4 lg:mt-24 lg:px-[2.5%]">
        <ProjectStack />
      </section>
      <div className="mt-24 lg:mt-32">
        <ContactCta />
      </div>
    </>
  );
}
