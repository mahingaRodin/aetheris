import { ImageResponse } from "next/og";
import { siteConfig as p } from "@/data/site";
export const alt = "Rodin Mahinga · Backend & DevOps Engineer";
export const size = { width: 1200, height: 630 };
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 90,
        background: "linear-gradient(120deg,#07080d,#261f10)",
        color: "#f7f0dd",
        width: "100%",
        height: "100%",
        borderBottom: "12px solid #d4af37",
      }}
    >
      <div style={{ display: "flex", fontSize: 38, color: "#f4d35e" }}>
        {p.name + " · " + p.location}
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 96,
          marginTop: 36,
          fontWeight: 700,
        }}
      >
        {p.role}
      </div>
      <div style={{ display: "flex", fontSize: 36, marginTop: 60 }}>
        APIs / Cloud infrastructure / CI/CD
      </div>
    </div>,
    size,
  );
}
