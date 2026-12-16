"use client";

import { useRef, useState } from "react";
import ShimmerImage from "@/components/ui/ShimmerImage";
import { motion, useScroll, useTransform } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";

// Light browser window around a screenshot. The bar has the three dots and,
// optionally, an address pill. The viewport keeps a fixed shape; a long page
// scrolls inside it as the frame passes through the screen, so a visitor sees
// more of it than the first fold. Shorter screens sit still.

export function BrowserBar({ url, compact = false }: { url?: string; compact?: boolean }) {
  const dot = compact ? "size-2" : "size-2 sm:size-2.5";
  return (
    <div
      className={`relative flex shrink-0 items-center gap-1.5 border-b border-ink/8 bg-[#f4f2ee] px-3 ${compact ? "h-6" : "h-7 sm:h-8"}`}
    >
      <span className={`${dot} rounded-full bg-[#e76f51]/75`} />
      <span className={`${dot} rounded-full bg-[#e9c46a]/85`} />
      <span className={`${dot} rounded-full bg-[#33ab9c]/75`} />
      {url && (
        <span className="absolute left-1/2 top-1/2 hidden w-[min(42%,280px)] -translate-x-1/2 -translate-y-1/2 truncate rounded-full bg-white/80 px-3 py-0.5 text-center font-mono text-[10.5px] text-ink/45 ring-1 ring-ink/5 sm:block">
          {url}
        </span>
      )}
    </div>
  );
}

export default function BrowserFrame({
  src,
  alt,
  url,
  sizes = "(min-width: 1024px) 60vw, 100vw",
  aspect = "aspect-[16/10]",
  pan = 0.55,
  className = "",
}: {
  src: string;
  alt: string;
  url?: string;
  sizes?: string;
  /** Shape of the viewport under the bar. */
  aspect?: string;
  /** How far down a long page to travel while the frame crosses the screen (0–1). */
  pan?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [tall, setTall] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // top: 0 → p% with y: 0 → -p% moves the image by p% of its own overflow,
  // whatever the screenshot's height (same trick as the Services preview).
  const amount = tall && !reduce ? pan * 100 : 0;
  const top = useTransform(scrollYProgress, [0.15, 0.85], ["0%", `${amount}%`], { clamp: true });
  const y = useTransform(scrollYProgress, [0.15, 0.85], ["0%", `-${amount}%`], { clamp: true });

  return (
    <div
      ref={ref}
      className={`overflow-hidden rounded-xl bg-white shadow-[0_30px_60px_-24px_rgba(16,35,43,0.35)] ring-1 ring-ink/10 sm:rounded-2xl ${className}`}
    >
      <BrowserBar url={url} />
      <div className={`relative overflow-hidden bg-white ${aspect}`}>
        <motion.div className="absolute inset-x-0 top-0" style={{ top, y }}>
          <ShimmerImage
            src={src}
            alt={alt}
            width={1440}
            height={900}
            sizes={sizes}
            className="h-auto w-full"
            onLoad={(e) => {
              const img = e.currentTarget;
              setTall(img.naturalHeight / img.naturalWidth > 0.7);
            }}
          />
        </motion.div>
      </div>
    </div>
  );
}
