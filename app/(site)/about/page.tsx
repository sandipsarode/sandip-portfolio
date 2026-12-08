import type { Metadata } from "next";
import Image from "next/image";
import ContactSection from "@/components/ContactSection";
import SectionHeading from "@/components/SectionHeading";
import DownloadCvButton from "@/components/ui/DownloadCvButton";
import RollText from "@/components/ui/RollText";
import { education, experience, site, skills } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.name}, ${site.role} in Pune.`,
};

export default function AboutPage() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_1.4fr] lg:items-start">
        <div className="relative aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[2rem] border border-line">
          <Image src={site.photo} alt={`Portrait of ${site.name}`} fill sizes="(min-width: 1024px) 400px, 90vw" className="object-cover" />
        </div>
        <div>
          <SectionHeading eyebrow="About" title="An analyst who designs, and a designer who ships" />
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-muted">
            <p>
              I&apos;m {site.name}, an {site.role} in Pune. I started as a developer, moved into UI/UX, and now
              work where business analysis and design meet: understanding how people actually work, writing it down
              clearly, and turning it into screens they can use.
            </p>
            <p>
              On the MEDA grievance portal I ran on-site workshops with government officers, wrote the BRD with 37
              tracked change requests, designed the flows and screens, and saw it through 162 UAT cases to a statewide
              launch. On Siemens Energy&apos;s panel testing platform I mapped a nine-stage lifecycle into 20 screens
              on the Siemens design guidelines, then built the frontend myself.
            </p>
            <p>
              Because I can build what I design, my designs are grounded in what is feasible, and my handoffs are ones
              developers can work from.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <DownloadCvButton />
            <a href={site.linkedin} target="_blank" rel="noreferrer" className="group/roll btn-glow inline-flex rounded-full border border-line px-5 py-3 text-sm font-medium [--glow-alpha:0.3] hover:border-fg">
              <RollText>LinkedIn ↗</RollText>
            </a>
          </div>
        </div>
      </section>

      <section className="border-t border-line-soft">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-3">
          <div>
            <h2 className="text-xl font-semibold">Experience</h2>
            <ol className="mt-6 space-y-6">
              {experience.map((e) => (
                <li key={e.company}>
                  <p className="font-medium">{e.role}</p>
                  <p className="text-sm text-muted">{e.company}</p>
                  <p className="font-mono text-xs text-dim">{e.period}</p>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="text-xl font-semibold">Education</h2>
            <p className="mt-6 font-medium">{education.degree}</p>
            <p className="text-sm text-muted">{education.school}</p>
            <p className="font-mono text-xs text-dim">
              {education.period} · CGPA {education.cgpa}
            </p>
            <h3 className="mt-8 font-medium">Certifications</h3>
            <ul className="mt-3 space-y-1.5 text-sm text-muted">
              {education.certifications.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <h3 className="mt-8 font-medium">Languages</h3>
            <p className="mt-3 text-sm text-muted">{education.languages.join(", ")}</p>
          </div>
          <div>
            <h2 className="text-xl font-semibold">Tools</h2>
            <ul className="mt-6 flex flex-wrap gap-2">
              {["Figma", "Jira", "Excel", ...(skills.find((g) => g.group === "Technical")?.items ?? [])].map((t) => (
                <li key={t} className="rounded-full border border-line px-3 py-1 text-sm text-muted">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <ContactSection />
    </>
  );
}
