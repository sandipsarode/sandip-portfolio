import BrowserFrame from "@/components/ui/BrowserFrame";
import RevealLine from "@/components/home/RevealLine";
import type { CasePage } from "@/content/work";
import { wrap } from "./layout";

// "More of the portal": the rest of the key screens in browser windows, two
// to a row. Long pages scroll inside their window as you pass them.
export default function MoreScreens({ more, url }: { more: CasePage["more"]; url?: string }) {
  return (
    <section className={`${wrap} mt-32 lg:mt-48`}>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <h2 className="font-heading text-[clamp(2.6rem,6vw,6.25rem)] font-semibold leading-[0.95] tracking-[-0.05em] text-ink">
          <RevealLine text={more.title} />
        </h2>
        <p className="text-ink/60 lg:pb-2">{more.note}</p>
      </div>
      <ul className="mt-10 grid gap-4 sm:gap-5 md:grid-cols-2 lg:mt-14">
        {more.items.map((s) => (
          <li key={s.src} className="rounded-[1.25rem] bg-[#ebe3d3] p-[5%] sm:rounded-[1.5rem]">
            <BrowserFrame src={s.src} alt={s.alt} url={url} pan={0.6} sizes="(min-width: 768px) 45vw, 92vw" />
            <p className="mt-4 text-[14px] font-medium text-ink/70">{s.alt}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
