"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import RevealLine from "@/components/home/RevealLine";
import RollText from "@/components/ui/RollText";
import { useMediaQuery, useReducedMotion } from "@/lib/use-reduced-motion";
import { about } from "@/content/site";
import { mono, wrap } from "@/components/case/layout";

// "Behind the work": three photos of how a project runs, at staggered heights.
// Each drifts at its own rate as the row scrolls past, so they separate a
// little in depth (large screens only).

const layout = [
  { aspect: "aspect-[4/3]", offset: "", drift: [30, -30] },
  { aspect: "aspect-[4/5]", offset: "lg:mt-28", drift: [90, -70] },
  { aspect: "aspect-[4/3]", offset: "lg:mt-8", drift: [50, -50] },
] as const;

export default function BehindTheWork() {
  const { behind } = about;
  const ref = useRef<HTMLDivElement>(null);
  // Only in the three-column row: stacked photos would drift into each other.
  const reduce = useReducedMotion();
  const wide = useMediaQuery("(min-width: 1024px)");
  const still = reduce || !wide;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y0 = useTransform(scrollYProgress, [0, 1], still ? [0, 0] : [...layout[0].drift]);
  const y1 = useTransform(scrollYProgress, [0, 1], still ? [0, 0] : [...layout[1].drift]);
  const y2 = useTransform(scrollYProgress, [0, 1], still ? [0, 0] : [...layout[2].drift]);
  const ys = [y0, y1, y2];

  return (
    <section className={`${wrap} mt-32 lg:mt-48`} aria-labelledby="behind-heading">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <h2
          id="behind-heading"
          className="font-heading text-[clamp(2.6rem,6vw,6.25rem)] font-semibold leading-[0.95] tracking-[-0.05em] text-ink"
        >
          <RevealLine text={behind.heading} />
        </h2>
        <div className="flex flex-col gap-3 lg:items-end lg:pb-2 lg:text-right">
          <p className="max-w-[30ch] text-ink/60">{behind.note}</p>
          <Link
            href={behind.link.href}
            className="tap group/roll self-start border-b border-ink pb-0.5 text-[14px] font-semibold text-ink lg:self-end"
          >
            <RollText>{behind.link.label}</RollText>
          </Link>
        </div>
      </div>

      <div ref={ref} className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-5">
        {behind.photos.map((p, i) => (
          <motion.figure key={p.caption} style={{ y: ys[i] }} className={`${layout[i].offset} ${i === 2 ? "sm:col-span-2 lg:col-span-1" : ""}`}>
            <div className={`relative ${layout[i].aspect} overflow-hidden rounded-[1.25rem] bg-[#e9e1d4]`}>
              <Image
                src={p.src}
                alt={p.alt}
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 92vw"
                className="object-cover"
              />
            </div>
            <figcaption className={`${mono} mt-3 normal-case tracking-[0.02em]`}>{p.caption}</figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
