"use client";

import { useSyncExternalStore } from "react";

// True once the first-load skeleton (components/FirstLoad.tsx) has started to
// fade out, or straight away when there is none (in-site navigation, no
// JavaScript in the head, reduced data). Entrance animations wait for it, so
// they play in front of the visitor rather than under the skeleton.

function isReady() {
  const c = document.documentElement.classList;
  return !c.contains("is-loading") || c.contains("is-loaded");
}

function subscribe(onChange: () => void) {
  window.addEventListener("site-ready", onChange);
  return () => window.removeEventListener("site-ready", onChange);
}

export function useSiteReady() {
  return useSyncExternalStore(subscribe, isReady, () => false);
}
