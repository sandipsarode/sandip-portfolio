import Reveal from "@/components/Reveal";
import { site } from "@/content/site";

export default function ContactSection() {
  return (
    <section id="contact" className="border-t border-line-soft bg-ink-2">
      <div className="mx-auto max-w-6xl px-5 py-24 text-center sm:px-8">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">Contact</p>
          <h2 className="mx-auto mt-4 max-w-2xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            Have a product that needs <span className="text-accent">clear requirements and better screens?</span>
          </h2>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a
              href={`mailto:${site.email}`}
              className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-ink transition hover:bg-accent-strong"
            >
              {site.email}
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-line px-6 py-3 text-sm font-medium transition hover:border-fg"
            >
              LinkedIn ↗
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
