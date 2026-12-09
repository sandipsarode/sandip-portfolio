import RevealLine from "@/components/home/RevealLine";
import ArrowPillButton from "@/components/ui/ArrowPillButton";
import { about, site } from "@/content/site";
import { split, wrap } from "@/components/case/layout";

// Top of the About page: the two-line headline across the page, then a short
// intro and the contact button, lined up with where the photo below starts.
export default function AboutHero() {
  const { hero } = about;
  return (
    <header className={`${wrap} pt-28 sm:pt-32 lg:pt-40`}>
      <h1 className="font-heading text-[clamp(2.7rem,6.3vw,7.5rem)] font-semibold leading-[0.95] tracking-[-0.055em] text-ink">
        {hero.lines.map((l) => (
          <RevealLine key={l} text={l} className="lg:whitespace-nowrap" />
        ))}
      </h1>
      <div className={`${split} mt-8 lg:mt-12`}>
        <div className="lg:col-start-2 lg:max-w-[36rem]">
          <p className="text-[clamp(1.05rem,1.25vw,1.25rem)] leading-relaxed text-ink/75">{hero.intro}</p>
          <ArrowPillButton
            href={`mailto:${site.email}`}
            label={hero.button}
            arrow="right"
            tone="teal"
            className="mt-7 w-fit"
          />
        </div>
      </div>
    </header>
  );
}
