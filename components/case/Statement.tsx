"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { label as labelCls, split, wrap } from "./layout";

// "The brief", "My approach": a short label pinned on the left while a large
// paragraph scrolls past on the right. Its words light up one after another
// as the paragraph moves up the screen, so it reads at the pace you scroll.

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return <motion.span style={{ opacity }}>{children}</motion.span>;
}

export default function Statement({ label, text, children }: { label: string; text: string; children?: ReactNode }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 88%", "end 50%"] });
  const words = text.split(" ");

  return (
    <section className={`${wrap} mt-28 lg:mt-40`}>
      <div className={split}>
        <div>
          <h2 className={`${labelCls} lg:sticky lg:top-28`}>{label}</h2>
        </div>
        <div>
          <p
            ref={ref}
            className="max-w-[31ch] font-heading text-[clamp(1.55rem,2.75vw,2.75rem)] font-medium leading-[1.13] tracking-[-0.03em] text-ink"
          >
            {reduce
              ? text
              : words.map((w, i) => (
                  <span key={i}>
                    <Word progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
                      {w}
                    </Word>
                    {i < words.length - 1 && " "}
                  </span>
                ))}
          </p>
          {children}
        </div>
      </div>
    </section>
  );
}
