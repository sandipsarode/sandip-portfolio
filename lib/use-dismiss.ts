"use client";

import { useEffect, type RefObject } from "react";

// Closes a dropdown menu the way people expect: Escape, a tap or click
// anywhere outside it, or scrolling the page. Used by both phone menus
// (components/hero/HeroNav.tsx and components/home/StickyNav.tsx).
export function useDismiss(open: boolean, close: () => void, ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!open) return;
    const startY = window.scrollY;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) close();
    };
    // A small threshold, so the tiny scroll a tap can cause doesn't close it.
    const onScroll = () => {
      if (Math.abs(window.scrollY - startY) > 8) close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
      window.removeEventListener("scroll", onScroll);
    };
  }, [open, close, ref]);
}
