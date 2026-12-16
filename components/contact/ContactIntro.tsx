import RevealLine from "@/components/home/RevealLine";
import RollText from "@/components/ui/RollText";
import ContactForm from "./ContactForm";
import CopyEmail from "./CopyEmail";
import { contactPage, site } from "@/content/site";
import { mono, wrap } from "@/components/case/layout";

// Top of the contact page: the headline, email and a few facts on the left,
// the form in a white card on the right.
export default function ContactIntro() {
  const c = contactPage;
  return (
    <section className={`${wrap} pt-28 sm:pt-32 lg:pt-40`}>
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16 xl:gap-24">
        <div className="flex flex-col">
          <h1 className="font-heading text-[clamp(2.8rem,6vw,6.4rem)] font-semibold leading-[0.95] tracking-[-0.055em] text-ink">
            {c.lines.map((l) => (
              <RevealLine key={l} text={l} />
            ))}
          </h1>
          <p className="mt-6 max-w-[34ch] text-[clamp(1.05rem,1.3vw,1.25rem)] leading-relaxed text-ink/70">{c.intro}</p>

          <div className="mt-12 lg:mt-auto lg:pt-16">
            <p className={mono}>Email</p>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-3">
              <a
                href={`mailto:${site.email}`}
                className="break-all font-heading text-[clamp(1.5rem,2.6vw,2.5rem)] font-semibold tracking-[-0.035em] text-ink decoration-2 underline-offset-[6px] hover:underline"
              >
                {site.email}
              </a>
              <CopyEmail email={site.email} />
            </div>

            {site.phone && (
              <>
                <p className={`${mono} mt-8`}>Phone</p>
                <a
                  href={`tel:${site.phone.replace(/\s/g, "")}`}
                  className="mt-2 inline-block font-heading text-[clamp(1.5rem,2.6vw,2.5rem)] font-semibold tracking-[-0.035em] text-ink decoration-2 underline-offset-[6px] hover:underline"
                >
                  {site.phone}
                </a>
              </>
            )}

            <dl className="mt-10 grid gap-6 sm:grid-cols-2">
              {c.facts.map((f) => (
                <div key={f.label} className="border-t border-ink/15 pt-4">
                  <dt className={mono}>{f.label}</dt>
                  <dd className="mt-2 text-[15px] font-medium leading-snug text-ink">{f.value}</dd>
                </div>
              ))}
              <div className="border-t border-ink/15 pt-4">
                <dt className={mono}>Now</dt>
                <dd className="mt-2 flex items-center gap-2 text-[15px] font-medium text-ink">
                  <span aria-hidden className="size-2 rounded-full bg-[#3ecf72] shadow-[0_0_10px_#3ecf72]" />
                  {site.availability}
                </dd>
              </div>
              <div className="border-t border-ink/15 pt-4">
                <dt className={mono}>Elsewhere</dt>
                <dd className="mt-2 flex gap-5 text-[15px] font-semibold text-ink">
                  <a href={site.linkedin} target="_blank" rel="noreferrer" className="tap group/roll border-b border-ink pb-0.5">
                    <RollText>LinkedIn ↗</RollText>
                  </a>
                  <a href={site.github} target="_blank" rel="noreferrer" className="tap group/roll border-b border-ink pb-0.5">
                    <RollText>GitHub ↗</RollText>
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
