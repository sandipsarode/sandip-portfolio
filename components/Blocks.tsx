import FigmaEmbed from "@/components/FigmaEmbed";
import PharmaMock from "@/components/PharmaMock";
import ScreenImage from "@/components/ScreenImage";
import type { Block } from "@/content/work";

const bullet = <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />;

export default function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-8">
      {blocks.map((b, i) => (
        <BlockView key={i} block={b} />
      ))}
    </div>
  );
}

function BlockView({ block: b }: { block: Block }) {
  switch (b.type) {
    case "p":
      return <p className="max-w-3xl text-lg leading-relaxed text-muted text-pretty">{b.text}</p>;

    case "list":
      return (
        <ul className="max-w-3xl space-y-3 text-muted">
          {b.items.map((it) => (
            <li key={it} className="flex gap-3 leading-relaxed">
              {bullet}
              <span>{it}</span>
            </li>
          ))}
        </ul>
      );

    case "image":
      return <ScreenImage src={b.src} alt={b.alt} frame={b.frame} caption={b.caption} tall={b.tall} />;

    case "imageRow":
      return (
        <div className="grid gap-6 md:grid-cols-2">
          {b.images.map((im) => (
            <ScreenImage key={im.src} src={im.src} alt={im.alt} frame={im.frame} caption={im.caption} tall mobile={im.mobile} />
          ))}
        </div>
      );

    case "stats":
      return (
        <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {b.items.map((s) => (
            <div key={s.label} className="rounded-2xl border border-line bg-card p-5">
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-3xl font-semibold tracking-tight">{s.value}</dd>
              <dd className="mt-1 text-sm text-muted">{s.label}</dd>
            </div>
          ))}
        </dl>
      );

    case "cards":
      return (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {b.items.map((c) => (
            <div key={c.title} className="rounded-2xl border border-line bg-card p-5">
              <h4 className="font-semibold">{c.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-muted">{c.text}</p>
            </div>
          ))}
        </div>
      );

    case "flow":
      return (
        <div className="space-y-6">
          {b.lanes.map((lane) => (
            <div key={lane.title}>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-dim">{lane.title}</p>
              <ol className="mt-3 grid gap-3 md:grid-cols-4">
                {lane.steps.map((s, i) => (
                  <li key={s.title} className="relative rounded-2xl border border-line bg-card p-4">
                    <p className="text-sm font-semibold">{s.title}</p>
                    <p className="mt-1.5 text-sm leading-snug text-muted">{s.text}</p>
                    {i < lane.steps.length - 1 && (
                      <span
                        aria-hidden
                        className="absolute -right-3 top-1/2 z-10 hidden size-6 -translate-y-1/2 place-items-center rounded-full border border-line bg-ink text-xs text-accent md:grid"
                      >
                        →
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      );

    case "timers":
      return (
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-dim">4 · If nobody acts</p>
          <ol className="mt-3 grid gap-3 md:grid-cols-3">
            {b.items.map((t) => (
              <li key={t.when} className="flex items-center gap-4 rounded-2xl border border-accent/30 bg-accent/5 p-4">
                <span className="font-mono text-lg font-semibold text-accent">{t.when}</span>
                <span className="text-sm text-fg">{t.what}</span>
              </li>
            ))}
          </ol>
        </div>
      );

    case "decisions":
      return (
        <div className="space-y-4">
          {b.items.map((d, i) => (
            <article key={d.title} className="rounded-2xl border border-line bg-card p-6">
              <div className="flex items-start gap-4">
                <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                <div className="flex-1">
                  <h4 className="text-lg font-semibold">{d.title}</h4>
                  <dl className="mt-4 grid gap-4 md:grid-cols-3">
                    <div>
                      <dt className="text-xs font-medium uppercase tracking-wider text-dim">Problem</dt>
                      <dd className="mt-1.5 text-sm leading-relaxed text-muted">{d.problem}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium uppercase tracking-wider text-dim">Decision</dt>
                      <dd className="mt-1.5 text-sm leading-relaxed text-fg">{d.decision}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium uppercase tracking-wider text-dim">Why it holds</dt>
                      <dd className="mt-1.5 text-sm leading-relaxed text-muted">{d.why}</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </article>
          ))}
        </div>
      );

    case "story":
      return (
        <div className="max-w-3xl rounded-2xl border border-line bg-card p-6">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-dim">{b.title}</p>
          <p className="mt-4 text-lg leading-relaxed">{b.story}</p>
          <p className="mt-6 text-xs font-medium uppercase tracking-wider text-dim">Acceptance criteria</p>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            {b.criteria.map((c) => (
              <li key={c} className="flex gap-3">
                <span className="mt-0.5 text-accent" aria-hidden>✓</span>
                <span>{c}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 border-t border-line pt-4 font-mono text-xs text-dim">{b.links}</p>
        </div>
      );

    case "tree":
      return (
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          {b.items.map((t) => (
            <div key={t.area} className="rounded-2xl border border-line bg-card p-5">
              <p className="text-lg font-semibold">{t.area}</p>
              <p className="text-xs text-dim">{t.who}</p>
              <ul className="mt-4 space-y-2 border-l border-line pl-4 text-sm text-muted">
                {t.screens.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      );

    case "note":
      return (
        <p className="max-w-3xl rounded-xl border border-dashed border-line px-4 py-3 text-sm text-muted">
          {b.text}
        </p>
      );

    case "figma":
      return <FigmaEmbed url={b.url} title={b.title} />;

    case "pharmaMock":
      return <PharmaMock />;
  }
}
