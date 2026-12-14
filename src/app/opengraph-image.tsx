import { ImageResponse } from "next/og";
import { wedding } from "@/lib/wedding";

export const alt = `${wedding.brand} — ${wedding.coupleNames}, ${wedding.dateShort}`;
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
          background: "radial-gradient(70% 70% at 50% 45%, #3A111D 0%, #211016 55%, #100D10 100%)",
          color: "#F3E9DD",
          fontFamily: "serif",
        }}
      >
        <div style={{ fontSize: 22, letterSpacing: 10, color: "#D5B47E", textTransform: "uppercase" }}>
          A Celebration of Love
        </div>
        <div style={{ fontSize: 104, letterSpacing: 22, marginTop: 36 }}>{wedding.brand}</div>
        <div style={{ width: 160, height: 1, background: "#D5B47E", opacity: 0.6, marginTop: 36 }} />
        <div style={{ fontSize: 48, fontStyle: "italic", marginTop: 36 }}>{wedding.coupleNames}</div>
        <div style={{ fontSize: 28, letterSpacing: 8, color: "#B9AAA2", marginTop: 18 }}>{wedding.dateDotted}</div>
      </div>
    ),
    size,
  );
}
