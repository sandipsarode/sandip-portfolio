import RevealLine from "@/components/home/RevealLine";
import { stats, workPage } from "@/content/site";
import { caseStudies } from "@/content/work";
import { mono, pad, split, wrap } from "@/components/case/layout";

// Top of /work: the headline with the project count, a short intro, and a
// row of numbers picked from site.stats by label (content/site.ts, workPage).
export default function WorkIntro() {
  const count = caseStudies.filter((c) => c.showcase).length;
  const picked = workPage.stats.map((l) => stats.find((s) => s.label === l)).filter((s) => !!s);
  return (
    <header className={`${wrap} pt-28 sm:pt-32 lg:pt-40`}>
      <h1 className="font-heading text-[clamp(2.9rem,7vw,8rem)] font-semibold leading-[0.95] tracking-[-0.055em] text-ink">
        <RevealLine
          text={workPage.title}
          after={
            <sup className="relative -top-[0.1em] ml-[0.12em] align-super font-mono text-[0.24em] font-normal tracking-normal text-ink/55">
              ({pad(count)})
            </sup>
          }
        />
      </h1>
      <div className={`${split} mt-8 lg:mt-12`}>
        <p className="text-[clamp(1.05rem,1.25vw,1.25rem)] leading-relaxed text-ink/75 lg:col-start-2 lg:max-w-[40rem]">
          {workPage.intro}
        </p>
      </div>
      <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 lg:mt-20 lg:grid-cols-4">
        {picked.map((s) => (
          <div key={s.label} className="flex flex-col-reverse justify-end border-t border-ink/15 pt-4">
            <dt className={`${mono} mt-3`}>{s.label}</dt>
            <dd className="font-heading text-[clamp(2rem,3.4vw,3.25rem)] font-semibold leading-none tracking-[-0.04em] text-ink">
              {s.value}
            </dd>
          </div>
        ))}
      </dl>
    </header>
  );
}
