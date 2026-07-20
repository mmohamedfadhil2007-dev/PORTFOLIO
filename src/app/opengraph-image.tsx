import { ImageResponse } from "next/og";

export const alt = "Mohamed Fadhil M — CSE Student & Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#f3f0e8", color: "#11110f", fontFamily: "Arial, sans-serif" }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, textTransform: "uppercase", letterSpacing: 4 }}>
        <span>Portfolio / 2026</span><span style={{ color: "#d94736" }}>Available for internships</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 112, fontWeight: 800, lineHeight: 0.86, letterSpacing: -7 }}><span>MOHAMED</span><span>FADHIL M</span></div>
        <div style={{ marginTop: 38, display: "flex", alignItems: "center", gap: 24, fontSize: 30 }}>
          <span style={{ width: 100, height: 18, background: "#f6cc45" }} /> CSE Student &amp; Developer
        </div>
      </div>
    </div>,
    size,
  );
}
