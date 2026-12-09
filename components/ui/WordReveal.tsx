"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue, type UseScrollOptions } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";

// Text whose words light up one after another as it moves up the screen, so
// it reads at the pace you scroll. Used by the case-study statements and the
// About principles. With reduced motion the text is shown solid.

function Word({ children, progress, range, from }: { children: string; progress: MotionValue<number>; range: [number, number]; from: number }) {
  const opacity = useTransform(progress, range, [from, 1]);
  return <motion.span style={{ opacity }}>{children}</motion.span>;
}

export default function WordReveal({
  text,
  className = "",
  offset = ["start 88%", "end 50%"],
  from = 0.16,
}: {
  text: string;
  className?: string;
  offset?: UseScrollOptions["offset"];
  from?: number; // opacity of a word before it lights up
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset });
  const words = text.split(" ");

  return (
    <span ref={ref} className={className}>
      {reduce
        ? text
        : words.map((w, i) => (
            <span key={i}>
              <Word progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} from={from}>
                {w}
              </Word>
              {i < words.length - 1 && " "}
            </span>
          ))}
    </span>
  );
}
