"use client";

import { createRef, useMemo } from "react";
import ProjectCard from "@/components/home/ProjectCard";
import { caseStudies } from "@/content/work";

// The projects as big cards that stack while scrolling (home and /work). Each
// card pins under the menu; the next one slides up over it and the covered
// card shrinks back a little. A project appears here once it has a
// `showcase` block in content/work.ts.

export const projects = caseStudies.filter((c) => c.showcase);

export default function ProjectStack() {
  // Each card watches the card after it, to know when it is being covered.
  const refs = useMemo(() => projects.map(() => createRef<HTMLDivElement>()), []);

  return (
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
  );
}
