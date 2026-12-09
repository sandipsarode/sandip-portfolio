import type { ReactNode } from "react";
import WordReveal from "@/components/ui/WordReveal";
import { label as labelCls, split, wrap } from "./layout";

// "The brief", "My approach": a short label pinned on the left while a large
// paragraph scrolls past on the right. Its words light up one after another
// as the paragraph moves up the screen, so it reads at the pace you scroll.
export default function Statement({ label, text, children }: { label: string; text: string; children?: ReactNode }) {
  return (
    <section className={`${wrap} mt-28 lg:mt-40`}>
      <div className={split}>
        <div>
          <h2 className={`${labelCls} lg:sticky lg:top-28`}>{label}</h2>
        </div>
        <div>
          <p className="max-w-[31ch] font-heading text-[clamp(1.55rem,2.75vw,2.75rem)] font-medium leading-[1.13] tracking-[-0.03em] text-ink">
            <WordReveal text={text} />
          </p>
          {children}
        </div>
      </div>
    </section>
  );
}
