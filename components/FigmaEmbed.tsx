"use client";

import { useRef, useState } from "react";
import { useInView } from "motion/react";

// Embeds a Figma file. The file must be shared as "Anyone with the link can view".
// A skeleton with a label covers the frame until Figma's viewer has loaded.
// The iframe only gets its src once it comes within 800px of the screen:
// loading="lazy" alone didn't hold off this client-rendered iframe, and the
// viewer is heavy and sets third-party cookies, so it shouldn't load with the page.
export default function FigmaEmbed({ url, title }: { url: string; title: string }) {
  const embed = `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(url)}`;
  const [loaded, setLoaded] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const near = useInView(frameRef, { once: true, margin: "800px 0px" });
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-ink-2">
      <div className="flex items-center justify-between border-b border-line px-4 py-3 text-sm">
        <span className="text-muted">{title}</span>
        <a href={url} target="_blank" rel="noreferrer" className="text-accent hover:underline">
          Open in Figma ↗
        </a>
      </div>
      <div ref={frameRef} className="relative aspect-[16/10]">
        <iframe
          title={title}
          src={near ? embed : undefined}
          loading="lazy"
          allowFullScreen
          onLoad={() => near && setLoaded(true)}
          className="absolute inset-0 h-full w-full"
        />
        {/* After the iframe, so it covers Figma's blank frame until it loads */}
        {!loaded && (
          <div aria-hidden className="sk sk-dark absolute inset-0 grid place-items-center rounded-none">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg/50">Loading Figma file…</span>
          </div>
        )}
      </div>
    </div>
  );
}
