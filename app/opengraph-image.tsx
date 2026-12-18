import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/siteConfig";

export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Generated Open Graph image (navy panel-grid, sun arc, wordmark). */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #0B1F3A 0%, #16355C 100%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <svg width="96" height="96" viewBox="0 0 48 48">
            <defs>
              <linearGradient id="sun" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFB020" />
                <stop offset="100%" stopColor="#FF7A1A" />
              </linearGradient>
            </defs>
            <path d="M8 34a16 16 0 0 1 32 0Z" fill="url(#sun)" />
            <path d="M26.5 12 18 27h6l-2.5 9L31 21h-6.2Z" fill="#0B1F3A" />
            <g stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round">
              <path d="M5 39h38" />
              <path d="M12 39v4M24 39v4M36 39v4" />
            </g>
          </svg>
          <div style={{ display: "flex", gap: 16, fontSize: 64, fontWeight: 800 }}>
            <span>Heliora</span>
            <span style={{ color: "#FFB020" }}>Energy</span>
          </div>
        </div>
        <div style={{ marginTop: 36, fontSize: 40, lineHeight: 1.25, maxWidth: 900 }}>
          {siteConfig.tagline}
        </div>
        <div style={{ marginTop: 20, fontSize: 26, color: "rgba(255,255,255,0.75)" }}>
          Residential · Commercial · Industrial solar, storage &amp; maintenance
        </div>
      </div>
    ),
    size,
  );
}
