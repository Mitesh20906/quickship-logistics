import { ImageResponse } from "next/og";

export const alt = "QuickShip — Logistics & Parcel Tracking Platform";
export const size = {
  width: 1200,
  height: 630,
};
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
          justifyContent: "space-between",
          padding: "72px",
          background: "linear-gradient(135deg, #0b192c 0%, #0f4c81 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "14px",
              background: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#0f4c81",
              fontSize: "28px",
              fontWeight: 800,
            }}
          >
            QS
          </div>
          <span style={{ fontSize: "34px", fontWeight: 700, letterSpacing: "-0.02em" }}>
            QuickShip
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "900px" }}>
          <div
            style={{
              fontSize: "58px",
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: "-0.03em",
            }}
          >
            Predictable delivery from dispatch hub to doorstep.
          </div>
          <div style={{ fontSize: "26px", color: "#cbd5e1", lineHeight: 1.4 }}>
            Last-mile logistics, scheduled regional corridors, and clear parcel tracking.
          </div>
        </div>

        <div style={{ display: "flex", gap: "28px", fontSize: "20px", color: "#fbbf24", fontWeight: 600 }}>
          <span>Same-Day Express</span>
          <span>•</span>
          <span>Next-Day Last-Mile</span>
          <span>•</span>
          <span>Parcel Tracking</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
