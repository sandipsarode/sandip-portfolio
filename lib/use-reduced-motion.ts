"use client";

import { useCallback, useSyncExternalStore } from "react";

// Media queries, safe for server rendering. motion's own useReducedMotion
// reads the media query on the first client render, so any style computed
// from it differs from the server HTML and hydration fails for visitors who
// reduce motion. These report `false` while hydrating, then the real value,
// and follow changes to it.

export function useMediaQuery(query: string) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}

export function useReducedMotion() {
  return useMediaQuery("(prefers-reduced-motion: reduce)");
}
