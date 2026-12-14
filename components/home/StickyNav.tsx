"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { EASE } from "@/components/hero/intro";
import ArrowPillButton from "@/components/ui/ArrowPillButton";
import LiquidGlass from "@/components/ui/LiquidGlass";
import RollText from "@/components/ui/RollText";
import { site } from "@/content/site";

// Home menu bar that slides down once the hero has scrolled away (the hero's
// own panel menu covers the top of the page). Brand and links sit in iOS-style
// Liquid Glass capsules (see components/ui/LiquidGlass.tsx); hovering a link
// slides a brighter glass bubble under it. Teal "Get in touch" on the right.

const links = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

// alwaysOn: pages without the framed hero (case studies) show the bar from the
// start instead of waiting for #hero to scroll away.
export default function StickyNav({ alwaysOn = false }: { alwaysOn?: boolean }) {
  const [heroGone, setHeroGone] = useState(false);
  const show = alwaysOn || heroGone;
  const [active, setActive] = useState<string | null>(null);
  // The footer carries its own brand, so the logo pill steps aside as soon as
  // the footer's top edge comes on screen (and returns when it scrolls away).
  const [footerIn, setFooterIn] = useState(false);

  const pathname = usePathname();

  // Watch every footer in the document, not just the first: after a client
  // navigation Next can keep the previous page mounted but hidden, with its
  // own footer. A hidden footer never intersects, so only the one on screen
  // counts. Re-run on navigation, when the page's footer may be a new element.
  useEffect(() => {
    const footers = document.querySelectorAll("footer");
    if (!footers.length) return;
    const onScreen = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) onScreen.add(e.target);
        else onScreen.delete(e.target);
      }
      setFooterIn(onScreen.size > 0);
    });
    footers.forEach((f) => io.observe(f));
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (alwaysOn) return;
    const hero = document.getElementById("hero");
    if (!hero) return;
    const io = new IntersectionObserver(([e]) => setHeroGone(!e.isIntersecting), { rootMargin: "-72px 0px 0px 0px" });
    io.observe(hero);
    return () => io.disconnect();
  }, [alwaysOn]);

  return (
    <AnimatePresence>
      {show && (
        <motion.header
          className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-center justify-between px-4 pt-3 sm:px-6 lg:px-9 lg:pt-4 [&>*]:pointer-events-auto"
          initial={alwaysOn ? false : { y: -90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -90, opacity: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <motion.div
            animate={footerIn ? { opacity: 0, y: -24, scale: 0.92 } : { opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.4, ease: EASE }}
            className={footerIn ? "pointer-events-none" : undefined}
            aria-hidden={footerIn || undefined}
            inert={footerIn || undefined}
          >
            <LiquidGlass className="rounded-full">
              <Link href="/" className="flex items-center gap-2.5 py-1 pl-1 pr-4" aria-label={`${site.name}, home`}>
                <span className="relative size-9 overflow-hidden rounded-full ring-2 ring-white/90">
                  <Image src={site.avatar} alt="" fill sizes="36px" quality={95} className="object-cover" />
                </span>
                <span className="font-display text-[1.5rem] uppercase leading-none tracking-wide text-ink">
                  {site.name.split(" ")[0]}
                </span>
              </Link>
            </LiquidGlass>
          </motion.div>

          <div className="flex items-center gap-2.5">
            <LiquidGlass className="hidden rounded-full sm:block">
              <MotionConfig reducedMotion="user">
                <nav
                  aria-label="Main"
                  className="p-1"
                  onMouseLeave={() => setActive(null)}
                  onBlur={() => setActive(null)}
                >
                  <ul className="flex items-center">
                    {links.map((l) => {
                      const cls = `group/roll relative z-10 block rounded-full px-4 py-2 text-[13px] font-semibold uppercase tracking-[0.08em] outline-none transition-colors ${
                        active === l.label ? "text-ink" : "text-ink/85"
                      }`;
                      const events = { onMouseEnter: () => setActive(l.label), onFocus: () => setActive(l.label) };
                      return (
                        <li key={l.label} className="relative">
                          <AnimatePresence>
                            {active === l.label && (
                              <motion.span
                                layoutId="sticky-nav-bubble"
                                aria-hidden
                                className="absolute inset-0 rounded-full bg-white/75 shadow-[inset_0_1px_1px_rgba(255,255,255,1),inset_0_-1px_1px_rgba(16,35,43,0.06),0_4px_12px_-4px_rgba(16,35,43,0.25)]"
                                initial={{ opacity: 0, scale: 0.85 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ type: "spring", stiffness: 520, damping: 34, mass: 0.6 }}
                              />
                            )}
                          </AnimatePresence>
                          {l.href.startsWith("/") ? (
                            <Link
                              href={l.href}
                              data-sheet={l.href === "/contact" || undefined}
                              className={cls}
                              {...events}
                            >
                              <RollText>{l.label}</RollText>
                            </Link>
                          ) : (
                            <a href={l.href} className={cls} {...events}>
                              <RollText>{l.label}</RollText>
                            </a>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </nav>
              </MotionConfig>
            </LiquidGlass>
            <ArrowPillButton href="/contact" label="Get in touch" arrow="right" tone="teal" size="md" sheet />
          </div>
        </motion.header>
      )}
    </AnimatePresence>
  );
}
