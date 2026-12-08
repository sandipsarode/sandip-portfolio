import { ImageResponse } from "next/og";

export const alt = "Sandip Sarode · Analyst – UI/UX Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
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
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28 }}>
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
        <div style={{ display: "flex", flexDirection: "column", fontSize: 68, fontWeight: 600, lineHeight: 1.08 }}>
          <span>Requirements, user stories</span>
          <span style={{ color: "#e9c46a" }}>and usable screens.</span>
        </div>
        <div style={{ fontSize: 26, color: "#a7bbbf" }}>Analyst – UI/UX Developer · Pune, India</div>
      </div>
    ),
    size,
  );
}
