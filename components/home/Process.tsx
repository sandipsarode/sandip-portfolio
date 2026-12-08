"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import RevealLine from "@/components/home/RevealLine";
import { EASE } from "@/components/hero/intro";
import { process, type ProcessStep } from "@/content/site";

// Home, section 5: how a project runs, as a 2×2 grid. Row one is wide-narrow,
// row two narrow-wide. Each card: step and what you get on top, the title and
// a short line at the bottom. Screen cards show a project screen in a frame
// that fades into the card; photo cards fill the card. Both ease the picture
// in as they scroll through.

const looks = {
  ink: "bg-ink text-fg",
  white: "border border-ink/10 bg-white text-ink",
  screen: "bg-ink-2 text-fg",
  photo: "bg-ink-2 text-fg",
};

function Card({ s, index, span }: { s: ProcessStep; index: number; span: string }) {
  const ref = useRef<HTMLLIElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1.1, 1]);
  const light = s.look === "white";

  return (
    <motion.li
      ref={ref}
      className={`relative isolate flex min-h-[clamp(320px,46svh,460px)] flex-col justify-between overflow-hidden rounded-[1.5rem] p-6 sm:p-7 lg:p-8 ${span} ${looks[s.look]}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.8, delay: (index % 2) * 0.08, ease: EASE }}
    >
      {s.look === "screen" && s.image && (
        <>
          <div aria-hidden className="absolute inset-0 -z-30" style={{ background: s.bg }} />
          {/* The frame bleeds off the top-right and fades out before the text */}
          <div
            aria-hidden
            className="absolute -right-[6%] bottom-0 top-[16%] -z-20 w-[72%] [mask-image:linear-gradient(to_bottom,black_15%,transparent_55%)] sm:w-[62%]"
          >
            <motion.div
              className="origin-top-left overflow-hidden rounded-xl bg-white/10 p-1 shadow-[0_30px_60px_-10px_rgba(0,0,0,0.6)] ring-1 ring-white/20"
              style={{ scale }}
            >
              <Image
                src={s.image.src}
                alt=""
                width={1440}
                height={900}
                sizes="(min-width: 1024px) 40vw, 80vw"
                className="h-auto w-full rounded-lg"
              />
            </motion.div>
          </div>
        </>
      )}
      {s.look === "photo" && s.image && (
        <>
          <motion.div aria-hidden className="absolute inset-0 -z-20 origin-top" style={{ scale }}>
            <Image src={s.image.src} alt="" fill sizes="(min-width: 1024px) 56vw, 100vw" className="object-cover object-top" />
          </motion.div>
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/95 via-ink/55 to-ink/10" />
        </>
      )}

      <div className={`flex items-start justify-between gap-4 font-mono text-[12px] uppercase tracking-[0.12em] ${light ? "text-ink/55" : "text-fg/70"}`}>
        <span>{s.step}</span>
        <span className="text-right">{s.gets}</span>
      </div>

      <div className="mt-16">
        <h3 className="font-heading text-[clamp(2.5rem,4.2vw,4.25rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
          {s.title}
        </h3>
        <p className={`mt-3 max-w-[44ch] leading-relaxed ${light ? "text-ink/70" : "text-fg/80"}`}>{s.text}</p>
        {s.image && <span className="sr-only">Background: {s.image.alt}</span>}
      </div>
    </motion.li>
  );
}

export default function Process() {
  return (
    <section id="process" aria-labelledby="process-heading" className="relative scroll-mt-24 bg-fg px-2 pb-24 pt-10 sm:px-4 lg:px-[2.5%] lg:pb-32">
      <div className="mb-10 flex flex-col gap-6 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
        <h2
          id="process-heading"
          className="font-heading text-[clamp(2.4rem,5.3vw,6.25rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-ink"
        >
          <RevealLine text={process.heading} />
        </h2>
        <p className="max-w-[38ch] leading-relaxed text-ink/70 lg:pb-3 lg:text-right">{process.note}</p>
      </div>

      {/* 23 columns: 13 + 10 on the first row, 10 + 13 on the second (1.3 : 1) */}
      <ol className="grid gap-3 lg:grid-cols-23">
        {process.steps.map((s, i) => (
          <Card key={s.title} s={s} index={i} span={i === 0 || i === 3 ? "lg:col-span-13" : "lg:col-span-10"} />
        ))}
      </ol>
    </section>
  );
}
