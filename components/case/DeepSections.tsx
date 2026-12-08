import Blocks from "@/components/Blocks";
import RevealLine from "@/components/home/RevealLine";
import type { Section } from "@/content/work";
import { label as labelCls, mono, pad, wrap } from "./layout";

// The full case study under the editorial top: every section from the
// content file, each with its label pinned on the left while it scrolls.
// The blocks were drawn for the dark theme; `.case-light` re-maps the theme
// colours (see globals.css) so they sit on the cream page.
export default function DeepSections({ sections }: { sections: Section[] }) {
  return (
    <section aria-labelledby="story-heading" className={`${wrap} mt-32 lg:mt-48`}>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <h2
          id="story-heading"
          className="font-heading text-[clamp(2.6rem,6vw,6.25rem)] font-semibold leading-[0.95] tracking-[-0.05em] text-ink"
        >
          <RevealLine text="The full story" />
        </h2>
        <p className="max-w-[40ch] leading-relaxed text-ink/60 lg:pb-2 lg:text-right">
          Research, requirements, decisions and delivery, in detail.
        </p>
      </div>

      <div className="mt-12 lg:mt-16">
        {sections.map((s, i) => (
          <article key={s.id} id={s.id} className="scroll-mt-28 border-t border-ink/12 py-12 lg:py-16">
            {/* Side by side only from xl: the blocks need the width (4-up cards, flow lanes). */}
            <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] xl:gap-12">
              <div>
                <div className="flex items-baseline gap-3 xl:sticky xl:top-28 xl:block">
                  <p className={mono}>{pad(i + 1)}</p>
                  <p className={`${labelCls} xl:mt-2`}>{s.eyebrow}</p>
                </div>
              </div>
              <div className="min-w-0">
                <h3 className="max-w-[24ch] font-heading text-[clamp(1.7rem,2.9vw,2.9rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-ink">
                  {s.title}
                </h3>
                <div className="case-light mt-8">
                  <Blocks blocks={s.blocks} />
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
