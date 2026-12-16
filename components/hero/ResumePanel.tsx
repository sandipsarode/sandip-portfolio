"use client";

import { ArrowUpRight } from "@phosphor-icons/react";
import { motion } from "motion/react";
import Accent from "@/components/Accent";
import DownloadCvButton from "@/components/ui/DownloadCvButton";
import { EASE, intro } from "@/components/hero/intro";
import { hero, site } from "@/content/site";
import { useSiteReady } from "@/lib/site-ready";

// Content of the glass side panel on the home hero: intro headline, résumé
// card, PDF link and availability. MobileIntroCard is the compact version
// shown at the bottom of the frame on phones.

function Intro({ className = "" }: { className?: string }) {
  return (
    <p className={`font-heading font-semibold leading-[1.08] tracking-[-0.02em] text-fg text-balance ${className}`}>
      <Accent text={`${hero.greeting} ${hero.headline}`} />
    </p>
  );
}

function Availability() {
  return (
    <div>
      <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-highlight">
        <span className="relative flex size-2" aria-hidden>
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
          <span className="relative inline-flex size-2 rounded-full bg-accent" />
        </span>
        Available for work
      </p>
      <p className="mt-1.5 text-sm text-fg/70">{site.availability}</p>
    </div>
  );
}

export function PanelContent() {
  const ready = useSiteReady();
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <Intro className="mt-[14%] text-[clamp(1.5rem,1.1rem+0.9vw,2.1rem)]" />

      <div className="flex-1" />

      {/* Résumé block fades in last, after the panel has landed */}
      <motion.div
        className="flex flex-col"
        initial={{ opacity: 0, y: 12 }}
        animate={ready ? { opacity: 1, y: 0 } : undefined}
        transition={{ ...intro.resume, ease: EASE }}
      >
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg/75">Résumé</p>
      <div className="glass-strong mt-3 rounded-2xl p-5">
        <p className="text-xl font-semibold tracking-tight text-fg">{site.fullName}</p>
        <p className="mt-1 text-sm text-fg/85">
          {site.role} · {site.company}
        </p>
        <DownloadCvButton className="mt-5" />
      </div>

      <a
        href={site.cv}
        target="_blank"
        rel="noreferrer"
        className="mt-4 inline-flex items-center gap-1.5 self-start font-mono text-[11px] uppercase tracking-[0.18em] text-fg/75 transition hover:text-fg"
      >
        View PDF · {site.cvPages} pages
        <ArrowUpRight size={13} weight="bold" aria-hidden />
      </a>

      <div className="mt-5 border-t border-white/15 pt-5">
        <Availability />
      </div>
      </motion.div>
    </div>
  );
}

// Kept compact so the portrait above it has room: the headline shrinks on
// short screens, the two CV links share a row, and availability is one line.
export function MobileIntroCard() {
  return (
    <div className="glass rounded-3xl bg-ink/65 p-4 sm:p-5">
      <Intro className="text-[clamp(1.1rem,min(3.6svh,6.6vw),1.45rem)] short:text-[clamp(1rem,2.2vw,1.3rem)]" />
      <div className="mt-4 flex items-center gap-3 min-[360px]:gap-4">
        <DownloadCvButton className="flex-1 sm:flex-none" />
        <a
          href={site.cv}
          target="_blank"
          rel="noreferrer"
          aria-label="View the CV as a PDF"
          className="tap inline-flex shrink-0 items-center gap-1 font-mono text-[11px] uppercase tracking-[0.18em] text-fg/75"
        >
          {/* Under 360px there's only room for "PDF" beside the button */}
          <span className="max-[359px]:hidden">View&nbsp;</span>PDF
          <ArrowUpRight size={13} weight="bold" aria-hidden />
        </a>
      </div>
      <p className="mt-3.5 flex items-center gap-2 truncate text-[13px] text-fg/70">
        <span className="relative flex size-2 shrink-0" aria-hidden>
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
          <span className="relative inline-flex size-2 rounded-full bg-accent" />
        </span>
        <span className="truncate">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-highlight">Available</span>
          <span aria-hidden> · </span>
          {site.availability}
        </span>
      </p>
    </div>
  );
}
