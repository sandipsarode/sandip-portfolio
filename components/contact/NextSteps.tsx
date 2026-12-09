"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import RevealLine from "@/components/home/RevealLine";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { contactPage } from "@/content/site";
import { mono, wrap } from "@/components/case/layout";

// "What happens next": a photo on the left, and on the right three steps on a
// vertical line that fills as you scroll; each dot lights up as the line
// reaches it.
export default function NextSteps() {
  const { next } = contactPage;
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 55%"],
  });
  const fill = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [0, 1]);
  const [reached, setReached] = useState(0);
  const n = next.steps.length;
  // Step i's dot sits at the top of its row; it lights once the line passes.
  useMotionValueEvent(scrollYProgress, "change", (v) => setReached(Math.min(n, Math.floor(v * n + 0.15) + 1)));
  const lit = (i: number) => reduce || i < reached;

  return (
    <section className={`${wrap} mt-32 lg:mt-48`} aria-labelledby="next-heading">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-20">
        <div className="order-2 lg:order-1 lg:sticky lg:top-28 lg:self-start">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-[#e9e1d4] lg:aspect-[4/5]">
            <Image
              src={next.photo.src}
              alt={next.photo.alt}
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 40vw, 92vw"
              className="object-cover object-[45%_50%]"
            />
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <h2
            id="next-heading"
            className="font-heading text-[clamp(2.6rem,5.2vw,5.6rem)] font-semibold leading-[0.95] tracking-[-0.05em] text-ink"
          >
            <RevealLine text={next.heading} />
          </h2>

          <ol ref={ref} className="relative mt-12 lg:mt-16">
            {/* The track and its filled part */}
            <span aria-hidden className="absolute bottom-3 left-[5px] top-3 w-px bg-ink/15" />
            <motion.span
              aria-hidden
              style={{ scaleY: fill }}
              className="absolute bottom-3 left-[5px] top-3 w-px origin-top bg-accent"
            />
            {next.steps.map((s, i) => (
              <li key={s.title} className="relative pb-12 pl-10 last:pb-0 lg:pb-16">
                <span
                  aria-hidden
                  className={`absolute left-0 top-1.5 size-[11px] rounded-full border-2 transition-colors duration-300 ${
                    lit(i) ? "border-accent bg-accent shadow-[0_0_0_5px_rgb(51_171_156/0.18)]" : "border-ink/25 bg-fg"
                  }`}
                />
                <p className={mono}>{s.when}</p>
                <h3 className="mt-2 font-heading text-[clamp(1.6rem,2.6vw,2.4rem)] font-semibold leading-tight tracking-[-0.035em] text-ink">
                  {s.title}
                </h3>
                <p className="mt-3 max-w-[46ch] leading-relaxed text-ink/65">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
