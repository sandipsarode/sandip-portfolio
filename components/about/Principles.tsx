import RevealLine from "@/components/home/RevealLine";
import WordReveal from "@/components/ui/WordReveal";
import { about } from "@/content/site";
import { mono, pad, wrap } from "@/components/case/layout";

// "What I hold to": four ruled rows. The first word of each is solid; the
// rest of the line lights up word by word as it scrolls in.
export default function Principles() {
  const { principles } = about;
  const total = principles.items.length;
  return (
    <section className={`${wrap} mt-32 lg:mt-48`} aria-labelledby="principles-heading">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <h2
          id="principles-heading"
          className="font-heading text-[clamp(2.6rem,6vw,6.25rem)] font-semibold leading-[0.95] tracking-[-0.05em] text-ink"
        >
          <RevealLine text={principles.heading} />
        </h2>
        <p className="max-w-[30ch] text-ink/60 lg:pb-2 lg:text-right">{principles.note}</p>
      </div>

      <ol className="mt-10 border-t-2 border-ink lg:mt-14">
        {principles.items.map((p, i) => (
          <li
            key={p.word}
            className="grid gap-3 border-b border-ink/12 py-8 sm:py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)_minmax(0,1.25fr)] lg:items-baseline lg:gap-10 lg:py-12"
          >
            <p className={mono}>
              {pad(i + 1)} / {pad(total)}
            </p>
            <h3 className="font-heading text-[clamp(1.8rem,3.4vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.04em] text-ink">
              {p.word} <WordReveal text={p.rest} offset={["start 92%", "end 62%"]} from={0.18} />
            </h3>
            <p className="max-w-[34ch] text-[15px] leading-relaxed text-ink/60 lg:justify-self-end lg:text-right">{p.note}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
