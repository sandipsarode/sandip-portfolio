"use client";

import { useEffect, useRef, type CSSProperties } from "react";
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
// and a giant SANDIP cut off by the bottom edge. As it scrolls in, its content
// lags behind the panel. Each letter's weight follows the cursor (Geist
// is a variable font, 100–900): heavy near the pointer, hairline far from it,
// back to one weight when the pointer leaves.

const NAME = "SANDIP";
const REST = 700; // resting weight
const MIN = 120;
const MAX = 900;
// Glass letters: how much each letter magnifies what's behind it, and the
// soft light on the glass (alpha) at rest and right under the cursor.
const LENS = 1.08;
const HL_REST = 0.22;
const HL_HOVER = 0.8;

const socials = [
  { label: "LinkedIn", href: site.linkedin, Icon: LinkedinLogo },
  { label: "GitHub", href: site.github, Icon: GithubLogo },
  { label: "Email", href: `mailto:${site.email}`, Icon: EnvelopeSimple },
];

function FooterLink({ href, label, download }: { href: string; label: string; download?: boolean }) {
  const cls = "tap group/roll inline-flex text-fg/60 transition-colors hover:text-fg focus-visible:text-fg";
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

type Cell = HTMLSpanElement | null;

// Line each letter's "view through the glass" up with the footer photo behind
// it, magnified by LENS around the letter's centre. The photo is drawn like the
// footer's: object-cover, scaled 110%, centred. Values go to CSS vars the
// .gn-body layer reads (see .glass-name in globals.css).
// Last values written per cell, so steady frames write nothing (and so cause
// no repaint of the glass).
const lensCache = new WeakMap<HTMLElement, number[]>();

function placeLens(panel: HTMLElement, cells: Cell[], aspect: number) {
  const P = panel.getBoundingClientRect();
  if (!P.width || !P.height) return;
  const scale = Math.max(P.width / aspect, P.height) * 1.1; // displayed photo height
  const dispW = scale * aspect;
  const dispH = scale;
  const imgLeft = (P.width - dispW) / 2;
  const imgTop = (P.height - dispH) / 2;
  for (const c of cells) {
    if (!c) continue;
    const C = c.getBoundingClientRect();
    const left = C.left - P.left;
    const top = C.top - P.top;
    const cx = left + C.width / 2;
    const cy = top + C.height / 2;
    const next = [dispW * LENS, dispH * LENS, cx + (imgLeft - cx) * LENS - left, cy + (imgTop - cy) * LENS - top];
    const prev = lensCache.get(c);
    if (prev && next.every((v, k) => Math.abs(v - prev[k]) < 0.25)) continue;
    lensCache.set(c, next);
    ["--bw", "--bh", "--bx", "--by"].forEach((name, k) => c.style.setProperty(name, `${next[k].toFixed(1)}px`));
  }
}

function GiantName() {
  const row = useRef<HTMLDivElement>(null);
  const cells = useRef<Cell[]>([]);
  const aspect = useRef(12 / 7); // the glass photo's width / height, measured below
  const reduce = useReducedMotion();
  const glass = footer.glass || footer.photo;

  // Fit the word to the panel width, then fix each letter's cell to its width
  // at the resting weight, so weight changes never move the letters. Then line
  // the glass up with the photo behind it.
  useEffect(() => {
    const el = row.current;
    const panel = el?.closest("footer");
    if (!el || !panel) return;
    const fit = () => {
      const list = cells.current.filter((c): c is HTMLSpanElement => !!c);
      const saved = list.map((c) => c.style.fontWeight);
      list.forEach((c) => {
        c.style.width = "";
        c.style.fontWeight = String(REST);
      });
      el.style.fontSize = "100px";
      const natural = list.reduce((sum, c) => sum + c.getBoundingClientRect().width, 0);
      if (!natural) return; // hidden (e.g. a page kept in the background)
      const avail = (el.parentElement?.clientWidth ?? el.clientWidth) * 0.98;
      el.style.fontSize = `${(avail / natural) * 100}px`;
      list.forEach((c, i) => {
        c.style.width = `${c.getBoundingClientRect().width}px`;
        c.style.fontWeight = saved[i];
      });
      placeLens(panel, cells.current, aspect.current);
    };
    let alive = true;
    document.fonts.ready.then(() => alive && fit());
    if (glass) {
      const img = new window.Image();
      img.onload = () => {
        if (!alive || !img.naturalHeight) return;
        aspect.current = img.naturalWidth / img.naturalHeight;
        placeLens(panel, cells.current, aspect.current);
      };
      img.src = glass;
    }
    const ro = new ResizeObserver(() => fit());
    if (el.parentElement) ro.observe(el.parentElement);
    return () => {
      alive = false;
      ro.disconnect();
    };
  }, [glass]);

  // One rAF loop eases every letter toward its target and writes straight to
  // the DOM (no React renders): the weight (heavy near the cursor, hairline
  // far from it) and the light on the glass (it follows the cursor over the
  // letters near it, and rests softly at each letter's top left otherwise).
  // The pointer is tracked on the window and only counts while it is really
  // over the footer: scrolling under a still mouse, leaving the window or
  // switching tabs never leaves the letters frozen half-way. The loop also
  // keeps the lens lined up while the footer content lags during scroll-in,
  // and stops once everything has settled.
  useEffect(() => {
    const el = row.current;
    const panel = el?.closest("footer");
    if (!el || !panel || reduce) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const cur = NAME.split("").map(() => REST);
    const light = NAME.split("").map(() => ({ x: -1, y: -1, a: HL_REST }));
    let pointer: { x: number; y: number } | null = null;
    let raf = 0;
    let visible = false;

    const write = (i: number, w: number) => {
      cur[i] = w;
      const c = cells.current[i];
      if (c) c.style.fontWeight = String(Math.round(w));
    };
    const shine = (i: number, x: number, y: number, a: number) => {
      light[i] = { x, y, a };
      const c = cells.current[i];
      if (!c) return;
      c.style.setProperty("--mx", `${x.toFixed(1)}px`);
      c.style.setProperty("--my", `${y.toFixed(1)}px`);
      c.style.setProperty("--hl", a.toFixed(3));
    };
    const reset = () =>
      cur.forEach((_, i) => {
        write(i, REST);
        const c = cells.current[i];
        if (c) {
          // Back to the stylesheet's resting light
          c.style.removeProperty("--mx");
          c.style.removeProperty("--my");
          c.style.removeProperty("--hl");
        }
        light[i] = { x: -1, y: -1, a: HL_REST };
      });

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
        const r = c.getBoundingClientRect();
        let target = REST;
        // Resting light: top left of the letter
        let lx = r.width * 0.3;
        let ly = r.height * 0.15;
        let la = HL_REST;
        if (over && pointer) {
          const d = Math.hypot(r.left + r.width / 2 - pointer.x, (r.top + r.height / 2 - pointer.y) * 0.35);
          const t = Math.max(0, 1 - d / reach);
          target = MIN + Math.pow(t, 1.6) * (MAX - MIN);
          if (t > 0) {
            lx = pointer.x - r.left;
            ly = pointer.y - r.top;
            la = HL_REST + (HL_HOVER - HL_REST) * t;
          }
        } else if (!fine) {
          // Touch: a slow wave of weight across the word, and the light drifting
          target = 510 + 390 * Math.sin((time / 6000) * Math.PI * 2 - i * 0.8);
          lx = r.width * (0.5 + 0.3 * Math.sin(time / 2500 + i * 0.9));
          la = 0.3;
        }

        const gap = target - cur[i];
        if (Math.abs(gap) < 1) {
          if (cur[i] !== target) write(i, target);
        } else {
          settled = false;
          write(i, cur[i] + gap * 0.12);
        }

        const L = light[i];
        if (L.x < 0) {
          shine(i, lx, ly, la); // first frame: start where the light rests
        } else {
          const dx = lx - L.x;
          const dy = ly - L.y;
          const da = la - L.a;
          if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5 && Math.abs(da) < 0.004) {
            if (dx || dy || da) shine(i, lx, ly, la);
          } else {
            settled = false;
            shine(i, L.x + dx * 0.2, L.y + dy * 0.2, L.a + da * 0.12);
          }
        }
      });
      placeLens(panel, cells.current, aspect.current);
      // Keep going while something is still easing, or on touch (the wave).
      // Once settled the loop stops, even with the pointer resting over the
      // name, so nothing repaints while it is still; pointer moves and scrolls
      // (which slide the letters under a resting pointer) wake it again.
      if (visible && (!settled || !fine)) raf = requestAnimationFrame(tick);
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
    // pointer-events-none: the letters overlap the copyright row above them and
    // would swallow clicks on Privacy and Terms. The light that follows the
    // cursor listens on window, so it doesn't need pointer events here.
    <div className="pointer-events-none mt-6 select-none lg:mt-8" aria-hidden>
      {/* Glass letters (see .glass-name in globals.css): a soft shadow under
          each one, the body showing the photo through the glass, the light
          that follows the cursor (its own layer, so moving it never repaints
          the photo), and a bright rim. The negative margin runs the bottom third of
          the letters off the panel edge. */}
      <div
        ref={row}
        className="glass-name -mb-[0.3em] flex justify-center font-sans text-[25cqw] uppercase leading-[0.8]"
        style={
          {
            fontWeight: REST,
            "--glass-img": glass ? `url(${glass})` : "linear-gradient(180deg, #24345c, #0d1730)",
          } as CSSProperties
        }
      >
        {NAME.split("").map((ch, i) => (
          <span
            key={i}
            ref={(n) => {
              cells.current[i] = n;
            }}
            className="gn-cell"
          >
            <span className="gn-shadow">{ch}</span>
            <span className="gn-body">{ch}</span>
            <span className="gn-light">{ch}</span>
            <span className="gn-rim">{ch}</span>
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
      className="relative isolate w-full overflow-hidden rounded-t-[1.75rem] text-fg [container-type:inline-size] lg:rounded-t-[2.5rem]"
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

      <motion.div style={{ y: lag }}>
        <div className="grid grid-cols-[0.8fr_1.2fr] gap-x-6 gap-y-9 px-6 pt-8 sm:gap-x-10 sm:px-10 lg:grid-cols-[1fr_auto_auto] lg:gap-x-16 lg:px-16 lg:pt-12 xl:gap-x-24">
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
            <ul className="mt-7 flex gap-6">
              {/* p-2/-m-2: a 46px touch box around each 30px icon */}
              {socials.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                    className="-m-2 block p-2 text-fg transition-[color,translate,filter] duration-300 hover:-translate-y-0.5 hover:text-highlight hover:drop-shadow-[0_6px_14px_rgba(233,196,106,0.45)] focus-visible:text-highlight"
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
              <ul className="mt-4 space-y-2.5 text-[15.5px] sm:text-[17px]">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <FooterLink {...l} />
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* Full width on phones, where the email address needs the room */}
          <div className="col-span-2 sm:col-span-1">
            <h2 className="text-[15px] font-semibold uppercase tracking-[0.04em]">{footer.contact.title}</h2>
            <ul className="mt-4 space-y-2.5 text-[15.5px] sm:text-[17px]">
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

        {/* Copyright and back to top */}
        <div className="relative z-10 mx-6 mt-10 flex flex-col gap-3 border-t border-fg/15 pt-5 text-sm text-fg/60 sm:mx-10 sm:flex-row sm:items-center sm:justify-between lg:mx-16 lg:mt-12">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <p>{footer.bottom}</p>
            <nav aria-label="Legal" className="flex gap-4">
              {footer.legal.map((l) => (
                <FooterLink key={l.href} {...l} />
              ))}
            </nav>
          </div>
          <button
            type="button"
            onClick={() =>
              // Glide with Lenis when it's running, so it eases like the rest of the site.
              lenis
                ? lenis.scrollTo(0, { duration: 1.6 })
                : window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })
            }
            className="tap group/roll inline-flex items-center gap-1.5 self-start text-fg/80 transition-colors hover:text-fg sm:self-auto"
          >
            <RollText>Back to top</RollText>
            <ArrowUp size={14} weight="bold" aria-hidden />
          </button>
        </div>

        <GiantName />
      </motion.div>
    </footer>
  );
}
