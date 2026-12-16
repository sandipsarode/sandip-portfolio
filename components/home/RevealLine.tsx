"use client";

import { Fragment, useRef, type ReactNode } from "react";
import { motion, useInView, type Variants } from "motion/react";
import { EASE } from "@/components/hero/intro";
import { revealViewport } from "@/lib/motion";
import { useSiteReady } from "@/lib/site-ready";

// A line of a big headline that reveals word by word as it scrolls in: each
// word rises out of its own mask. Used by the statement and Work headings.

const line: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.035 } } };
const word: Variants = {
  hidden: { y: "115%" },
  show: { y: "0%", transition: { duration: 0.75, ease: EASE } },
};

export default function RevealLine({
  text,
  className = "",
  after,
}: {
  text: string;
  className?: string;
  after?: ReactNode; // rendered after the last word, e.g. a superscript count
}) {
  const words = text.split(" ");
  // Reveals once in view, but not before the first-load skeleton has gone,
  // so a heading at the top of a page animates in front of the visitor.
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, revealViewport);
  const ready = useSiteReady();
  return (
    <motion.span
      className={`block ${className}`}
      ref={ref}
      variants={line}
      initial="hidden"
      animate={inView && ready ? "show" : "hidden"}
    >
      {words.map((w, i) => (
        // Padding keeps descenders unclipped; spaces sit outside the masks.
        <Fragment key={i}>
          <span className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-top">
            <motion.span className="inline-block" variants={word}>
              {w}
            </motion.span>
          </span>
          {i < words.length - 1 && " "}
        </Fragment>
      ))}
      {after}
    </motion.span>
  );
}
