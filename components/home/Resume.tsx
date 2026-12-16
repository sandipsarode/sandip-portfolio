"use client";

import { motion } from "motion/react";
import RevealLine from "@/components/home/RevealLine";
import ToolIcon from "@/components/home/ToolIcon";
import DownloadCvButton from "@/components/ui/DownloadCvButton";
import RollText from "@/components/ui/RollText";
import { EASE } from "@/components/hero/intro";
import { education, experience, resume, site, tools } from "@/content/site";

// Home: the résumé in short. Left, a dark card with the one-line pitch and the
// CV buttons (it stays put while the list scrolls); right, a ruled list of
// roles, education and tools, built from the same data as the About page.

const rows = [
  ...experience.map((e, i) => ({
    label: resume.labels[i] ?? "Earlier",
    title: `${e.role}, ${e.company.replace(/, Pune$/, "")}`,
    line: e.short,
    years: e.period,
  })),
  {
    label: "Education",
    title: education.degree,
    line: `${education.school} · CGPA ${education.cgpa}`,
    years: education.period,
  },
];

const rise = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "0px 0px -8% 0px" },
};

export default function Resume() {
  return (
    <section aria-labelledby="resume-heading" className="relative bg-fg px-2 pb-24 pt-10 sm:px-4 lg:px-[2.5%] lg:pb-32">
      <div className="mb-10 flex flex-col gap-6 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
        <h2
          id="resume-heading"
          className="font-heading text-[clamp(2.4rem,5.3vw,6.25rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-ink"
        >
          <RevealLine text={resume.heading} />
        </h2>
        <p className="max-w-[34ch] leading-relaxed text-ink/70 lg:pb-3 lg:text-right">{resume.note}</p>
      </div>

      <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-12">
        {/* The pitch card */}
        <motion.div
          {...rise}
          transition={{ duration: 0.8, ease: EASE }}
          className="flex flex-col rounded-[1.75rem] bg-ink p-7 text-fg sm:p-9 lg:sticky lg:top-[100px] lg:min-h-[440px] lg:self-start lg:p-10"
        >
          <p className="font-mono text-[12.5px] text-fg/55">{site.name}</p>
          <p className="mt-4 font-heading text-[clamp(1.85rem,2.6vw,2.6rem)] font-semibold leading-[1.08] tracking-[-0.03em]">
            {resume.statement}
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-6 lg:mt-auto lg:pt-10">
            <DownloadCvButton />
            <a
              href={site.cv}
              target="_blank"
              rel="noreferrer"
              className="tap group/roll inline-flex border-b border-fg/70 pb-0.5 text-[15px] font-medium transition-colors hover:border-highlight hover:text-highlight"
            >
              <RollText>View in browser</RollText>
            </a>
          </div>
          <p className="mt-8 font-mono text-[12px] text-fg/50">
            PDF · {site.cvPages} pages · {site.location}
          </p>
        </motion.div>

        {/* The list */}
        <ul className="border-t border-ink/80">
          {rows.map((r, i) => (
            <motion.li
              key={r.title}
              {...rise}
              transition={{ duration: 0.7, delay: i * 0.06, ease: EASE }}
              className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-6 gap-y-1 border-b border-ink/12 py-6 sm:grid-cols-[7rem_minmax(0,1fr)_auto]"
            >
              {/* Phones: label and years share the first line, the title runs
                  full width below. From sm: label | title | years. */}
              <span className="col-start-1 row-start-1 font-mono text-[12px] text-ink/50 sm:pt-1.5">{r.label}</span>
              <h3 className="col-span-2 row-start-2 text-[19px] font-semibold tracking-[-0.01em] text-ink sm:col-span-1 sm:col-start-2 sm:row-start-1">
                {r.title}
              </h3>
              <span className="col-start-2 row-start-1 whitespace-nowrap text-right font-mono text-[12px] text-ink/55 sm:col-start-3 sm:pt-1.5">
                {r.years}
              </span>
              <p className="col-span-2 max-w-[58ch] leading-relaxed text-ink/65 sm:col-span-1 sm:col-start-2">{r.line}</p>
            </motion.li>
          ))}
          <motion.li
            {...rise}
            transition={{ duration: 0.7, delay: rows.length * 0.06, ease: EASE }}
            className="grid gap-x-6 gap-y-3 border-b border-ink/12 py-6 sm:grid-cols-[7rem_minmax(0,1fr)]"
          >
            <span className="font-mono text-[12px] text-ink/50 sm:pt-2">Tools</span>
            <ul className="flex flex-wrap gap-2" aria-label="Tools">
              {tools.map((t) => (
                <li
                  key={t.name}
                  className="flex items-center gap-2 rounded-full border border-ink/12 bg-white/70 py-1.5 pl-3 pr-3.5 text-[14px] font-medium text-ink"
                >
                  <ToolIcon name={t.icon} size={15} />
                  {t.name}
                </li>
              ))}
            </ul>
          </motion.li>
        </ul>
      </div>
    </section>
  );
}
