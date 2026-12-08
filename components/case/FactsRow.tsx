import type { CasePage } from "@/content/work";
import { mono, wrap } from "./layout";

// Project / Role / Platform / Scale / Live site, under one strong rule.
export default function FactsRow({ meta }: { meta: CasePage["meta"] }) {
  return (
    <div className={`${wrap} mt-16 lg:mt-24`}>
      <dl className="grid grid-cols-2 gap-y-8 border-t border-ink/80 sm:grid-cols-3 lg:grid-cols-5">
        {meta.map((m, i) => (
          <div key={m.label} className={`pr-4 pt-5 lg:pl-5 ${i > 0 ? "lg:border-l lg:border-ink/12" : "lg:pl-0"}`}>
            <dt className={mono}>{m.label}</dt>
            <dd className="mt-2.5 text-[16px] font-semibold leading-snug text-ink">
              {m.href ? (
                <a href={m.href} target="_blank" rel="noreferrer" className="border-b border-ink/40 transition-colors hover:border-ink">
                  {m.value}
                </a>
              ) : (
                m.value
              )}
            </dd>
            {m.sub && <dd className="mt-1 text-[13.5px] leading-snug text-ink/55">{m.sub}</dd>}
          </div>
        ))}
      </dl>
    </div>
  );
}
