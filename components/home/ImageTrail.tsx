"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { EASE } from "@/components/hero/intro";

// Wraps the statement headline. Moving the pointer across it drops a trail of
// tilted screens that pop in and fade out, like photos tossed on a table.
// Images sit underneath the text (the headline uses mix-blend-difference, so
// letters over a screen show inverted). Off for touch and reduced motion.

type Drop = { id: number; x: number; y: number; rotate: number; src: string };

const SPACING = 90; // px of pointer travel between drops
const LIFETIME = 900; // ms before a drop starts fading out
const MAX = 10;

export default function ImageTrail({ images, children }: { images: string[]; children: ReactNode }) {
  const area = useRef<HTMLDivElement>(null);
  const [drops, setDrops] = useState<Drop[]>([]);

  useEffect(() => {
    const el = area.current;
    if (!el) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let last: { x: number; y: number } | null = null;
    let next = 0;
    let id = 0;
    const timers = new Set<ReturnType<typeof setTimeout>>();

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      if (last && Math.hypot(x - last.x, y - last.y) < SPACING) return;
      last = { x, y };
      const drop = { id: id++, x, y, rotate: Math.random() * 16 - 8, src: images[next++ % images.length] };
      setDrops((list) => [...list.slice(-(MAX - 1)), drop]);
      const t = setTimeout(() => {
        setDrops((list) => list.filter((d) => d.id !== drop.id));
        timers.delete(t);
      }, LIFETIME);
      timers.add(t);
    };
    const onLeave = () => (last = null);

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      timers.forEach(clearTimeout);
    };
  }, [images]);

  return (
    <div ref={area} className="relative">
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
        <AnimatePresence>
          {drops.map((d) => (
            <motion.div
              key={d.id}
              className="absolute aspect-[4/3] w-[min(12vw,180px)] overflow-hidden rounded-xl bg-ink-2 shadow-[0_18px_40px_-12px_rgba(16,35,43,0.45)]"
              style={{ left: d.x, top: d.y, x: "-50%", y: "-50%" }}
              initial={{ opacity: 0, scale: 0.6, rotate: d.rotate * 1.6 }}
              animate={{ opacity: 1, scale: 1, rotate: d.rotate }}
              exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.35, ease: "easeIn" } }}
              transition={{ duration: 0.35, ease: EASE }}
            >
              <Image src={d.src} alt="" fill sizes="180px" className="object-cover object-top" />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      {children}
      {/* Warm the cache so the first drops don't appear blank */}
      <div aria-hidden className="pointer-events-none absolute size-px overflow-hidden opacity-0">
        {images.map((src) => (
          <Image key={src} src={src} alt="" width={180} height={135} sizes="180px" loading="eager" />
        ))}
      </div>
    </div>
  );
}
