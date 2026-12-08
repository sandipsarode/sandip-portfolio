"use client";

import { useSyncExternalStore } from "react";

// prefers-reduced-motion, safe for server rendering. motion's own
// useReducedMotion reads the media query on the first client render, so any
// style computed from it differs from the server HTML and hydration fails
// for visitors who reduce motion. This reports `false` while hydrating, then
// the real setting, and follows changes to it.

const query = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(query);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

export function useReducedMotion() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}
