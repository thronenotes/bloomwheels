import { ImageResponse } from "next/og";

export const alt = "BloomWheels — Smart Car Rentals";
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
          background: "linear-gradient(135deg, #09090b 0%, #18181b 50%, #0f172a 100%)",
          padding: "60px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "24px",
            marginBottom: "40px",
          }}
        >
          <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="7" cy="17" r="2.5" />
            <circle cx="17" cy="17" r="2.5" />
            <path d="M2 12h2l2-5h10l2 5h2" />
            <path d="M5 12v5h14v-5" />
            <path d="M7 7l-2 5" />
            <path d="M17 7l2 5" />
          </svg>
          <span
            style={{
              fontSize: "72px",
              fontWeight: "800",
              background: "linear-gradient(135deg, #34d399 0%, #22d3ee 100%)",
              backgroundClip: "text",
              color: "transparent",
              fontFamily: "system-ui, sans-serif",
            }}
          >
            BloomWheels
          </span>
        </div>
        <p
          style={{
            fontSize: "36px",
            color: "#a1a1aa",
            fontFamily: "system-ui, sans-serif",
            textAlign: "center",
            maxWidth: "800px",
            lineHeight: 1.4,
          }}
        >
          Smart Car Rentals with IoT Integration
        </p>
        <div
          style={{
            marginTop: "48px",
            display: "flex",
            gap: "32px",
          }}
        >
          {["Premium Fleet", "Remote Control", "Instant Booking"].map((tag) => (
            <span
              key={tag}
              style={{
                fontSize: "22px",
                color: "#34d399",
                border: "2px solid #34d399",
                borderRadius: "999px",
                padding: "12px 28px",
                fontFamily: "system-ui, sans-serif",
                fontWeight: "600",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}