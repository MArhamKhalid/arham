import { ImageResponse } from "next/og";
import fs from "fs";
import path from "path";

export const alt = "Arham Khalid – Frontend Developer Portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  // 1. Local Public Folder se Font Read Karein
  const fontPath = path.join(process.cwd(), "public/assets/fonts/NeveraRegular-2vlmv.otf");
  const fontData = fs.readFileSync(fontPath);

  // 2. Local Public Folder se Logo Read karke Base64 banayein
  const logoPath = path.join(process.cwd(), "public/assets/img/logo_dark_theme.png");
  const logoBuffer = fs.readFileSync(logoPath);
  const logoBase64 = `data:image/png;base64,${logoBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          padding: 80,
          background: "#121212",
          color: "#E0E0E0",
          fontFamily: "NeveraRegular",
          position: "relative",
        }}
      >
        {/* Subtle geometric pattern overlay */}
        <div style={{ position: "absolute", top: 32, right: 32, fontSize: 16, opacity: 0.2, color: "#E0E0E0" }}>
          X &nbsp; ↑ &nbsp; O &nbsp; ■
        </div>
        <div style={{ position: "absolute", bottom: 32, left: 32, fontSize: 16, opacity: 0.2, color: "#E0E0E0" }}>
          ■ &nbsp; O &nbsp; ↑ &nbsp; X
        </div>

        {/* Top Header - Logo Section */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <img
              src={logoBase64}
              alt="Logo"
              width="40"
              height="40"
              style={{ objectFit: "contain" }}
            />
            <div
              style={{
                display: "flex",
                fontSize: 22,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#E0E0E0",
                fontWeight: 800,
              }}
            >
              PORTFOLIO
            </div>
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 16,
              color: "rgba(224,224,224,0.7)",
              fontWeight: 500,
              padding: "6px 16px",
              borderRadius: 999,
              background: "rgba(208,255,56,0.06)",
            }}
          >
            System Status: <span style={{ color: "#d0ff38", marginLeft: 6 }}>ONLINE</span>
          </div>
        </div>

        {/* Main Area */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 48,
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: "-0.01em",
              color: "#E0E0E0",
            }}
          >
            Muhammad
            <br />
            Arham Khalid
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 32,
              marginTop: 24,
              fontWeight: 600,
              color: "#d0ff38",
            }}
          >
            Frontend Developer
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 22,
              marginTop: 40,
              alignItems: "center",
              gap: 16,
              fontWeight: 500,
            }}
          >
            <span style={{ color: "rgba(224,224,224,0.7)" }}>Next.js</span>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#d0ff38" }} />
            <span style={{ color: "rgba(224,224,224,0.7)" }}>React</span>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#d0ff38" }} />
            <span style={{ color: "rgba(224,224,224,0.7)" }}>Tailwind CSS</span>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#d0ff38" }} />
            <span style={{ color: "rgba(224,224,224,0.7)" }}>GSAP</span>
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            fontSize: 22,
            marginTop: "auto",
            justifyContent: "flex-end",
            fontWeight: 500,
            color: "rgba(224,224,224,0.5)",
          }}
        >
          arhamkhalid.com
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "NeveraRegular",
          data: fontData,
          style: "normal",
          weight: 400,
        },
      ],
    }
  );
}