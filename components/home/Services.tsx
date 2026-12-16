"use client";

import { useState } from "react";
import ShimmerImage from "@/components/ui/ShimmerImage";
import Link from "next/link";
import { BrowserBar } from "@/components/ui/BrowserFrame";
import { AnimatePresence, motion } from "motion/react";
import { useMediaQuery, useReducedMotion } from "@/lib/use-reduced-motion";
import { Phone } from "@/components/home/DeviceShowcase";
import RevealLine from "@/components/home/RevealLine";
import { EASE } from "@/components/hero/intro";
import { services, type Service } from "@/content/site";

// Home, section 4: what I do, as five big rows. Hovering (or focusing) a row
// slides an ink pill under it, and the sticky preview on the right switches
// to that service's screens: a long page in a browser frame that slowly
// scrolls, with a phone where there is one. Rows open the case study.

const items = services.items;
const pad = (n: number) => String(n).padStart(2, "0");

// A screenshot in a browser frame. Long pages fill a tall frame that bleeds
// off the bottom and scroll down and back slowly while shown; wider screens
// (flow diagrams, dashboards) get a frame their own shape, floating centred.
function BrowserPage({ main, active }: { main: Service["main"]; active: boolean }) {
  const reduce = useReducedMotion();
  const [tall, setTall] = useState(false);
  const pan = tall && active && !reduce;
  return (
    <div
      className={`absolute flex flex-col overflow-hidden bg-white shadow-[0_30px_60px_-20px_rgba(16,35,43,0.4)] ring-1 ring-ink/10 ${
        tall ? "bottom-[-3%] right-[6%] top-[7%] w-[76%] rounded-t-xl" : "inset-x-[7%] top-1/2 -translate-y-1/2 rounded-xl"
      }`}
    >
      <BrowserBar compact />
      <div className={`relative overflow-hidden ${tall ? "flex-1" : ""}`}>
        <motion.div
          className={tall ? "absolute inset-x-0 top-0" : "relative"}
          initial={false}
          // top: 0 → 100% with y: 0 → -100% moves the page's bottom edge to
          // the frame's bottom, whatever the screenshot's height.
          animate={tall ? (pan ? { top: ["0%", "100%"], y: ["0%", "-100%"] } : { top: "0%", y: "0%" }) : undefined}
          transition={pan ? { duration: 18, ease: "easeInOut", repeat: Infinity, repeatType: "mirror", repeatDelay: 1 } : { duration: 0.6, ease: EASE }}
        >
          <ShimmerImage
            src={main.src}
            alt={main.alt}
            width={1440}
            height={900}
            sizes="(min-width: 1024px) 26vw, 1px"
            className="h-auto w-full"
            onLoad={(e) => {
              const img = e.currentTarget;
              setTall(img.naturalHeight / img.naturalWidth > 1.1);
            }}
          />
        </motion.div>
      </div>
    </div>
  );
}

function Preview({ active }: { active: number }) {
  const s = items[active];
  // Desktop only (the column is hidden below lg). The screens mount only on
  // wide screens, so phones never hold hidden copies of them.
  const wide = useMediaQuery("(min-width: 1024px)");
  return (
    <motion.div
      className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem]"
      initial={false}
      animate={{ backgroundColor: s.tint }}
      transition={{ duration: 0.6, ease: EASE }}
    >
      {/* Every service's layer stays mounted (so images are loaded before a
          swap); only the active one is shown. */}
      {wide &&
        items.map((it, i) => (
          <motion.div
            key={it.name}
            aria-hidden={i !== active}
            className="absolute inset-0"
            initial={false}
            animate={i === active ? { opacity: 1, y: 0 } : { opacity: 0, y: i > active ? 40 : -40 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <BrowserPage main={it.main} active={i === active} />
            {it.phone && (
              <div className="absolute bottom-[12%] left-[5%] w-[29%]">
                <Phone {...it.phone} sizes="(min-width: 1024px) 9vw, 1px" />
              </div>
            )}
          </motion.div>
        ))}
      <p className="absolute bottom-4 left-4 z-10 rounded-full bg-white/85 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink/75 shadow-sm backdrop-blur">
        {pad(active + 1)} / {pad(items.length)} · {s.project}
      </p>
    </motion.div>
  );
}

export default function Services() {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const [dot, setDot] = useState<{ x: number; y: number } | null>(null);

  const enter = (i: number) => {
    setHovered(i);
    setActive(i);
  };

  return (
    <section aria-labelledby="services-heading" className="relative bg-fg px-2 pb-24 pt-10 sm:px-4 lg:px-[2.5%] lg:pb-32">
      <div className="mb-10 flex flex-col gap-6 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
        <h2
          id="services-heading"
          className="font-heading text-[clamp(2.4rem,5.3vw,6.25rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-ink"
        >
          <RevealLine text={services.heading} />
        </h2>
        <p className="max-w-[36ch] leading-relaxed text-ink/70 lg:pb-3 lg:text-right">{services.note}</p>
      </div>

      <div className="grid gap-10 lg:grid-cols-[1.9fr_1fr] lg:gap-12">
        <ol
          className="relative border-t border-ink/80 [@media(hover:hover)]:cursor-none"
          onMouseLeave={() => {
            setHovered(null);
            setDot(null);
          }}
          onPointerMove={(e) => {
            if (e.pointerType !== "mouse") return;
            const r = e.currentTarget.getBoundingClientRect();
            setDot({ x: e.clientX - r.left, y: e.clientY - r.top });
          }}
        >
          {items.map((it, i) => {
            const on = hovered === i;
            return (
              <li key={it.name} className="border-b border-ink/12">
                <Link
                  href={it.href}
                  data-sheet={it.href.startsWith("/work/") || undefined}
                  prefetch={it.href.startsWith("/work/") || undefined}
                  onMouseEnter={() => enter(i)}
                  onFocus={() => enter(i)}
                  onBlur={() => setHovered(null)}
                  className="relative isolate -mx-2 grid grid-cols-[2.25rem_minmax(0,1fr)] items-center gap-x-3 rounded-2xl px-2 py-4 outline-offset-0 sm:-mx-3 sm:px-3 lg:gap-x-5 xl:grid-cols-[2.5rem_minmax(0,1fr)_minmax(0,19rem)] lg:py-[1.1rem] [@media(hover:hover)]:cursor-none"
                >
                  <AnimatePresence>
                    {on && (
                      <motion.span
                        layoutId="service-pill"
                        aria-hidden
                        className="absolute inset-0 -z-10 rounded-2xl bg-ink"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0, transition: { duration: 0.15 } }}
                        transition={{ type: "spring", stiffness: 420, damping: 36 }}
                      />
                    )}
                  </AnimatePresence>
                  <span className={`font-mono text-[12px] transition-colors duration-300 ${on ? "text-fg/55" : "text-ink/50"}`}>
                    {pad(i + 1)}
                  </span>
                  <span
                    className={`font-heading text-[clamp(2.1rem,4.6vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.045em] transition-[translate,color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      on ? "translate-x-[0.3em] text-fg" : "text-ink"
                    }`}
                  >
                    {it.name}
                  </span>
                  <span
                    className={`col-start-2 mt-2 max-w-[44ch] text-[15px] leading-relaxed transition-colors duration-300 xl:col-start-3 xl:mt-0 ${
                      on ? "text-fg/75" : "text-ink/70"
                    }`}
                  >
                    {it.text}
                  </span>
                  {/* Small screens: no sticky preview, so each row shows its screen */}
                  <span
                    aria-hidden
                    className="relative col-start-2 mt-4 block aspect-[16/10] overflow-hidden rounded-xl p-3 lg:hidden"
                    style={{ background: it.tint }}
                  >
                    <span className="relative block h-full overflow-hidden rounded-md bg-white shadow-sm">
                      <ShimmerImage src={it.main.src} alt="" fill sizes="80vw" className="object-cover object-top" />
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}

          {/* Teal dot standing in for the cursor */}
          {dot && hovered !== null && (
            <span
              aria-hidden
              className="pointer-events-none absolute z-20 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_4px_12px_rgba(51,171,156,0.5)]"
              style={{ left: dot.x, top: dot.y }}
            />
          )}
        </ol>

        <div className="hidden lg:block">
          <div className="sticky top-[100px]">
            <Preview active={active} />
          </div>
        </div>
      </div>
    </section>
  );
}
