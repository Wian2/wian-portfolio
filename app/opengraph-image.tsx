import { ImageResponse } from "next/og";
import { profile } from "@/app/data/portfolio";

export const alt = `${profile.name} | Junior Full-Stack Software Developer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "88px",
          backgroundColor: "#0f172a",
          color: "#f8fafc",
        }}
      >
        <div
          style={{
            display: "flex",
            marginBottom: "28px",
            color: "#34d399",
            fontSize: 28,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
          }}
        >
          Portfolio
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 72,
            fontWeight: 700,
            letterSpacing: "-0.04em",
          }}
        >
          {profile.name}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: "18px",
            color: "#cbd5e1",
            fontSize: 36,
          }}
        >
          Junior Full-Stack Software Developer
        </div>
        <div
          style={{
            display: "flex",
            marginTop: "46px",
            color: "#34d399",
            fontSize: 24,
          }}
        >
          wian-portfolio.vercel.app
        </div>
      </div>
    ),
    size,
  );
}
