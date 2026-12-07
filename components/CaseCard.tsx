import Link from "next/link";
import ScreenImage from "@/components/ScreenImage";
import PharmaMock from "@/components/PharmaMock";
import type { CaseStudy } from "@/content/work";

export default function CaseCard({ study, total }: { study: CaseStudy; total: number }) {
  const isConcept = study.slug.startsWith("pharma");
  return (
    <article className="group grid gap-8 rounded-3xl border border-line bg-card p-5 transition hover:border-dim sm:p-7 lg:grid-cols-[1fr_1.25fr] lg:items-center">
      <div className="order-2 lg:order-1">
        <div className="flex items-center gap-3 font-mono text-xs text-dim">
          <span>
            {study.number} / {String(total).padStart(2, "0")}
          </span>
          <span className="h-px w-6 bg-line" />
          <span className="text-accent">{study.category}</span>
        </div>
        <h3 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">{study.title}</h3>
        <p className="mt-1 text-sm text-muted">{study.client}</p>
        <p className="mt-4 leading-relaxed text-muted text-pretty">{study.summary}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {study.tags.map((t) => (
            <li key={t} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex items-center justify-between gap-4 border-t border-line pt-5">
          <span className="font-mono text-sm text-fg">{study.scope}</span>
          <Link
            href={`/work/${study.slug}`}
            className="rounded-full bg-fg px-4 py-2 text-sm font-medium text-ink transition group-hover:bg-accent"
          >
            View case study <span className="sr-only">: {study.title}</span>→
          </Link>
        </div>
      </div>
      <Link href={`/work/${study.slug}`} className="order-1 block lg:order-2" tabIndex={-1} aria-hidden>
        {isConcept ? (
          <div className="pointer-events-none aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-ink-2 p-3 [&_.overflow-x-auto]:overflow-hidden">
            <PharmaMock compact />
          </div>
        ) : (
          <ScreenImage src={study.cover.src} alt={study.cover.alt} frame={study.cover.frame} link={false} />
        )}
      </Link>
    </article>
  );
}
