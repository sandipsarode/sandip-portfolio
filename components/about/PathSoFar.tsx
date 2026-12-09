import RevealLine from "@/components/home/RevealLine";
import DownloadCvButton from "@/components/ui/DownloadCvButton";
import { about, education, experience } from "@/content/site";
import { label, mono, split, wrap } from "@/components/case/layout";

// "The path so far": each role as a ruled row, then education, certificates
// and languages, and the CV.
export default function PathSoFar() {
  const { path } = about;
  return (
    <section className={`${wrap} mt-32 lg:mt-48`} aria-labelledby="path-heading">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <h2
          id="path-heading"
          className="font-heading text-[clamp(2.6rem,6vw,6.25rem)] font-semibold leading-[0.95] tracking-[-0.05em] text-ink"
        >
          <RevealLine text={path.heading} />
        </h2>
        <p className="max-w-[34ch] text-ink/60 lg:pb-2 lg:text-right">{path.note}</p>
      </div>

      <ol className="mt-10 border-t-2 border-ink lg:mt-14">
        {experience.map((e) => (
          <li key={e.company} className={`${split} border-b border-ink/12 py-7 lg:items-baseline lg:py-9`}>
            <p className={mono}>{e.period}</p>
            <div className="grid gap-2 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] md:gap-10">
              <div>
                <h3 className="font-heading text-[clamp(1.35rem,2vw,1.9rem)] font-semibold leading-tight tracking-[-0.03em] text-ink">
                  {e.role}
                </h3>
                <p className="mt-1 text-ink/60">{e.company}</p>
              </div>
              <p className="max-w-[48ch] leading-relaxed text-ink/70">{e.short}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
        <div>
          <p className={mono}>Education</p>
          <p className={`${label} mt-3`}>{education.degree}</p>
          <p className="mt-1 text-ink/60">{education.school}</p>
          <p className="mt-1 font-mono text-[12px] text-ink/50">
            {education.period} · CGPA {education.cgpa}
          </p>
        </div>
        <div>
          <p className={mono}>Certifications</p>
          <ul className="mt-3 space-y-1.5 text-ink/75">
            {education.certifications.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className={mono}>Languages</p>
          <p className="mt-3 text-ink/75">{education.languages.join(" · ")}</p>
        </div>
        <div className="lg:justify-self-end">
          <p className={mono}>The two-page version</p>
          <DownloadCvButton className="mt-4 w-fit" />
        </div>
      </div>
    </section>
  );
}
