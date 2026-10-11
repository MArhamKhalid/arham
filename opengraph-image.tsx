// app/opengraph-image.tsx
import { ImageResponse } from "next/og";

export const alt = "Arham Khalid – Frontend Developer Portfolio";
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
          padding: 72,
          background: "#2b2415",
          color: "#f8f5ee",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, letterSpacing: 6, color: "#c9953c" }}>
          PORTFOLIO
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 112, fontWeight: 700, lineHeight: 1 }}>
            Arham Khalid
          </div>
          <div style={{ display: "flex", fontSize: 44, marginTop: 24, color: "#c9953c" }}>
            Frontend Developer
          </div>
          <div style={{ display: "flex", fontSize: 28, marginTop: 20, opacity: 0.8 }}>
            Next.js · React · Tailwind CSS · GSAP
          </div>
        </div>

        <div style={{ display: "flex", fontSize: 28, opacity: 0.7 }}>arhamkhalid.vercel.app</div>
      </div>
    ),
    size
  );
}