import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Portafolio de Ariel Edmilzon Luna Tudela";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          padding: "70px 80px",
          background: "#f5f6f8",
          color: "#101828",
          fontFamily: "Arial, sans-serif",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, color: "#0b7a55", fontSize: 28, fontWeight: 700 }}>
          <div style={{ display: "flex", width: 16, height: 16, borderRadius: 8, background: "#0b7a55" }} />
          Disponible ahora
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ display: "flex", fontSize: 82, fontWeight: 700, letterSpacing: "-3px", lineHeight: 1.02 }}>
            Ariel Edmilzon Luna Tudela
          </div>
          <div style={{ display: "flex", fontSize: 38, color: "#566074", maxWidth: 940, lineHeight: 1.25 }}>
            Desarrollador de software full stack: Java, Spring Boot, React y Angular.
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, color: "#2b3fff", fontWeight: 700 }}>
          <div style={{ display: "flex" }}>edmilzon-dev.vercel.app</div>
          <div style={{ display: "flex", color: "#566074", fontWeight: 400 }}>Cochabamba, Bolivia</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
