"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { useLenis } from "lenis/react";
import { ArrowUp, EnvelopeSimple, GithubLogo, LinkedinLogo } from "@phosphor-icons/react";
import RollText from "@/components/ui/RollText";
import NavyBackdrop from "@/components/ui/NavyBackdrop";
import { footer, site } from "@/content/site";

// Footer on every page: a full-width band with rounded top corners (blurred
// photo, or the hero's navy) holding the brand and social icons, link columns,
// and a giant SANDIP cut off by the bottom edge. It is at least one screen tall
// (100svh), so at the end of the page it fills the view. As it scrolls in, its
// content lags behind the panel. Each letter's weight follows the cursor (Geist
// is a variable font, 100–900): heavy near the pointer, hairline far from it,
// back to one weight when the pointer leaves.

const NAME = "SANDIP";
const REST = 700; // resting weight
const MIN = 120;
const MAX = 900;

const socials = [
  { label: "LinkedIn", href: site.linkedin, Icon: LinkedinLogo },
  { label: "GitHub", href: site.github, Icon: GithubLogo },
  { label: "Email", href: `mailto:${site.email}`, Icon: EnvelopeSimple },
];

function FooterLink({ href, label, download }: { href: string; label: string; download?: boolean }) {
  const cls = "group/roll inline-flex text-fg/60 transition-colors hover:text-fg focus-visible:text-fg";
  return href.startsWith("/") && !download ? (
    <Link href={href} className={cls}>
      <RollText>{label}</RollText>
    </Link>
  ) : (
    <a href={href} download={download || undefined} className={cls}>
      <RollText>{label}</RollText>
    </a>
  );
}

function GiantName() {
  const row = useRef<HTMLDivElement>(null);
  const cells = useRef<(HTMLSpanElement | null)[]>([]);
  const reduce = useReducedMotion();

  // Fit the word to the panel width, then fix each letter's cell to its width
  // at the resting weight, so weight changes never move the letters.
  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const fit = () => {
      const list = cells.current.filter((c): c is HTMLSpanElement => !!c);
      const saved = list.map((c) => c.style.fontWeight);
      list.forEach((c) => {
        c.style.width = "";
        c.style.fontWeight = String(REST);
      });
      el.style.fontSize = "100px";
      const natural = list.reduce((sum, c) => sum + c.getBoundingClientRect().width, 0);
      const avail = (el.parentElement?.clientWidth ?? el.clientWidth) * 0.98;
      el.style.fontSize = `${(avail / natural) * 100}px`;
      list.forEach((c, i) => {
        c.style.width = `${c.getBoundingClientRect().width}px`;
        c.style.fontWeight = saved[i];
      });
    };
    let alive = true;
    document.fonts.ready.then(() => alive && fit());
    const ro = new ResizeObserver(() => fit());
    if (el.parentElement) ro.observe(el.parentElement);
    return () => {
      alive = false;
      ro.disconnect();
    };
  }, []);

  // Weight animation: one rAF loop eases every letter toward its target and
  // writes font-weight straight to the DOM (no React renders). The pointer is
  // tracked on the window and only counts while it is really over the footer:
  // scrolling under a still mouse, leaving the window or switching tabs never
  // leaves the letters frozen in a half-heavy state. With no pointer they ease
  // back to the resting weight, and the loop stops once they get there.
  useEffect(() => {
    const el = row.current;
    const panel = el?.closest("footer");
    if (!el || !panel || reduce) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const cur = NAME.split("").map(() => REST);
    let pointer: { x: number; y: number } | null = null;
    let raf = 0;
    let visible = false;

    const write = (i: number, w: number) => {
      cur[i] = w;
      const c = cells.current[i];
      if (c) c.style.fontWeight = String(Math.round(w));
    };
    const reset = () => cur.forEach((_, i) => write(i, REST));

    const tick = (time: number) => {
      raf = 0;
      const box = panel.getBoundingClientRect();
      const over =
        fine &&
        pointer &&
        pointer.x >= box.left &&
        pointer.x <= box.right &&
        pointer.y >= box.top &&
        pointer.y <= box.bottom;
      const reach = box.width * 0.28;
      let settled = true;
      cells.current.forEach((c, i) => {
        if (!c) return;
        let target = REST;
        if (over && pointer) {
          const r = c.getBoundingClientRect();
          const d = Math.hypot(r.left + r.width / 2 - pointer.x, (r.top + r.height / 2 - pointer.y) * 0.35);
          const t = Math.max(0, 1 - d / reach);
          target = MIN + Math.pow(t, 1.6) * (MAX - MIN);
        } else if (!fine) {
          // Touch: a slow wave of weight across the word
          target = 510 + 390 * Math.sin((time / 6000) * Math.PI * 2 - i * 0.8);
        }
        const gap = target - cur[i];
        if (Math.abs(gap) < 1) {
          if (cur[i] !== target) write(i, target);
        } else {
          settled = false;
          write(i, cur[i] + gap * 0.12);
        }
      });
      // Keep going while something is moving, the pointer is over the panel
      // (letters slide under it as the page scrolls), or on touch (the wave).
      if (visible && (!settled || over || !fine)) raf = requestAnimationFrame(tick);
    };
    const wake = () => {
      if (visible && !raf) raf = requestAnimationFrame(tick);
    };

    // Only animate while the footer is on screen; off screen, rest.
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) wake();
      else {
        cancelAnimationFrame(raf);
        raf = 0;
        reset();
      }
    });
    io.observe(panel);

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer = { x: e.clientX, y: e.clientY };
      wake();
    };
    const clear = () => {
      pointer = null;
      wake();
    };
    const out = (e: MouseEvent) => {
      if (!e.relatedTarget) clear(); // the mouse left the window
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("blur", clear);
    document.addEventListener("mouseout", out);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("blur", clear);
      document.removeEventListener("mouseout", out);
    };
  }, [reduce]);

  return (
    <div className="mt-8 select-none lg:mt-10" aria-hidden>
      {/* Negative margin pushes the letters' feet below the panel edge */}
      <div
        ref={row}
        className="-mb-[0.13em] flex justify-center font-sans text-[25cqw] uppercase leading-[0.8] text-fg"
        style={{ fontWeight: REST }}
      >
        {NAME.split("").map((ch, i) => (
          <span
            key={i}
            ref={(n) => {
              cells.current[i] = n;
            }}
            className="inline-block text-center"
          >
            {ch}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Footer() {
  const reduce = useReducedMotion();
  const lenis = useLenis();
  const ref = useRef<HTMLElement>(null);
  // While the footer scrolls in, its content moves at 75% of the scroll speed
  // (measured from the reference): it starts a quarter of the footer's height
  // higher, so the rising top edge clips it, and settles as the footer
  // finishes arriving.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const lag = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-25%", "0%"]);

  return (
    <footer
      ref={ref}
      className="relative isolate flex min-h-svh w-full flex-col overflow-hidden rounded-t-[1.75rem] text-fg [container-type:inline-size] lg:rounded-t-[2.5rem]"
    >
      {footer.photo ? (
        <>
          <Image src={footer.photo} alt="" fill sizes="100vw" className="-z-20 scale-110 object-cover blur-[12px]" />
          {/* Darkens the picture in its own navy, most at the bottom behind the name */}
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0d1730]/55 via-[#0d1730]/62 to-[#0d1730]/80"
          />
        </>
      ) : (
        <NavyBackdrop />
      )}

      <motion.div style={{ y: lag }} className="flex flex-1 flex-col">
        <div className="grid grid-cols-[0.8fr_1.2fr] gap-x-6 gap-y-12 px-6 pt-10 sm:gap-x-10 sm:px-10 lg:grid-cols-[1fr_auto_auto_auto] lg:gap-x-16 lg:px-16 lg:pt-16 xl:gap-x-24">
          {/* Brand and social icons */}
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-3.5" aria-label={`${site.name}, home`}>
              <span className="relative size-14 overflow-hidden rounded-full ring-2 ring-fg/90">
                <Image src={site.avatar} alt="" fill sizes="56px" quality={95} className="object-cover" />
              </span>
              <span className="font-display text-[2.1rem] uppercase leading-none tracking-wide">
                {site.name.split(" ")[0]}
              </span>
            </Link>
            <ul className="mt-9 flex gap-6">
              {socials.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                    className="block text-fg transition-[color,translate,filter] duration-300 hover:-translate-y-0.5 hover:text-highlight hover:drop-shadow-[0_6px_14px_rgba(233,196,106,0.45)] focus-visible:text-highlight"
                  >
                    <Icon size={30} weight="fill" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {footer.columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="text-[15px] font-semibold uppercase tracking-[0.04em]">{col.title}</h2>
              <ul className="mt-5 space-y-3 text-[15.5px] sm:text-[17px]">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <FooterLink {...l} />
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="col-span-2 lg:col-span-1">
            <h2 className="text-[15px] font-semibold uppercase tracking-[0.04em]">{footer.contact.title}</h2>
            <ul className="mt-5 space-y-3 text-[15.5px] sm:text-[17px]">
              <li className="text-fg">{footer.contact.note}</li>
              {site.phone && (
                <li>
                  <FooterLink href={`tel:${site.phone.replace(/\s/g, "")}`} label={site.phone} />
                </li>
              )}
              <li>
                <FooterLink href={`mailto:${site.email}`} label={site.email} />
              </li>
              <li className="text-fg/60">{site.location}</li>
            </ul>
          </div>
        </div>

        {/* Bottom group: copyright, back to top and the giant name sit on the
          footer's bottom edge however tall the screen is */}
        <div className="mt-auto pt-14 lg:pt-20">
          <div className="mx-6 flex flex-col gap-3 border-t border-fg/15 pt-5 text-sm text-fg/60 sm:mx-10 sm:flex-row sm:items-center sm:justify-between lg:mx-16 lg:mt-20">
            <p>{footer.bottom}</p>
            <button
              type="button"
              onClick={() =>
                // Glide with Lenis when it's running, so it eases like the rest of the site.
                lenis
                  ? lenis.scrollTo(0, { duration: 1.6 })
                  : window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })
              }
              className="group/roll inline-flex items-center gap-1.5 self-start text-fg/80 transition-colors hover:text-fg sm:self-auto"
            >
              <RollText>Back to top</RollText>
              <ArrowUp size={14} weight="bold" aria-hidden />
            </button>
          </div>

          <GiantName />
        </div>
      </motion.div>
    </footer>
  );
}
