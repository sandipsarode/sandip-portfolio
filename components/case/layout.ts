// Shared measurements for the case-study page, so every section lines up.
export const wrap = "mx-auto w-full max-w-[1680px] px-5 sm:px-8 lg:px-12 xl:px-16";

// Two-column editorial row: a short label on the left, content on the right.
export const split = "grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-12";

export const label = "font-heading text-[1.3rem] font-semibold tracking-[-0.02em] text-ink sm:text-[1.45rem]";

export const mono = "font-mono text-[11px] uppercase tracking-[0.14em] text-ink/50";

export const pad = (n: number) => String(n).padStart(2, "0");
