"use client";

import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react";
import ProjectStack, { projects } from "@/components/home/ProjectStack";
import RevealLine from "@/components/home/RevealLine";
import RollText from "@/components/ui/RollText";

// Home, section 3: the heading, then the projects as big stacking cards
// (components/home/ProjectStack.tsx, shared with /work).

const pad = (n: number) => String(n).padStart(2, "0");

export default function WorkStack() {
  return (
    <section
      aria-labelledby="work-heading"
      className="relative bg-fg px-2 pb-24 pt-6 sm:px-4 lg:px-[2.5%] lg:pb-32 lg:pt-10"
    >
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
            Three live platforms, from the first workshop to go-live. Requirements, design and frontend by me.
          </p>
          <Link
            href="/work"
            className="tap group/roll mt-3 inline-flex items-center gap-1.5 border-b-2 border-ink/80 pb-0.5 font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
          >
            <RollText>All work</RollText>
            <ArrowRight size={15} weight="bold" aria-hidden />
          </Link>
        </div>
      </div>

      <ProjectStack />
    </section>
  );
}
