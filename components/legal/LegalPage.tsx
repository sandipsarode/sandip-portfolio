import type { ReactNode } from "react";
import RevealLine from "@/components/home/RevealLine";
import { mono, split, wrap } from "@/components/case/layout";
import { site } from "@/content/site";
import type { LegalDoc } from "@/content/legal";

// The privacy policy and terms pages (text in content/legal.ts): a big
// headline, the last-updated date, then each section as a heading on the left
// and its paragraphs on the right, like the case studies.

// Turns the site's email address inside a paragraph into a mailto link.
function withEmail(text: string): ReactNode {
  const parts = text.split(site.email);
  return parts.map((part, i) => (
    <span key={i}>
      {part}
      {i < parts.length - 1 && (
        <a
          href={`mailto:${site.email}`}
          className="font-medium text-ink underline underline-offset-4 hover:text-ink/70"
        >
          {site.email}
        </a>
      )}
    </span>
  ));
}

export default function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <article className={`${wrap} pb-32 pt-28 sm:pt-32 lg:pb-48 lg:pt-40`}>
      <header>
        <h1 className="font-heading text-[clamp(2.9rem,7vw,8rem)] font-semibold leading-[0.95] tracking-[-0.055em] text-ink">
          <RevealLine text={doc.title} />
        </h1>
        <div className={`${split} mt-8 lg:mt-12`}>
          <p className={mono}>Last updated · {doc.updated}</p>
          <p className="text-[clamp(1.05rem,1.25vw,1.25rem)] leading-relaxed text-ink/75 lg:max-w-[40rem]">
            {withEmail(doc.intro)}
          </p>
        </div>
      </header>

      <div className="mt-16 lg:mt-24">
        {doc.sections.map((s) => (
          <section
            key={s.heading}
            className={`${split} border-t border-ink/15 py-8 lg:py-10`}
          >
            <h2 className="font-heading text-[1.2rem] font-semibold tracking-[-0.02em] text-ink sm:text-[1.35rem]">
              {s.heading}
            </h2>
            <div className="space-y-4 text-[16px] leading-relaxed text-ink/75 sm:text-[17px] lg:max-w-[40rem]">
              {s.paragraphs.map((p) => (
                <p key={p}>{withEmail(p)}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}
