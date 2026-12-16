import { EASE } from "@/components/hero/intro";

// Shared scroll-reveal settings. Sections start their reveal a little before
// they enter the screen (the positive bottom margin grows the viewport), so a
// quick scroll never shows an empty gap waiting for content to fade in.
export const revealViewport = { once: true, margin: "0px 0px 12% 0px" } as const;

// Fade and rise for blocks: spread onto a motion element, then add
// `transition={reveal(delay)}`.
export const fadeUp = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: revealViewport,
};

export const reveal = (delay = 0) => ({ duration: 0.6, delay, ease: EASE });
