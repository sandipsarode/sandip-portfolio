"use client";

import { createRef, useMemo } from "react";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react";
import ProjectCard from "@/components/home/ProjectCard";
import RevealLine from "@/components/home/RevealLine";
import RollText from "@/components/ui/RollText";
import { caseStudies } from "@/content/work";

// Home, section 3: the projects as big cards that stack while scrolling. Each
// card pins under the menu; the next one slides up over it and the covered
// card shrinks back a little. A project appears here once it has a
// `showcase` block in content/work.ts.

const projects = caseStudies.filter((c) => c.showcase);
const pad = (n: number) => String(n).padStart(2, "0");

export default function WorkStack() {
  // Each card watches the card after it, to know when it is being covered.
  const refs = useMemo(() => projects.map(() => createRef<HTMLDivElement>()), []);

  return (
    <section aria-labelledby="work-heading" className="relative bg-fg px-2 pb-24 pt-6 sm:px-4 lg:px-[2.5%] lg:pb-32 lg:pt-10">
      <div className="mb-10 flex flex-col gap-6 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
        <h2
          id="work-heading"
          className="font-heading text-[clamp(2.4rem,5.3vw,6.25rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-ink"
        >
          <RevealLine
            text="Work that shipped"
            after={
              <sup className="relative -top-[0.1em] ml-[0.12em] align-super font-mono text-[0.26em] font-normal tracking-normal text-ink/55">
                ({pad(projects.length)})
              </sup>
            }
          />
        </h2>
        <div className="max-w-[36ch] lg:pb-3 lg:text-right">
          <p className="leading-relaxed text-ink/70">
            Two live platforms, from the first workshop to go-live. Each one written, designed and built by me.
          </p>
          <Link
            href="/work"
            className="group/roll mt-3 inline-flex items-center gap-1.5 border-b-2 border-ink/80 pb-0.5 font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
          >
            <RollText>All work</RollText>
            <ArrowRight size={15} weight="bold" aria-hidden />
          </Link>
        </div>
      </div>

      <div>
        {projects.map((p, i) => (
          <div
            key={p.slug}
            ref={refs[i]}
            className={`lg:sticky ${i < projects.length - 1 ? "mb-6 lg:mb-[10vh]" : ""}`}
            // Each pinned card sits a little lower, so a strip of the card
            // under it stays visible.
            style={{ top: `calc(84px + ${i * 16}px)` }}
          >
            <ProjectCard
              study={p}
              index={i}
              total={projects.length}
              coveredBy={i < projects.length - 1 ? refs[i + 1] : undefined}
              pinTop={84 + (i + 1) * 16}
            />
          </div>
        ))}
        {/* Runway so the last card settles on the stack before it all scrolls
            away (sticky ignores the parent's padding, so it's an element). */}
        <div aria-hidden className="hidden h-[16vh] lg:block" />
      </div>
    </section>
  );
}
