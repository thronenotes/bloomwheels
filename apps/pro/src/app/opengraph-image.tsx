import { ImageResponse } from "next/og";

export const alt = "BloomWheels Pro";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #1c1917 0%, #292524 50%, #1e1b4b 100%)",
          padding: "60px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "24px", marginBottom: "40px" }}>
          <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2L2 7l10 5 10-5-10-5z" />
            <path d="M2 17l10 5 10-5" />
            <path d="M2 12l10 5 10-5" />
          </svg>
          <span
            style={{
              fontSize: "72px",
              fontWeight: "800",
              background: "linear-gradient(135deg, #fbbf24 0%, #f87171 100%)",
              backgroundClip: "text",
              color: "transparent",
              fontFamily: "system-ui, sans-serif",
            }}
          >
            BloomWheels Pro
          </span>
        </div>
        <p
          style={{
            fontSize: "36px",
            color: "#fcd34d",
            fontFamily: "system-ui, sans-serif",
            textAlign: "center",
          }}
        >
          List Your Vehicle. Earn More.
        </p>
      </div>
    ),
    { ...size }
  );
}