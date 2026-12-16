"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { ReactLenis, useLenis } from "lenis/react";
import "lenis/dist/lenis.css";

// Site-wide smooth scrolling (Lenis). The page still scrolls natively, Lenis
// only eases the wheel, so position: sticky, motion's useScroll and the
// footer's rAF loop all keep working. Touch keeps native scrolling, and
// prefers-reduced-motion turns the easing off.

function ResetOnRoute() {
  const pathname = usePathname();
  const lenis = useLenis();
  const first = useRef(true);
  useEffect(() => {
    if (!lenis) return;
    // Leave the first load alone (reloads and #hash links keep their place).
    if (first.current) {
      first.current = false;
      return;
    }
    // New page: drop any glide still running and start at the top.
    if (!window.location.hash) lenis.scrollTo(0, { immediate: true, force: true });
  }, [pathname, lenis]);
  return null;
}

export default function SmoothScroll() {
  return (
    <ReactLenis
      root
      options={{
        // A fixed-length glide with an expo-out curve: starts with the wheel
        // and settles quickly, rather than drifting on after it stops.
        duration: 1,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        anchors: { offset: -96 },
        respectReducedMotion: true,
        stopInertiaOnNavigate: true,
      }}
    >
      <ResetOnRoute />
    </ReactLenis>
  );
}
