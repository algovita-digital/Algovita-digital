import { ImageResponse } from "next/og";

export const alt =
  "Algovita Digital web development and AI automation services";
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
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: "64px",
          color: "#111827",
          background:
            "radial-gradient(circle at 85% 20%, #d8cfff 0, transparent 34%), linear-gradient(135deg, #f8fbff 0%, #e8f4ff 100%)",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: 28,
            fontWeight: 700,
          }}
        >
          <div
            style={{
              display: "flex",
              width: 48,
              height: 48,
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 16,
              color: "#ffffff",
              background: "#5c4ade",
              fontSize: 26,
            }}
          >
            A
          </div>
          Algovita Digital
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              color: "#5c4ade",
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: 3,
              textTransform: "uppercase",
            }}
          >
            Web Development &amp; AI Automation
          </div>
          <div
            style={{
              maxWidth: 980,
              fontSize: 68,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: -2,
            }}
          >
            Websites and smarter workflows that help businesses grow.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            color: "#394150",
            fontSize: 22,
            fontWeight: 600,
          }}
        >
          <span>Next.js · MERN · E-commerce · AI</span>
          <span>Kerala, India · Worldwide</span>
        </div>
      </div>
    ),
    size,
  );
}
