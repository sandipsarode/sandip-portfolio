"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useMediaQuery, useReducedMotion } from "@/lib/use-reduced-motion";
import { about } from "@/content/site";
import { mono } from "@/components/case/layout";

// The desk photo under the headline. On large screens it starts in the right
// two thirds, beside a few facts, and opens out to the full width as it
// scrolls up; on small screens it grows in from the margins. The photo
// itself settles from a slight zoom.
export default function HeroPhoto() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const wide = useMediaQuery("(min-width: 1024px)");
  const { photo, meta } = about.hero;

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "start 12%"] });
  // With reduced motion it stays put: beside the facts on large screens.
  const left = useTransform(scrollYProgress, [0, 1], wide ? (reduce ? [34, 34] : [34, 0]) : reduce ? [0, 0] : [4.5, 0]);
  const right = useTransform(scrollYProgress, [0, 1], reduce || wide ? [0, 0] : [4.5, 0]);
  const clipPath = useTransform([left, right], ([l, r]) => `inset(0 ${r}% 0 ${l}% round 1.5rem)`);
  const scale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1.1, 1]);
  const metaFade = useTransform(scrollYProgress, [0.25, 0.75], reduce ? [1, 1] : [1, 0]);

  return (
    <div ref={ref} className="relative mt-14 px-2 sm:px-4 lg:mt-16 lg:px-5">
      {/* Facts beside the photo: in the space the photo opens into on large
          screens, above it on small ones. */}
      <motion.div
        style={{ opacity: wide ? metaFade : 1 }}
        className="mb-6 flex gap-10 px-3 sm:px-4 lg:absolute lg:left-0 lg:top-0 lg:mb-0 lg:block lg:px-12 xl:px-16"
      >
        {meta.map((group, i) => (
          <ul key={i} className={`${mono} space-y-1 normal-case tracking-[0.04em] lg:mb-6`}>
            {group.map((m, j) => (
              <li key={m} className={j === 0 && i === 0 ? "font-semibold text-ink" : ""}>
                {m}
              </li>
            ))}
          </ul>
        ))}
      </motion.div>

      <motion.div
        style={{ clipPath }}
        className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-[#e9e1d4] sm:aspect-[16/10] lg:aspect-[16/8]"
      >
        <motion.div style={{ scale }} className="absolute inset-0">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            preload
            placeholder="blur"
            sizes="100vw"
            className="object-cover object-[64%_40%]"
          />
        </motion.div>
      </motion.div>
    </div>
  );
}
