"use client";

import { useEffect } from "react";

// Tells the first-load skeleton (components/FirstLoad.tsx) that React has
// taken over the page, so the hero's animated parts (intro card, menu) can
// actually appear when the skeleton lifts.
export default function HydrationMark() {
  useEffect(() => {
    (window as Window & { __hydrated?: boolean }).__hydrated = true;
    window.dispatchEvent(new Event("site-hydrated"));
  }, []);
  return null;
}
