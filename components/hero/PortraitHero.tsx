"use client";

import { useEffect, useRef } from "react";
import { MotionConfig, animate, motion, useMotionValue, useSpring, useTransform, type MotionValue } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import DepthPortrait from "@/components/hero/DepthPortrait";
import HeroActions from "@/components/hero/HeroActions";
import { EASE, intro } from "@/components/hero/intro";
import { MobileMenu, PanelNav } from "@/components/hero/HeroNav";
import { MobileIntroCard, PanelContent } from "@/components/hero/ResumePanel";
import NavyBackdrop from "@/components/ui/NavyBackdrop";
import { useSiteReady } from "@/lib/site-ready";
import { site } from "@/content/site";

// Framed hero: a rounded navy frame holding the giant name and the 3D portrait.
// Background glow, name and portrait follow the pointer at different strengths,
// so the scene reads as having depth. Sizes inside the frame use container
// units (cqh/cqw), so the composition keeps its proportions on any screen.
//
// Phones and tablets: the intro card sits at the bottom of the frame and the
// portrait stands on top of it, so the face is never behind the card. The
// card's height is measured into --hero-card; --hero-gap is how far up the
// portrait's base sits (most of the card, so only the shoulders tuck under
// the glass). Phones held sideways ("short") put the card on the right half
// and the portrait and name on the left instead.

function useLayer(v: MotionValue<number>, amount: number) {
  return useTransform(v, (n) => n * amount);
}

export default function PortraitHero({ portrait }: { portrait: { width: number; height: number } | null }) {
  // Raw pointer position (-1..1 from the viewport centre), then a spring so the
  // scene glides after the cursor instead of snapping to it.
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 55, damping: 18, mass: 0.7 });
  const my = useSpring(rawY, { stiffness: 55, damping: 18, mass: 0.7 });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      const onMove = (e: PointerEvent) => {
        rawX.set((e.clientX / window.innerWidth) * 2 - 1);
        rawY.set((e.clientY / window.innerHeight) * 2 - 1);
      };
      const onLeave = () => {
        rawX.set(0);
        rawY.set(0);
      };
      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
      return () => {
        window.removeEventListener("pointermove", onMove);
        document.documentElement.removeEventListener("pointerleave", onLeave);
      };
    }

    // Touch screens have no hover: a slow sway shows the depth instead. It
    // redraws the WebGL portrait every frame, so it only runs while the hero
    // is on screen and the tab is visible.
    const sway = animate(rawX, [-0.45, 0.45], {
      duration: 7,
      repeat: Infinity,
      repeatType: "mirror",
      ease: "easeInOut",
    });
    let onScreen = true;
    const update = () => (onScreen && !document.hidden ? sway.play() : sway.pause());
    const hero = document.getElementById("hero");
    const io = hero ? new IntersectionObserver(([e]) => ((onScreen = e.isIntersecting), update())) : null;
    if (hero) io?.observe(hero);
    document.addEventListener("visibilitychange", update);
    return () => {
      sway.stop();
      io?.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, [rawX, rawY]);

  const glowX = useLayer(mx, 60);
  const glowY = useLayer(my, 40);
  const nameX = useLayer(mx, -28);
  const nameY = useLayer(my, -12);
  const portraitX = useLayer(mx, 12);

  // Entrance waits for the first-load skeleton to fade (lib/site-ready.ts).
  const ready = useSiteReady();

  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const section = sectionRef.current;
    const card = cardRef.current;
    if (!section || !card) return;
    const ro = new ResizeObserver(() => section.style.setProperty("--hero-card", `${card.offsetHeight}px`));
    ro.observe(card);
    return () => ro.disconnect();
  }, []);
  const rotateY = useLayer(mx, 7);
  const rotateX = useLayer(my, -4);

  return (
    <MotionConfig reducedMotion="user">
    <section
      ref={sectionRef}
      id="hero"
      className="relative isolate h-[calc(100svh-1.5rem)] min-h-[560px] overflow-hidden rounded-[1.75rem] [--hero-gap:calc(var(--hero-card,200px)*0.86_+_0.75rem)] [container-type:size] short:min-h-0 short:[--hero-gap:0px] sm:h-[calc(100svh-2rem)] sm:[--hero-gap:calc(var(--hero-card,200px)*0.86_+_1.25rem)] lg:h-[calc(100svh-2.5rem)] lg:rounded-[2.5rem] lg:[--hero-gap:0px]"
    >
      {/* Background: navy with a lighter centre, fine grain, and a teal glow
          that follows the pointer */}
      <NavyBackdrop />
      <motion.div
        aria-hidden
        style={{ x: glowX, y: glowY }}
        className="absolute left-[30%] top-[10%] -z-10 size-[70cqh] rounded-full bg-accent/20 blur-[120px]"
      />

      {/* Top-left brand: avatar + first name */}
      <motion.div
        className="absolute left-4 top-4 z-30 sm:left-6 sm:top-6 lg:left-8 lg:top-8"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : undefined}
        transition={{ ...intro.nav, ease: "easeOut" }}
      >
      <Link href="/" className="flex items-center gap-3">
        <span className="relative size-10 overflow-hidden rounded-full ring-2 ring-fg/90 lg:size-11">
          <Image src={site.avatar} alt="" fill sizes="44px" quality={95} className="object-cover" />
        </span>
        <span className="font-display text-2xl uppercase leading-none tracking-wide text-fg lg:text-[1.75rem]">{site.name.split(" ")[0]}</span>
      </Link>
      </motion.div>

      {/* Soft colour behind the panel, so the glass has something to bend */}
      <div
        aria-hidden
        className="absolute -right-[6%] top-[38%] -z-10 hidden size-[55cqh] rounded-full bg-[radial-gradient(circle,rgba(233,196,106,0.35),rgba(42,157,143,0.25)_45%,transparent_70%)] blur-3xl lg:block"
      />

      {/* Right side panel (desktop): iOS-style dark glass with the menu, intro
          and résumé. It sits above the portrait, so the shoulder shows
          blurred through it. */}
      <motion.div
        className="glass absolute bottom-3.5 right-3.5 top-3.5 z-30 hidden w-[min(27%,400px)] flex-col rounded-[1.75rem] px-7 pb-7 pt-7 lg:flex xl:px-8"
        initial={{ x: "115%" }}
        animate={ready ? { x: 0 } : undefined}
        transition={{ ...intro.panel, ease: EASE }}
      >
        <motion.div initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : undefined} transition={{ ...intro.nav, ease: "easeOut" }}>
          <PanelNav />
        </motion.div>
        <PanelContent />
      </motion.div>

      {/* Bottom-left (desktop): role line, View my work and Get in touch */}
      <motion.div
        className="absolute bottom-8 left-8 z-30 hidden lg:block"
        initial={{ opacity: 0, x: 40 }}
        animate={ready ? { opacity: 1, x: 0 } : undefined}
        transition={{ ...intro.actions, ease: EASE }}
      >
        <HeroActions />
      </motion.div>

      {/* Mobile: menu button top-right, intro card at the bottom */}
      <motion.div
        className="absolute right-4 top-4 z-30 sm:right-6 sm:top-6 lg:hidden"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : undefined}
        transition={{ ...intro.nav, ease: "easeOut" }}
      >
        <MobileMenu />
      </motion.div>
      <motion.div
        ref={cardRef}
        className="absolute inset-x-3 bottom-3 z-30 short:left-auto short:w-[46%] sm:inset-x-5 sm:bottom-5 lg:hidden"
        initial={{ opacity: 0, y: 40 }}
        animate={ready ? { opacity: 1, y: 0 } : undefined}
        transition={{ ...intro.actions, ease: EASE }}
      >
        <MobileIntroCard />
      </motion.div>

      {/* Giant name behind the portrait, sized like the reference: cap height
          ≈ 42% of the frame and ending before the side panel (≈ 62% of the
          width). Mobile fills the width instead. On load each letter rises
          from below the frame edge (cqh = frame height), left to right; the
          outer span keeps the pointer parallax separate from that. */}
      <h1 className="absolute inset-x-0 top-[12%] text-center short:right-[48%] short:top-[24%] lg:left-[3.5%] lg:right-auto lg:top-[19%] lg:text-left">
        <motion.span
          style={{ x: nameX, y: nameY }}
          className="block select-none font-display text-[min(46cqh,33cqw)] uppercase leading-[0.8] text-highlight short:text-[min(46cqh,16cqw)] lg:text-[min(46cqh,23cqw)]"
        >
          <span aria-hidden>
            {"Sandip".split("").map((ch, i) => (
              // CSS animation (.hero-letter in globals.css), so the letters
              // rise from the first paint instead of waiting for JavaScript.
              <span key={i} className="hero-letter inline-block" style={{ animationDelay: `${intro.name.delay + i * intro.name.stagger}s` }}>
                {ch}
              </span>
            ))}
          </span>
          <span className="sr-only">Sandip</span>
        </motion.span>
        <span className="sr-only"> Sarode, {site.role}</span>
      </h1>

      {/* The portrait, centred and in front of everything (clicks pass through).
          Taller than the frame on desktop, so the hair meets the top edge and
          the shoulders run off the bottom; it extends below the frame so the
          3D tilt never reveals its bottom edge. Phones and tablets: its base
          stands on the intro card (--hero-gap), so it shrinks to fit above it. */}
      {portrait && (
        <div className="pointer-events-none absolute bottom-[calc(var(--hero-gap)-5cqh)] left-1/2 z-20 h-[calc(100cqh-var(--hero-gap))] -translate-x-1/2 [perspective:1400px] short:left-[26%] lg:-bottom-[5%] lg:h-[min(120cqh,56cqw)]">
          {/* Rises from below on first paint (.hero-rise, CSS): it's the page's
              largest image, so it shouldn't wait for JavaScript to appear. */}
          <div className="hero-rise h-full">
          <motion.div
            style={{ x: portraitX, rotateX, rotateY }}
            className="h-full drop-shadow-[0_40px_60px_rgba(5,15,20,0.5)] [mask-image:linear-gradient(to_right,transparent,black_9%,black_91%,transparent)]"
          >
            <DepthPortrait
              src={site.portrait}
              depthSrc={site.portraitDepth}
              alt={`Illustrated portrait of ${site.name}`}
              width={portrait.width}
              height={portrait.height}
              mx={mx}
              my={my}
              sizes="(min-width: 1024px) 62vw, 125vw"
              className="h-full"
            />
          </motion.div>
          </div>
        </div>
      )}
    </section>
    </MotionConfig>
  );
}
