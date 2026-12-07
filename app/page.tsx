import Image from "next/image";
import Link from "next/link";
import Accent from "@/components/Accent";
import CaseCard from "@/components/CaseCard";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ContactSection from "@/components/ContactSection";
import { caseStudies } from "@/content/work";
import { clients, experience, hero, process, site, skills, stats } from "@/content/site";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 -top-40 size-[640px] rounded-full bg-accent/10 blur-3xl"
        />
        <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-16 pt-14 sm:px-8 md:pt-20 lg:grid-cols-[1.35fr_1fr] lg:items-center lg:gap-16">
          <div className="animate-rise">
            <p className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-xs text-muted">
              <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden />
              {hero.eyebrow}
            </p>
            <h1 className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-6xl">
              <Accent text={hero.headline} />
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted text-pretty">{hero.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/work"
                className="rounded-full bg-accent px-5 py-3 text-sm font-semibold text-accent-ink transition hover:bg-accent-strong"
              >
                View case studies
              </Link>
              <a
                href={site.cv}
                className="rounded-full border border-line px-5 py-3 text-sm font-medium transition hover:border-fg"
              >
                Download CV
              </a>
            </div>
            <p className="mt-8 text-sm text-dim">Currently: {site.current}</p>
          </div>

          <div className="relative mx-auto w-full max-w-sm animate-rise [animation-delay:120ms] lg:max-w-none">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line">
              <Image
                src={site.photo}
                alt={`Portrait of ${site.name}`}
                fill
                priority
                sizes="(min-width: 1024px) 420px, 90vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-5 left-5 right-5 rounded-2xl border border-line bg-ink/85 p-4 backdrop-blur-md">
              <p className="text-sm font-medium">{site.name}</p>
              <p className="text-xs text-muted">{site.role} · {site.location}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Proof strip */}
      <section aria-label="Highlights" className="border-y border-line-soft bg-ink-2">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px px-5 sm:px-8 md:grid-cols-5">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 60} className="py-8 pr-4">
              <p className="text-3xl font-semibold tracking-tight">{s.value}</p>
              <p className="mt-1 text-sm text-muted">{s.label}</p>
            </Reveal>
          ))}
        </div>
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-8 gap-y-2 border-t border-line-soft px-5 py-5 text-sm sm:px-8">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-dim">Delivered for</span>
          {clients.map((c) => (
            <span key={c} className="text-muted">{c}</span>
          ))}
        </div>
      </section>

      {/* Selected work */}
      <section id="work" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Selected work"
            title="Two live platforms and one domain concept"
            intro="Each case study shows the whole job: research, requirements, flows, design decisions, screens and delivery."
          />
        </Reveal>
        <div className="mt-12 space-y-6">
          {caseStudies.map((study) => (
            <Reveal key={study.slug}>
              <CaseCard study={study} total={caseStudies.length} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Process */}
      <section id="process" className="border-t border-line-soft bg-ink-2">
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="How I work"
              title="From the first workshop to go-live"
              intro="The same four steps on every project, so nothing gets designed before it is understood, and nothing ships before it is tested."
            />
          </Reveal>
          <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {process.map((p, i) => (
              <Reveal as="li" key={p.step} delay={i * 80} className="rounded-2xl border border-line bg-card p-6">
                <p className="font-mono text-sm text-accent">{p.step}</p>
                <h3 className="mt-6 text-xl font-semibold">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{p.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Skills */}
      <section className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <Reveal>
          <SectionHeading eyebrow="Skills" title="Analysis, design and delivery" />
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((g, i) => (
            <Reveal key={g.group} delay={i * 60} className="rounded-2xl border border-line p-6">
              <h3 className="font-semibold">{g.group}</h3>
              <ul className="mt-4 space-y-2 text-sm text-muted">
                {g.items.map((it) => (
                  <li key={it} className="flex gap-2">
                    <span className="text-accent" aria-hidden>·</span>
                    {it}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="border-t border-line-soft">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[1fr_2fr]">
          <Reveal>
            <SectionHeading eyebrow="Experience" title="Where I've worked" />
            <a href={site.cv} className="mt-6 inline-block text-sm text-accent hover:underline">
              Full CV (PDF) ↗
            </a>
          </Reveal>
          <ol className="space-y-4">
            {experience.map((e) => (
              <Reveal as="li" key={e.company} className="rounded-2xl border border-line p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-semibold">{e.role}</h3>
                  <span className="font-mono text-xs text-dim">{e.period}</span>
                </div>
                <p className="text-sm text-muted">{e.company}</p>
                {e.points.length > 0 && (
                  <ul className="mt-4 space-y-2 text-sm text-muted">
                    {e.points.map((p) => (
                      <li key={p} className="flex gap-2">
                        <span className="text-accent" aria-hidden>·</span>
                        {p}
                      </li>
                    ))}
                  </ul>
                )}
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
