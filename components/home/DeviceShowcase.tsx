"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import type { Showcase } from "@/content/work";

// The visual half of a project card: the project's own colours, a headline,
// and a laptop with a phone or tablet showing real screens. The devices are
// drawn in CSS, so a new project only needs its screenshots. They drift a
// little on scroll; on hover the laptop screen scrolls down its long page and
// a "View case" bubble follows the pointer.

type Visual = Showcase["visual"];

function Laptop({ src, alt }: Visual["main"]) {
  return (
    <div className="drop-shadow-[0_40px_50px_rgba(0,0,0,0.45)]">
      <div className="rounded-t-[4.5%/7%] bg-[#0b0d10] p-[1.6%] pb-[2.4%] ring-1 ring-white/15">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[0.6%] bg-black">
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(min-width: 1024px) 42vw, 80vw"
            className="object-cover object-top transition-[object-position] duration-[4s] ease-in-out group-hover/vis:object-[center_32%]"
          />
        </div>
      </div>
      {/* Deck: wider than the lid, with the finger notch */}
      <div className="relative -mx-[7%] h-[3.6%] min-h-2.5 rounded-b-[40%_100%] bg-gradient-to-b from-[#e3e6ea] via-[#b9bfc6] to-[#7d848c]">
        <div className="absolute left-1/2 top-0 h-[45%] w-[14%] -translate-x-1/2 rounded-b-md bg-[#9aa1a8]" />
      </div>
    </div>
  );
}

export function Phone({ src, alt, sizes = "(min-width: 1024px) 10vw, 22vw" }: { src: string; alt: string; sizes?: string }) {
  return (
    <div className="relative aspect-[9/19.5] rounded-[16%/7.4%] bg-[#0b0d10] p-[4%] shadow-[0_30px_50px_-10px_rgba(0,0,0,0.6)] ring-1 ring-white/20">
      <div className="relative h-full overflow-hidden rounded-[12.5%/5.8%] bg-white">
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover object-top" />
        <div className="absolute left-1/2 top-[2.2%] h-[3.2%] w-[32%] -translate-x-1/2 rounded-full bg-black" />
      </div>
    </div>
  );
}

function Tablet({ src, alt }: Visual["second"]) {
  return (
    <div className="relative aspect-[4/3] rounded-[5%/6.6%] bg-[#0b0d10] p-[3.2%] shadow-[0_30px_50px_-10px_rgba(0,0,0,0.6)] ring-1 ring-white/20">
      <div className="relative h-full overflow-hidden rounded-[2%/2.6%] bg-black">
        <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 18vw, 36vw" className="object-cover object-top" />
      </div>
    </div>
  );
}

export default function DeviceShowcase({ href, name, visual }: { href: string; name: string; visual: Visual }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], [28, -28]);
  const driftBack = useTransform(scrollYProgress, [0, 1], [40, -40]);

  // "View case" bubble that replaces the cursor
  const [hover, setHover] = useState(false);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const bx = useSpring(px, { stiffness: 500, damping: 40, mass: 0.5 });
  const by = useSpring(py, { stiffness: 500, damping: 40, mass: 0.5 });

  const isPhone = visual.second.device === "phone";

  return (
    <Link
      ref={ref}
      href={href}
      tabIndex={-1}
      aria-hidden
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        px.jump(e.clientX - r.left);
        py.jump(e.clientY - r.top);
        bx.jump(e.clientX - r.left);
        by.jump(e.clientY - r.top);
        setHover(true);
      }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        px.set(e.clientX - r.left);
        py.set(e.clientY - r.top);
      }}
      onPointerLeave={() => setHover(false)}
      className="group/vis relative block aspect-[4/4.4] overflow-hidden rounded-[1.1rem] sm:aspect-[16/10] sm:rounded-[1.4rem] lg:aspect-auto lg:h-full [@media(hover:hover)]:cursor-none"
      style={{ background: visual.bg }}
    >
      {/* Fine grain so the gradient doesn't band */}
      <div
        className="absolute inset-0 opacity-[0.08] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      <div className="relative z-10 p-5 sm:p-7 lg:p-8">
        <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-white/65">
          <span className="size-1.5 rounded-full" style={{ background: visual.accent }} />
          {visual.eyebrow}
        </p>
        <p className="mt-3 max-w-[15ch] font-heading text-[clamp(1.3rem,2.1vw,2.3rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-white">
          {visual.headline}
        </p>
        <ul className="mt-4 hidden flex-wrap gap-1.5 sm:flex">
          {visual.chips.map((c) => (
            <li
              key={c}
              className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[11.5px] font-medium text-white/85 backdrop-blur-md"
            >
              {c}
            </li>
          ))}
        </ul>
      </div>

      {/* Devices: laptop to the right, the second device over its front corner */}
      <motion.div style={{ y: drift }} className="absolute -right-[4%] bottom-[9%] w-[80%] sm:bottom-[13%] sm:w-[68%] transition-transform duration-700 ease-out group-hover/vis:-translate-y-2">
        <Laptop {...visual.main} />
        <motion.div
          style={{ y: driftBack }}
          className={`absolute ${isPhone ? "-bottom-[12%] -left-[8%] w-[22%]" : "-bottom-[12%] -left-[15%] w-[40%]"}`}
        >
          {isPhone ? <Phone {...visual.second} /> : <Tablet {...visual.second} />}
        </motion.div>
      </motion.div>

      <AnimatePresence>
        {hover && (
          <motion.span
            className="pointer-events-none absolute left-0 top-0 z-20 -ml-11 -mt-11 grid size-22 place-items-center rounded-full text-center text-[13px] font-semibold leading-tight text-accent-ink shadow-[0_10px_30px_-6px_rgba(0,0,0,0.45)]"
            style={{ x: bx, y: by, background: visual.accent }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 420, damping: 28 }}
          >
            View
            <br />
            case
          </motion.span>
        )}
      </AnimatePresence>
      <span className="sr-only">{name} case study</span>
    </Link>
  );
}
