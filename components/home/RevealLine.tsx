"use client";

import { Fragment, type ReactNode } from "react";
import { motion, type Variants } from "motion/react";
import { EASE } from "@/components/hero/intro";

// A line of a big headline that reveals word by word as it scrolls in: each
// word rises out of its own mask. Used by the statement and Work headings.

const line: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.035 } } };
const word: Variants = {
  hidden: { y: "115%" },
  show: { y: "0%", transition: { duration: 0.9, ease: EASE } },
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
  return (
    <motion.span
      className={`block ${className}`}
      variants={line}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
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
