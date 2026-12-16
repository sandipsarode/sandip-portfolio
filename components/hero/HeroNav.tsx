"use client";

import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import RollText from "@/components/ui/RollText";
import { useDismiss } from "@/lib/use-dismiss";

// Home menu. Desktop: a row of links at the top of the glass side panel.
// Mobile: a glass "Menu" button that opens the same links in a dropdown.
// The CV lives in the résumé card, not the menu.

const links = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact", external: false },
];

type NavItem = (typeof links)[number];

function NavLink({
  link,
  className,
  children,
  ...events
}: {
  link: NavItem;
  className: string;
  children: React.ReactNode;
  onClick?: () => void;
  onMouseEnter?: () => void;
  onFocus?: () => void;
}) {
  return link.external ? (
    <a href={link.href} className={className} {...events}>
      {children}
    </a>
  ) : (
    // data-sheet: open with the sheet page transition (components/PageTransitions)
    <Link href={link.href} data-sheet className={className} {...events}>
      {children}
    </Link>
  );
}

// iOS-style hover: a glass capsule slides to whichever link is hovered or
// focused (shared layout animation, spring like UIKit), and fades out when the
// pointer leaves the menu. Links are uppercase, like an iOS segmented label.
export function PanelNav() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <MotionConfig reducedMotion="user">
      <nav aria-label="Main" onMouseLeave={() => setActive(null)} onBlur={() => setActive(null)}>
        <ul className="-mr-3 flex items-center justify-end gap-1">
          {links.map((l) => (
            <li key={l.label} className="relative">
              <AnimatePresence>
                {active === l.label && (
                  <motion.span
                    layoutId="hero-nav-capsule"
                    aria-hidden
                    className="glass-strong absolute inset-0 rounded-full"
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ type: "spring", stiffness: 520, damping: 34, mass: 0.6 }}
                  />
                )}
              </AnimatePresence>
              <NavLink
                link={l}
                onMouseEnter={() => setActive(l.label)}
                onFocus={() => setActive(l.label)}
                className={`group/roll relative z-10 block rounded-full px-3.5 py-2 text-[13px] font-semibold uppercase tracking-[0.08em] outline-none transition-colors duration-200 focus-visible:outline-none ${
                  active === l.label ? "text-fg" : "text-fg/75"
                }`}
              >
                <RollText>{l.label}</RollText>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </MotionConfig>
  );
}

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useDismiss(open, close, ref);
  return (
    <nav ref={ref} aria-label="Main" className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="hero-menu"
        aria-label="Menu"
        onClick={() => setOpen((o) => !o)}
        className="glass-strong group/roll btn-glow flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-fg [--glow-alpha:0.3] max-sm:size-11 max-sm:justify-center max-sm:p-0"
      >
        {/* Phones show just the icon; the button keeps "Menu" as its name */}
        <RollText className="text-[13px] font-semibold uppercase tracking-[0.08em] max-sm:hidden">Menu</RollText>
        <span className="relative block h-2.5 w-3.5" aria-hidden>
          <span className={`absolute left-0 h-0.5 w-3.5 bg-current transition ${open ? "top-1 rotate-45" : "top-0"}`} />
          <span className={`absolute left-0 h-0.5 w-3.5 bg-current transition ${open ? "top-1 -rotate-45" : "top-2"}`} />
        </span>
      </button>
      <AnimatePresence>
      {open && (
        <motion.ul
          id="hero-menu"
          className="glass-strong absolute right-0 top-full mt-2 w-48 origin-top-right rounded-2xl p-2 text-fg"
          initial={{ opacity: 0, y: -8, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.96 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        >
          {links.map((l) => (
            <li key={l.label}>
              <NavLink
                link={l}
                onClick={close}
                className="block rounded-xl px-3 py-3 text-[13px] font-semibold uppercase tracking-[0.08em] transition-colors hover:bg-white/10 active:bg-white/15"
              >
                {l.label}
              </NavLink>
            </li>
          ))}
        </motion.ul>
      )}
      </AnimatePresence>
    </nav>
  );
}
