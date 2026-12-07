import type { Metadata } from "next";
import CaseCard from "@/components/CaseCard";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { caseStudies } from "@/content/work";

export const metadata: Metadata = {
  title: "Work",
  description: "Case studies in business analysis and UX design: MEDA grievance portal, Siemens Energy panel testing, and a pharma pricing concept.",
};

export default function WorkPage() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <SectionHeading
        eyebrow="Work"
        title="Case studies"
        intro="Research, requirements, flows, decisions, screens and delivery, for each project."
      />
      <div className="mt-12 space-y-6">
        {caseStudies.map((study) => (
          <Reveal key={study.slug}>
            <CaseCard study={study} total={caseStudies.length} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
