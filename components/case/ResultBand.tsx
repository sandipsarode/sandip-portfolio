"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import type { CasePage, CaseStudy } from "@/content/work";
import { label as labelCls, mono, wrap } from "./layout";

// "The result": a big coral figure that counts up the first time it is seen,
// the outcome in a sentence or two, then the project's numbers in a row.

function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });
  const reduce = useReducedMotion();
  // "~39" → "~", 39, "". Values that aren't a number are shown as they are.
  const match = value.match(/^(\D*)([\d,]+)(.*)$/);
  const [prefix, digits, suffix] = match ? [match[1], match[2], match[3]] : ["", "", ""];
  const target = Number(digits.replace(/,/g, "")) || 0;
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView || !digits || reduce) return;
    const c = animate(0, target, { duration: 1.6, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, digits, reduce, target]);

  if (!digits) return <span ref={ref}>{value}</span>;
  return (
    <span ref={ref}>
      <span className="sr-only">{value}</span>
      <span aria-hidden className="tabular-nums">
        {prefix}
        {(reduce ? target : n).toLocaleString("en-IN")}
        {suffix}
      </span>
    </span>
  );
}

export default function ResultBand({ result, highlights }: { result: CasePage["result"]; highlights: CaseStudy["highlights"] }) {
  return (
    <section className={`${wrap} mt-32 lg:mt-48`}>
      <div className="grid gap-10 border-t border-ink/80 pt-8 lg:grid-cols-2 lg:gap-12 lg:pt-10">
        <div className="flex flex-col justify-end lg:order-none">
          <p className="font-heading text-[clamp(7rem,19vw,17rem)] font-semibold leading-[0.8] tracking-[-0.06em] text-coral">
            <CountUp value={result.value} />
          </p>
          <p className={`${mono} mt-5`}>{result.label}</p>
        </div>
        <div>
          <h2 className={labelCls}>The result</h2>
          <p className="mt-5 max-w-[30ch] font-heading text-[clamp(1.45rem,2.4vw,2.4rem)] font-medium leading-[1.15] tracking-[-0.03em] text-ink">
            {result.text}
          </p>
        </div>
      </div>

      <dl className="mt-16 grid grid-cols-2 border-t border-ink/12 sm:grid-cols-3 lg:mt-20 lg:grid-cols-6">
        {highlights.map((h) => (
          <div key={h.label} className="border-b border-ink/12 py-6 pr-4">
            <dt className="sr-only">{h.label}</dt>
            <dd className="font-heading text-[clamp(1.9rem,3vw,2.75rem)] font-semibold leading-none tracking-[-0.04em] text-ink">
              {h.value}
            </dd>
            <dd className="mt-2 text-[13.5px] text-ink/60">{h.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
