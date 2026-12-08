"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import BrowserFrame from "@/components/ui/BrowserFrame";
import { Phone, Tablet } from "@/components/home/DeviceShowcase";
import RevealLine from "@/components/home/RevealLine";
import type { CasePage } from "@/content/work";
import { wrap } from "./layout";

const SAND = "#f1e3c8";

// The product as people use it: a desktop browser and a phone (or tablet)
// side by side on a warm panel that opens up as it scrolls into view.
export default function LiveSite({ live }: { live: CasePage["live"] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 30%"] });
  const scale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [0.92, 1]);
  const { scrollYProgress: pass } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const lift = useTransform(pass, [0, 1], reduce ? [0, 0] : [80, -60]);
  const isPhone = live.second.device === "phone";
  const host = live.href ? new URL(live.href).host : undefined;

  return (
    <section className="mt-32 lg:mt-48">
      <div className={`${wrap} flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between`}>
        <h2 className="font-heading text-[clamp(2.6rem,6vw,6.25rem)] font-semibold leading-[0.95] tracking-[-0.05em] text-ink">
          <RevealLine text={live.title} />
        </h2>
        <div className="max-w-[34ch] lg:pb-2 lg:text-right">
          <p className="leading-relaxed text-ink/65">{live.note}</p>
          {live.href && (
            <a
              href={live.href}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center gap-1 border-b border-ink pb-0.5 text-[14.5px] font-semibold text-ink transition-opacity hover:opacity-70"
            >
              {live.linkLabel ?? "Visit the live site"}
              <ArrowUpRight size={14} weight="bold" aria-hidden />
            </a>
          )}
        </div>
      </div>

      <div ref={ref} className="mt-10 px-2 sm:px-4 lg:mt-14 lg:px-5">
        <motion.div
          style={{ scale, background: SAND }}
          className="relative overflow-hidden rounded-[1.25rem] px-[5%] pb-[6%] pt-[6%] sm:rounded-[1.75rem]"
        >
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-[3%]">
            <BrowserFrame
              src={live.desktop.src}
              alt={live.desktop.alt}
              url={host}
              pan={0.7}
              sizes="(min-width: 1024px) 70vw, 75vw"
            />
            <motion.div style={{ y: lift }} className={isPhone ? "w-[clamp(84px,17vw,300px)]" : "w-[clamp(140px,30vw,520px)]"}>
              {isPhone ? (
                <Phone {...live.second} sizes="(min-width: 1024px) 18vw, 20vw" />
              ) : (
                <Tablet {...live.second} sizes="(min-width: 1024px) 30vw, 32vw" />
              )}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
