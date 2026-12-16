import { ImageResponse } from "next/og";
import { caseStudies, getCaseStudy } from "@/content/work";

// Social card for a case study: the site's card (app/opengraph-image.tsx)
// with the project's name, client line and accent colour, so a shared link
// shows which project it is.
export const alt = "Case study · Sandip Sarode";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return caseStudies.filter((c) => c.showcase).map((c) => ({ slug: c.slug }));
}

export default async function OpengraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const showcase = getCaseStudy(slug)?.showcase;
  const name = showcase?.name ?? "Case study";
  const accent = showcase?.visual.accent ?? "#2a9d8f";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#10232b",
          color: "#f5efe3",
          padding: 72,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 28 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 999,
                background: "#2a9d8f",
                color: "#0d1f26",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 700,
              }}
            >
              SS
            </div>
            Sandip Sarode
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 22, color: "#a7bbbf" }}>
            <div style={{ width: 12, height: 12, borderRadius: 999, background: accent }} />
            {showcase?.label ?? "Case study"}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "flex", fontSize: 84, fontWeight: 600, lineHeight: 1.04 }}>{name}</div>
          {showcase && <div style={{ display: "flex", fontSize: 32, color: "#e9c46a" }}>{showcase.subtitle}</div>}
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#a7bbbf" }}>
          Analyst – UI/UX Developer · Pune, India
        </div>
      </div>
    ),
    size,
  );
}
