"use client";

import { useEffect, useLayoutEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

// "Sheet" page transition. Clicking a link marked data-sheet (the links that
// open a case study) wraps the navigation in a browser view transition: the
// current page sinks back and dims while the new one rises from the bottom
// as a sheet with a rounded top (CSS in globals.css, under html.vt-sheet).
//
// It drives document.startViewTransition itself rather than React's
// <ViewTransition>, because the destination page is revealed by the router
// rather than freshly inserted, which React's enter animation never sees.
// Browsers without view transitions, modified clicks and reduced motion all
// fall through to a normal Next.js <Link> navigation.

let finishUpdate: (() => void) | null = null;

export default function PageTransitions() {
  const router = useRouter();
  const pathname = usePathname();

  // The new route has committed: let the browser snapshot it and animate.
  useLayoutEffect(() => {
    finishUpdate?.();
    finishUpdate = null;
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[data-sheet]") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank") return;
      const url = new URL(a.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      // Take over from <Link> for this click.
      e.preventDefault();
      e.stopPropagation();
      const html = document.documentElement;
      html.classList.add("vt-sheet");
      const transition = document.startViewTransition(
        () =>
          new Promise<void>((resolve) => {
            finishUpdate = resolve;
            setTimeout(resolve, 4000); // never leave the page frozen
            router.push(url.pathname + url.search + url.hash);
          }),
      );
      transition.finished.finally(() => html.classList.remove("vt-sheet"));
    };
    // Capture phase, so it runs before <Link>'s own click handler.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  return null;
}
