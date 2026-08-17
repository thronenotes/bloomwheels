import { ImageResponse } from "next/og";

export const alt = "BloomWheels Admin";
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
          background: "linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 50%, #16213e 100%)",
          padding: "60px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "24px", marginBottom: "40px" }}>
          <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="7" height="7" rx="1" />
            <rect x="14" y="3" width="7" height="7" rx="1" />
            <rect x="14" y="14" width="7" height="7" rx="1" />
            <rect x="3" y="14" width="7" height="7" rx="1" />
          </svg>
          <span
            style={{
              fontSize: "72px",
              fontWeight: "800",
              background: "linear-gradient(135deg, #a78bfa 0%, #f472b6 100%)",
              backgroundClip: "text",
              color: "transparent",
              fontFamily: "system-ui, sans-serif",
            }}
          >
            BloomWheels Admin
          </span>
        </div>
        <p
          style={{
            fontSize: "36px",
            color: "#c4b5fd",
            fontFamily: "system-ui, sans-serif",
            textAlign: "center",
          }}
        >
          Fleet Management Dashboard
        </p>
      </div>
    ),
    { ...size }
  );
}