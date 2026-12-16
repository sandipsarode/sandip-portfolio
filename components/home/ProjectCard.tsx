"use client";

import { useRef, type RefObject } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import DeviceShowcase from "@/components/home/DeviceShowcase";
import ArrowPillButton from "@/components/ui/ArrowPillButton";
import type { CaseStudy } from "@/content/work";

// One project in the Work stack. Left: number, name, what it is, what I did,
// tags, and the screen count with the case study button. Right: the project's
// branded panel with device mockups. While the next card slides over it, this
// one scales back and a cream veil fades it, so the new card reads as on top.

const pad = (n: number) => String(n).padStart(2, "0");

export default function ProjectCard({
  study,
  index,
  total,
  coveredBy,
  pinTop,
}: {
  study: CaseStudy;
  index: number;
  total: number;
  coveredBy?: RefObject<HTMLDivElement | null>;
  pinTop: number;
}) {
  const s = study.showcase!;
  const href = `/work/${study.slug}`;
  const reduce = useReducedMotion();
  const fallback = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: coveredBy ?? fallback,
    offset: ["start end", `start ${pinTop}px`],
  });
  const active = !!coveredBy && !reduce;
  const scale = useTransform(scrollYProgress, [0, 1], active ? [1, 0.94] : [1, 1]);
  const veil = useTransform(scrollYProgress, [0, 1], active ? [0, 0.55] : [0, 0]);

  return (
    <motion.article
      ref={fallback}
      style={{ scale }}
      className="relative grid origin-top overflow-hidden rounded-[1.5rem] border border-ink/10 bg-[#fbf8f2] shadow-[0_30px_60px_-30px_rgba(16,35,43,0.35)] sm:rounded-[2rem] lg:h-[min(calc(100svh-120px),680px)] lg:min-h-[540px] lg:grid-cols-[0.86fr_1.14fr] xl:grid-cols-[0.8fr_1.2fr]"
    >
      <div className="order-2 flex flex-col p-6 sm:p-8 lg:order-1 lg:p-9 xl:p-11">
        <div className="flex items-center justify-between font-mono text-[11.5px] uppercase tracking-[0.14em] text-ink/55">
          <span>
            {pad(index + 1)} / {pad(total)}
          </span>
          <span className="flex items-center gap-2">
            <span aria-hidden className="size-1.5 rounded-full bg-accent" />
            {s.label}
          </span>
        </div>

        <h3 className="mt-8 font-heading text-[clamp(2.25rem,3.9vw,4.1rem)] font-semibold leading-[0.95] tracking-[-0.04em] text-ink lg:mt-8 xl:mt-12">
          <Link href={href} data-sheet prefetch className="transition-colors hover:text-accent">
            {s.name}
          </Link>
        </h3>
        <p className="mt-3 font-mono text-[12px] uppercase tracking-[0.08em] text-ink/55">{s.subtitle}</p>
        <p className="mt-4 max-w-[48ch] text-[15px] lg:mb-6 xl:mt-5 leading-relaxed text-ink/75 xl:text-base">{s.blurb}</p>

        <ul className="mt-5 flex flex-wrap gap-1.5 lg:[@media(max-height:760px)]:hidden" aria-label="Skills">
          {s.tags.map((t) => (
            <li key={t} className="rounded-full border border-ink/12 bg-white/70 px-3 py-1 text-[13px] font-medium text-ink/80">
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-wrap items-end justify-between gap-5 border-t border-ink/12 pt-6 lg:mt-auto">
          <p className="flex items-end gap-3">
            <span className="font-heading text-[clamp(2.75rem,4vw,4rem)] font-semibold leading-[0.8] tracking-[-0.04em] text-coral">
              {s.stat.value}
            </span>
            <span className="max-w-[16ch] pb-0.5 font-mono text-[11px] uppercase leading-snug tracking-[0.1em] text-ink/55">
              {s.stat.label}
            </span>
          </p>
          <ArrowPillButton href={href} label="View case study" arrow="right" tone="ink" sheet />
        </div>
      </div>

      <div className="order-1 p-2.5 sm:p-3 lg:order-2">
        <DeviceShowcase href={href} name={s.name} visual={s.visual} />
      </div>

      {/* Fades the card back while the next one covers it */}
      <motion.div aria-hidden style={{ opacity: veil }} className="pointer-events-none absolute inset-0 bg-fg" />
    </motion.article>
  );
}
