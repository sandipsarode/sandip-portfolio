"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";

// iOS 26 "Liquid Glass" pane. On top of the .glass-light look (tint, rim,
// shadow), Chromium also gets real refraction: an SVG displacement filter,
// sized to this element, bends the backdrop near the edges the way a thick
// convex pane does, then a light blur and saturation lift it. Other browsers
// can't apply SVG filters to the backdrop, so they keep the blur-only fallback
// from the CSS class.
//
// The displacement map is built from filter primitives, not an image: Chrome
// refuses backdrop filters that load an <feImage>. Coloured strips along each
// edge (R for left/right, G for top/bottom; 128 = no shift) are blurred into
// ramps, so pixels near the rim sample from further inside the pane.

const BAND = 16; // px from the edge where the glass bends the backdrop
const SCALE = 22; // strength of the bend in px

function supportsBackdropSvg() {
  const brands = (navigator as Navigator & { userAgentData?: { brands: { brand: string }[] } }).userAgentData?.brands;
  return !!brands?.some((b) => /Chromium/i.test(b.brand));
}

export default function LiquidGlass({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const filterId = `lg-${useId().replace(/[^a-zA-Z0-9-]/g, "")}`;
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !supportsBackdropSvg()) return;
    let last = "";
    const update = () => {
      const w = Math.round(el.offsetWidth);
      const h = Math.round(el.offsetHeight);
      if (!w || !h || `${w}x${h}` === last) return;
      last = `${w}x${h}`;
      setSize({ w, h });
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Only the url() here: Chrome drops the whole backdrop filter if url() is
  // combined with other functions, so blur and colour happen inside the SVG.
  const filter = size ? `url(#${filterId})` : undefined;
  const band = size ? Math.min(BAND, size.h / 2) : BAND;
  const strip = band * 0.6;
  const soft = band * 0.4;

  return (
    <div
      ref={ref}
      className={`glass-light ${className}`}
      style={filter ? { backdropFilter: filter, WebkitBackdropFilter: filter } : undefined}
    >
      {size && (
        <svg aria-hidden width="0" height="0" className="pointer-events-none absolute">
          <filter
            id={filterId}
            x="0"
            y="0"
            width={size.w}
            height={size.h}
            filterUnits="userSpaceOnUse"
            primitiveUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feFlood floodColor="rgb(128,128,128)" result="base" />
            {/* Left/right: R = 255 on the left rim, 0 on the right (sample inward) */}
            <feFlood floodColor="rgb(255,128,128)" x="0" y="0" width={strip} height={size.h} result="l" />
            <feFlood floodColor="rgb(0,128,128)" x={size.w - strip} y="0" width={strip} height={size.h} result="r" />
            <feMerge result="hRaw">
              <feMergeNode in="base" />
              <feMergeNode in="l" />
              <feMergeNode in="r" />
            </feMerge>
            <feGaussianBlur in="hRaw" stdDeviation={soft} edgeMode="duplicate" result="h" />
            {/* Top/bottom: G = 255 on the top rim, 0 on the bottom */}
            <feFlood floodColor="rgb(128,255,128)" x="0" y="0" width={size.w} height={strip} result="t" />
            <feFlood floodColor="rgb(128,0,128)" x="0" y={size.h - strip} width={size.w} height={strip} result="b" />
            <feMerge result="vRaw">
              <feMergeNode in="base" />
              <feMergeNode in="t" />
              <feMergeNode in="b" />
            </feMerge>
            <feGaussianBlur in="vRaw" stdDeviation={soft} edgeMode="duplicate" result="v" />
            {/* R from h, G from v: h + v - 128 */}
            <feComposite in="h" in2="v" operator="arithmetic" k1="0" k2="1" k3="1" k4="-0.502" result="map" />
            <feDisplacementMap in="SourceGraphic" in2="map" scale={SCALE} xChannelSelector="R" yChannelSelector="G" result="bent" />
            {/* Light frost and the iOS colour lift: saturate, slightly brighter */}
            <feGaussianBlur in="bent" stdDeviation="2.5" edgeMode="duplicate" result="soft" />
            <feColorMatrix in="soft" type="saturate" values="1.9" result="vivid" />
            <feComponentTransfer in="vivid">
              <feFuncR type="linear" slope="1.05" />
              <feFuncG type="linear" slope="1.05" />
              <feFuncB type="linear" slope="1.05" />
            </feComponentTransfer>
          </filter>
        </svg>
      )}
      {children}
    </div>
  );
}
