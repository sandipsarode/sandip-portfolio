"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import BrowserFrame from "@/components/ui/BrowserFrame";
import { grain } from "@/components/home/DeviceShowcase";
import type { Shot } from "@/content/work";

// A screen in a browser window on a coloured panel, used between the
// statements. The window rises a little faster than the page (parallax).
export default function ShotPanel({
  shot,
  bg,
  url,
  align = "center",
  className = "",
}: {
  shot: Shot;
  bg: string;
  url?: string;
  align?: "center" | "left";
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["9%", "-7%"]);
  const dark = bg.includes("gradient");

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden rounded-[1.25rem] px-[6%] pt-[7%] sm:rounded-[1.75rem] ${className}`}
      style={{ background: bg }}
    >
      {dark && <div className="absolute inset-0 opacity-[0.08] mix-blend-overlay" style={{ backgroundImage: grain }} />}
      <motion.div style={{ y }} className={`relative ${align === "left" ? "w-full lg:w-[78%]" : "mx-auto w-full lg:w-[84%]"}`}>
        <BrowserFrame src={shot.src} alt={shot.alt} url={url} aspect="aspect-[16/10]" className="-mb-[3%] rounded-b-none sm:rounded-b-none" />
      </motion.div>
    </div>
  );
}
