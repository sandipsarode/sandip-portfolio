import { split, wrap } from "@/components/case/layout";

// Skeleton screens: grey blocks shaped like each page, with a soft shimmer
// (.sk in globals.css). Shown by the first-load overlay (components/
// FirstLoad.tsx) and by the loading.tsx files while a page is on its way.
// They follow the real pages' measurements (wrap, split, the hero frame), so
// nothing jumps when the content replaces them.

export function Sk({ className = "", dark = false }: { className?: string; dark?: boolean }) {
  return <div aria-hidden className={`sk ${dark ? "sk-dark" : ""} rounded-xl ${className}`} />;
}

// A few lines of body text; the last one is shorter, like real paragraphs.
function Lines({ n = 3, className = "" }: { n?: number; className?: string }) {
  return (
    <div className={`space-y-2.5 ${className}`}>
      {Array.from({ length: n }, (_, i) => (
        <Sk key={i} className={`h-3.5 rounded-md ${i === n - 1 ? "w-2/3" : "w-full"}`} />
      ))}
    </div>
  );
}

// The glass top bar (only the first-load overlay draws it; on in-site
// navigation the real bar stays on screen).
export function TopBarSkeleton() {
  return (
    <div className="flex items-center justify-between px-4 pt-3 sm:px-6 lg:px-9 lg:pt-4">
      <Sk className="h-11 w-36 rounded-full" />
      <Sk className="size-11 rounded-full sm:hidden" />
      <div className="hidden items-center gap-2.5 sm:flex">
        <Sk className="h-11 w-64 rounded-full" />
        <Sk className="h-11 w-40 rounded-full" />
      </div>
    </div>
  );
}

// Home: the rounded navy hero frame with the name, portrait and intro card.
export function HomeSkeleton() {
  return (
    <div className="min-h-svh bg-fg p-3 sm:p-4 lg:p-5">
      <div className="relative h-[calc(100svh-1.5rem)] min-h-[560px] overflow-hidden rounded-[1.75rem] bg-ink sm:h-[calc(100svh-2rem)] lg:h-[calc(100svh-2.5rem)] lg:rounded-[2.5rem]">
        {/* brand and menu */}
        <div className="absolute inset-x-4 top-4 flex items-center justify-between sm:inset-x-6 sm:top-6 lg:inset-x-8 lg:top-8">
          <div className="flex items-center gap-3">
            <Sk dark className="size-10 rounded-full lg:size-11" />
            <Sk dark className="h-6 w-24 rounded-md" />
          </div>
          <Sk dark className="size-11 rounded-full lg:hidden" />
        </div>
        {/* giant name */}
        <Sk dark className="absolute inset-x-[6%] top-[12%] h-[22%] rounded-2xl lg:left-[3.5%] lg:right-auto lg:top-[19%] lg:h-[34%] lg:w-[58%]" />
        {/* portrait */}
        <Sk dark className="absolute bottom-[34%] left-1/2 h-[46%] w-[58%] -translate-x-1/2 rounded-t-full rounded-b-3xl lg:bottom-0 lg:h-[78%] lg:w-[34%] lg:rounded-b-none" />
        {/* phones and tablets: intro card */}
        <div className="absolute inset-x-3 bottom-3 rounded-3xl border border-white/10 p-4 sm:inset-x-5 sm:bottom-5 sm:p-5 lg:hidden">
          <Sk dark className="h-5 w-11/12 rounded-md" />
          <Sk dark className="mt-2.5 h-5 w-3/4 rounded-md" />
          <div className="mt-4 flex items-center gap-4">
            <Sk dark className="h-12 flex-1 rounded-full sm:max-w-60" />
            <Sk dark className="h-4 w-16 rounded-md" />
          </div>
          <Sk dark className="mt-3.5 h-3.5 w-1/2 rounded-md" />
        </div>
        {/* desktop: side panel and the buttons at the bottom left */}
        <div className="absolute bottom-3.5 right-3.5 top-3.5 hidden w-[min(27%,400px)] flex-col rounded-[1.75rem] border border-white/10 p-7 lg:flex">
          <Sk dark className="ml-auto h-5 w-2/3 rounded-full" />
          <Sk dark className="mt-[14%] h-7 w-full rounded-md" />
          <Sk dark className="mt-3 h-7 w-4/5 rounded-md" />
          <Sk dark className="mt-3 h-7 w-3/5 rounded-md" />
          <Sk dark className="mt-auto h-40 w-full rounded-2xl" />
          <Sk dark className="mt-5 h-10 w-2/3 rounded-md" />
        </div>
        <div className="absolute bottom-8 left-8 hidden items-center gap-6 lg:flex">
          <Sk dark className="h-14 w-48 rounded-full" />
          <Sk dark className="h-5 w-24 rounded-md" />
        </div>
      </div>
    </div>
  );
}

// Work: heading and note, the stats, then the first project card.
export function WorkSkeleton() {
  return (
    <div className="pb-16">
      <div className={`${wrap} pt-28 sm:pt-32 lg:pt-40`}>
        <Sk className="h-12 w-4/5 sm:h-16 lg:h-24 lg:w-3/5" />
        <div className={`${split} mt-8 lg:mt-12`}>
          <Lines n={3} className="lg:col-start-2 lg:max-w-[36rem]" />
        </div>
        <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
          {Array.from({ length: 4 }, (_, i) => (
            <div key={i} className="border-t border-ink/10 pt-4">
              <Sk className="h-9 w-20" />
              <Sk className="mt-3 h-3 w-28 rounded-md" />
            </div>
          ))}
        </div>
      </div>
      <div className="mt-16 px-2 sm:px-4 lg:mt-24 lg:px-[2.5%]">
        <Sk className="h-[560px] rounded-[1.5rem] sm:rounded-[2rem] lg:h-[min(calc(100svh-120px),680px)]" />
      </div>
    </div>
  );
}

// Case study: back link, big title, intro, then the wide hero visual.
export function CaseSkeleton() {
  return (
    <div className="pb-16">
      <div className={`${wrap} pt-28 sm:pt-32 lg:pt-36`}>
        <div className="flex items-center justify-between">
          <Sk className="h-4 w-16 rounded-md" />
          <Sk className="h-3 w-12 rounded-md" />
        </div>
        <Sk className="mt-10 h-14 w-11/12 sm:mt-14 sm:h-20 lg:h-36 lg:w-4/5" />
        <Sk className="mt-3 h-14 w-2/3 sm:h-20 lg:h-36 lg:w-1/2" />
        <div className="mt-8 flex flex-col gap-6 lg:mt-10 lg:flex-row lg:items-end lg:justify-between">
          <Lines n={3} className="max-w-[30rem] flex-1" />
          <Sk className="h-3 w-48 rounded-md" />
        </div>
      </div>
      <div className="mt-12 px-2 sm:px-4 lg:mt-16 lg:px-5">
        <Sk className="aspect-square w-full rounded-[1.25rem] sm:aspect-[16/10] lg:aspect-[16/8.2]" />
      </div>
    </div>
  );
}

// About: the three-line headline, intro and button, then a photo.
export function AboutSkeleton() {
  return (
    <div className={`${wrap} pb-16 pt-28 sm:pt-32 lg:pt-40`}>
      <Sk className="h-12 w-11/12 sm:h-16 lg:h-24 lg:w-4/5" />
      <Sk className="mt-3 h-12 w-3/4 sm:h-16 lg:h-24 lg:w-3/5" />
      <Sk className="mt-3 h-12 w-1/2 sm:h-16 lg:h-24 lg:w-2/5" />
      <div className={`${split} mt-8 lg:mt-12`}>
        <div className="lg:col-start-2 lg:max-w-[36rem]">
          <Lines n={4} />
          <Sk className="mt-7 h-12 w-40 rounded-full" />
        </div>
      </div>
      <Sk className="mt-14 aspect-[4/3] w-full rounded-[1.5rem] lg:aspect-[16/7]" />
    </div>
  );
}

// Contact: heading and details on the left, the form card on the right.
export function ContactSkeleton() {
  return (
    <div className={`${wrap} grid gap-10 pb-16 pt-28 sm:pt-32 lg:grid-cols-2 lg:gap-16 lg:pt-40`}>
      <div>
        <Sk className="h-12 w-11/12 sm:h-16 lg:h-20" />
        <Sk className="mt-3 h-12 w-2/3 sm:h-16 lg:h-20" />
        <Lines n={2} className="mt-6 max-w-md" />
        <Sk className="mt-10 h-3 w-14 rounded-md" />
        <Sk className="mt-3 h-7 w-64" />
        <Sk className="mt-8 h-3 w-14 rounded-md" />
        <Sk className="mt-3 h-7 w-48" />
      </div>
      <div className="rounded-[1.75rem] bg-white/60 p-6 sm:p-8">
        <Sk className="h-8 w-48" />
        <Sk className="mt-3 h-3 w-56 rounded-md" />
        {Array.from({ length: 2 }, (_, i) => (
          <div key={i} className="mt-7">
            <Sk className="h-3.5 w-16 rounded-md" />
            <Sk className="mt-2.5 h-12 w-full" />
          </div>
        ))}
        <Sk className="mt-7 h-32 w-full" />
        <Sk className="ml-auto mt-7 h-12 w-44 rounded-full" />
      </div>
    </div>
  );
}

// Text pages (Privacy, Terms) and anything else.
export function TextSkeleton() {
  return (
    <div className={`${wrap} pb-16 pt-28 sm:pt-32 lg:pt-40`}>
      <Sk className="h-12 w-3/4 sm:h-16 lg:h-24 lg:w-1/2" />
      <div className={`${split} mt-10`}>
        <Sk className="h-3 w-40 rounded-md" />
        <Lines n={4} className="lg:max-w-[42rem]" />
      </div>
      {Array.from({ length: 3 }, (_, i) => (
        <div key={i} className={`${split} mt-10 border-t border-ink/10 pt-8`}>
          <Sk className="h-6 w-44" />
          <Lines n={4} className="lg:max-w-[42rem]" />
        </div>
      ))}
    </div>
  );
}
