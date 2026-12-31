import { ImageResponse } from "next/og";

// The picture shown when the link is shared on LinkedIn, WhatsApp, X, Slack and in search previews.
export const alt = "Sarvesh Gadkari: startup founder, AI product builder and business solution architect";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 80px", background: "linear-gradient(135deg,#0b1612 0%,#14302a 100%)", color: "#eef1e8", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", fontSize: 30, color: "#a6e36a", letterSpacing: 4, textTransform: "uppercase" }}>Portfolio</div>
        <div style={{ display: "flex", fontSize: 92, fontWeight: 800, marginTop: 18, lineHeight: 1.05 }}>Sarvesh Gadkari</div>
        <div style={{ display: "flex", fontSize: 44, marginTop: 22, color: "#c9d3c5", lineHeight: 1.25 }}>Startup founder, entrepreneur and AI product builder</div>
        <div style={{ display: "flex", fontSize: 30, marginTop: 38, color: "#a6e36a" }}>Business solution architect · CTO at Growwmatics · Nashik · Pune · Remote</div>
      </div>
    ),
    size,
  );
}
