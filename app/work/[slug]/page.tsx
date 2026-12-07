import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Blocks from "@/components/Blocks";
import ContactSection from "@/components/ContactSection";
import Reveal from "@/components/Reveal";
import ScreenImage from "@/components/ScreenImage";
import PharmaMock from "@/components/PharmaMock";
import { caseStudies, getCaseStudy } from "@/content/work";

// The whole page (and the 404 decision) depends on the slug, so there is no
// slug-independent shell to prefetch; let this route render per navigation.
export const instant = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata(props: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  return { title: study.title, description: study.summary };
}

export default async function CaseStudyPage(props: PageProps<"/work/[slug]">) {
  const { slug } = await props.params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const index = caseStudies.findIndex((c) => c.slug === study.slug);
  const next = caseStudies[(index + 1) % caseStudies.length];
  const isConcept = study.slug.startsWith("pharma");

  return (
    <>
      <article>
        {/* Header */}
        <header className="mx-auto max-w-6xl px-5 pt-14 sm:px-8 md:pt-20">
          <Link href="/work" className="text-sm text-muted hover:text-fg">
            ← All work
          </Link>
          <p className="mt-8 font-mono text-xs uppercase tracking-[0.18em] text-accent">
            {study.number} · {study.category}
          </p>
          <h1 className="mt-4 max-w-4xl text-4xl font-semibold leading-[1.05] tracking-tight text-balance sm:text-6xl">
            {study.title}
          </h1>
          <p className="mt-3 text-muted">{study.client}</p>
          <p className="mt-8 max-w-3xl text-xl leading-relaxed text-muted text-pretty">{study.summary}</p>

          <dl
            className={`mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 ${
              study.facts.length % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-4"
            }`}
          >
            {study.facts.map((f) => (
              <div key={f.label} className="bg-ink-2 p-5">
                <dt className="text-xs uppercase tracking-wider text-dim">{f.label}</dt>
                <dd className="mt-1.5 text-sm">
                  {f.href ? (
                    <a href={f.href} target="_blank" rel="noreferrer" className="text-accent hover:underline">
                      {f.value} ↗
                    </a>
                  ) : (
                    f.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </header>

        <div className="mx-auto mt-10 max-w-6xl px-5 sm:px-8">
          {isConcept ? (
            <PharmaMock />
          ) : (
            <ScreenImage src={study.cover.src} alt={study.cover.alt} frame={study.cover.frame} priority />
          )}
        </div>

        {/* Highlights */}
        <div className="mx-auto mt-10 max-w-6xl px-5 sm:px-8">
          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {study.highlights.map((h) => (
              <div key={h.label} className="rounded-2xl border border-line p-5">
                <dt className="sr-only">{h.label}</dt>
                <dd className="text-3xl font-semibold tracking-tight">{h.value}</dd>
                <dd className="mt-1 text-sm text-muted">{h.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Body with section nav */}
        <div className="mx-auto mt-20 grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[200px_1fr]">
          <nav aria-label="Case study sections" className="hidden lg:block">
            <ul className="sticky top-24 space-y-2 border-l border-line pl-4 text-sm">
              {study.sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-muted transition hover:text-fg">
                    {s.eyebrow}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="min-w-0 space-y-24 pb-24">
            {study.sections.map((s) => (
              <Reveal as="section" key={s.id}>
                <div id={s.id} className="scroll-mt-24">
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">{s.eyebrow}</p>
                  <h2 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight text-balance">{s.title}</h2>
                  <div className="mt-8">
                    <Blocks blocks={s.blocks} />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Next */}
        <div className="border-t border-line-soft">
          <Link
            href={`/work/${next.slug}`}
            className="group mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-14 sm:px-8"
          >
            <span>
              <span className="block font-mono text-xs uppercase tracking-[0.18em] text-dim">Next case study</span>
              <span className="mt-2 block text-2xl font-semibold tracking-tight transition group-hover:text-accent sm:text-3xl">
                {next.title}
              </span>
            </span>
            <span className="text-3xl text-accent transition group-hover:translate-x-1" aria-hidden>→</span>
          </Link>
        </div>
      </article>
      <ContactSection />
    </>
  );
}
