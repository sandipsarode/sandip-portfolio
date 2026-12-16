"use client";

import { motion } from "motion/react";
import ImageTrail from "@/components/home/ImageTrail";
import RevealLine from "@/components/home/RevealLine";
import ToolChips from "@/components/home/ToolChips";
import { fadeUp, reveal } from "@/lib/motion";
import { intro } from "@/content/site";

// Home, section 2: a big statement that reveals line by line as it scrolls
// in, a pointer trail of project screens over it, tool chips, and three short
// columns. The headline uses mix-blend-difference: its colours are chosen so
// that on the cream page they render as ink (#e5ccb8 → #10232b) and slate grey
// (#8a7563 → #6b7a80), while over a screen the letters show it inverted.

export default function IntroStatement() {
  return (
    <section
      aria-labelledby="intro-heading"
      className="relative isolate bg-fg px-2 pb-20 pt-[16vh] sm:px-4 lg:px-[2.5%] lg:pb-28 lg:pt-[20vh]"
    >
      <ImageTrail images={intro.trail}>
        <h2
          id="intro-heading"
          className="relative z-10 max-w-[18ch] font-heading text-[clamp(2.4rem,5.3vw,6.25rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-[#e5ccb8] mix-blend-difference sm:max-w-none"
        >
          {intro.lines.map((l) => (
            <RevealLine key={l} text={l} />
          ))}
          <RevealLine text={intro.greyLine} className="text-[#8a7563]" />
        </h2>
      </ImageTrail>

      <motion.div className="mt-10 lg:mt-12" {...fadeUp} transition={reveal(0.15)}>
        <ToolChips />
      </motion.div>

      <motion.div
        className="mt-20 grid border-t border-ink/80 sm:grid-cols-3 lg:mt-28"
        {...fadeUp}
        transition={reveal(0.05)}
      >
        {intro.columns.map((c, i) => (
          <div
            key={c.title}
            className={`py-6 sm:pr-8 ${i > 0 ? "border-t border-ink/15 sm:border-l sm:border-t-0 sm:pl-7" : ""}`}
          >
            <h3 className="font-heading text-xl font-semibold tracking-tight text-ink lg:text-2xl">{c.title}</h3>
            <p className="mt-3 max-w-[38ch] leading-relaxed text-ink/70">{c.text}</p>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
