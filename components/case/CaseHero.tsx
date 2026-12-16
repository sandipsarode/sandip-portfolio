import Link from "next/link";
import RevealLine from "@/components/home/RevealLine";
import RollText from "@/components/ui/RollText";
import type { CaseStudy } from "@/content/work";
import { mono, pad, wrap } from "./layout";

// Top of a case study: back link and position, the project's name set very
// large, a one-line statement of what it is, and the scope on the right.
export default function CaseHero({ study, index, total }: { study: CaseStudy; index: number; total: number }) {
  const name = study.showcase?.name ?? study.title;
  // First sentence of the card blurb: what the product does, in one line.
  const lead = (study.showcase?.blurb ?? study.summary).split(". ")[0].replace(/\.$/, "") + ".";
  return (
    <header className={`${wrap} pt-28 sm:pt-32 lg:pt-36`}>
      <div className="flex items-center justify-between">
        <Link
          href="/work"
          className="tap group/roll border-b border-ink pb-0.5 text-[14px] font-semibold text-ink"
        >
          <RollText>All work</RollText>
        </Link>
        <p className={mono}>
          {pad(index + 1)} / {pad(total)}
        </p>
      </div>

      <h1 className="mt-10 font-heading text-[clamp(3.4rem,10.5vw,10.5rem)] font-semibold leading-[0.9] tracking-[-0.055em] text-ink sm:mt-14">
        <RevealLine text={name} />
      </h1>

      <div className="mt-8 flex flex-col gap-6 lg:mt-10 lg:flex-row lg:items-end lg:justify-between">
        <p className="max-w-[30ch] font-heading text-[clamp(1.45rem,2.5vw,2.4rem)] font-medium leading-[1.12] tracking-[-0.03em] text-ink">
          {lead}
        </p>
        <p className={`${mono} leading-relaxed lg:text-right`}>
          {study.category}
          <br />
          {study.scope}
        </p>
      </div>
    </header>
  );
}
