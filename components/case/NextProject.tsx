"use client";

import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/ssr";
import { Laptop, Phone, Tablet, grain } from "@/components/home/DeviceShowcase";
import { useCursorBubble } from "@/components/ui/CursorBubble";
import type { CaseStudy } from "@/content/work";
import { pad, wrap } from "./layout";

// The next case study as one big card at the end of the page. The whole card
// is the link; a "Next case" bubble takes over the cursor on hover.
export default function NextProject({ study, index, total }: { study: CaseStudy; index: number; total: number }) {
  const s = study.showcase;
  const { handlers, bubble } = useCursorBubble({
    color: "var(--color-coral)",
    label: (
      <>
        Next
        <br />
        case
      </>
    ),
  });
  if (!s) return null;
  const isPhone = s.visual.second.device === "phone";

  return (
    <section className={`${wrap} mt-32 pb-24 lg:mt-48 lg:pb-32`}>
      <Link
        href={`/work/${study.slug}`}
        data-sheet
        prefetch
        {...handlers}
        className="group relative block aspect-[4/5] overflow-hidden rounded-[1.25rem] sm:aspect-[16/10] sm:rounded-[1.75rem] lg:aspect-[16/8] [@media(hover:hover)]:cursor-none"
        style={{ background: s.visual.bg }}
      >
        <div className="absolute inset-0 opacity-[0.08] mix-blend-overlay" style={{ backgroundImage: grain }} />

        <div className="absolute bottom-[26%] right-[-6%] w-[88%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-3 sm:bottom-[14%] sm:right-[6%] sm:w-[54%]">
          <Laptop {...s.visual.main} sizes="(min-width: 1024px) 45vw, 85vw" />
          <div className={`absolute ${isPhone ? "-bottom-[10%] -left-[10%] w-[22%]" : "-bottom-[12%] -left-[18%] w-[40%]"}`}>
            {isPhone ? <Phone {...s.visual.second} /> : <Tablet {...s.visual.second} />}
          </div>
        </div>

        {/* Keep the type readable over the devices */}
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/55 to-transparent" />

        <div className="absolute inset-x-5 top-5 flex justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-white/70 sm:inset-x-7 sm:top-7">
          <span>Next project</span>
          <span>
            {pad(index + 1)} / {pad(total)}
          </span>
        </div>

        <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-6 sm:inset-x-7 sm:bottom-7">
          <div>
            <p className="font-heading text-[clamp(2.8rem,8vw,8rem)] font-semibold leading-[0.9] tracking-[-0.055em] text-white">
              {s.name}
            </p>
            <p className="mt-3 text-[14px] text-white/75 sm:text-[15px]">{s.subtitle}</p>
          </div>
          <span className="flex shrink-0 items-center gap-3 rounded-full bg-coral py-1.5 pl-5 pr-1.5 text-[15px] font-semibold text-ink">
            Next case
            <span className="grid size-9 place-items-center rounded-full bg-ink text-coral">
              <ArrowRight size={18} weight="bold" aria-hidden />
            </span>
          </span>
        </div>
        {bubble}
      </Link>
    </section>
  );
}
