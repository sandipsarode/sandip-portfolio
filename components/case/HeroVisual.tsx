"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { Laptop, Phone, Tablet, grain } from "@/components/home/DeviceShowcase";
import type { Showcase } from "@/content/work";

// The big picture under the title: the project's own colours with its real
// screens on a laptop and a phone or tablet. As it scrolls up, the card opens
// out from the page margins to nearly full width and the devices rise.
export default function HeroVisual({ visual }: { visual: Showcase["visual"] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const inset = useTransform(scrollYProgress, [0.35, 1], reduce ? ["0%", "0%"] : ["4.5%", "0%"]);
  const clip = useTransform(inset, (v) => `inset(0 ${v} round 1.75rem)`);
  const { scrollYProgress: pass } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rise = useTransform(pass, [0, 1], reduce ? [0, 0] : [60, -60]);
  const riseBack = useTransform(pass, [0, 1], reduce ? [0, 0] : [110, -90]);
  const isPhone = visual.second.device === "phone";

  return (
    <div ref={ref} className="mt-12 px-2 sm:px-4 lg:mt-16 lg:px-5">
      <motion.div
        className="relative aspect-square overflow-hidden rounded-[1.25rem] sm:aspect-[16/10] lg:aspect-[16/8.2]"
        style={{ background: visual.bg, clipPath: clip }}
      >
        <div className="absolute inset-0 opacity-[0.08] mix-blend-overlay" style={{ backgroundImage: grain }} />
        {/* Soft light behind the laptop */}
        <div
          className="absolute left-1/2 top-[18%] h-[70%] w-[60%] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
          style={{ background: visual.accent }}
        />

        <motion.div
          style={{ y: rise }}
          className="absolute bottom-[22%] left-1/2 w-[76%] -translate-x-[54%] sm:bottom-[10%] sm:w-[62%] lg:w-[54%]"
        >
          <Laptop {...visual.main} sizes="(min-width: 1024px) 55vw, 90vw" preload />
          <motion.div
            style={{ y: riseBack }}
            className={`absolute ${isPhone ? "-bottom-[10%] -right-[16%] w-[22%]" : "-bottom-[12%] -right-[14%] w-[34%] sm:-right-[26%] sm:w-[42%]"}`}
          >
            {isPhone ? (
              <Phone {...visual.second} sizes="(min-width: 1024px) 13vw, 22vw" loading="eager" />
            ) : (
              <Tablet {...visual.second} sizes="(min-width: 1024px) 24vw, 40vw" loading="eager" />
            )}
          </motion.div>
        </motion.div>

        <ul className="absolute bottom-4 left-4 flex flex-wrap gap-1.5 sm:bottom-6 sm:left-6">
          {visual.chips.map((c) => (
            <li
              key={c}
              className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[12px] font-medium text-white/85 backdrop-blur-md"
            >
              {c}
            </li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
}
