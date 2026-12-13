import { ImageResponse } from "next/og";

export const alt = "MIS & Excel Guide — Practical Formulas, Pivot Tables & Power Query";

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
          padding: "64px 72px",
          background: "linear-gradient(135deg, #052e16 0%, #0f172a 65%, #020617 100%)",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div
            style={{
              width: "64px",
              height: "64px",
              borderRadius: "16px",
              background: "linear-gradient(135deg, #15803d 0%, #22c55e 100%)",
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "center",
              gap: "6px",
              paddingBottom: "14px",
            }}
          >
            <div style={{ width: "9px", height: "17px", borderRadius: "2px", background: "#fff" }} />
            <div style={{ width: "9px", height: "28px", borderRadius: "2px", background: "#fff" }} />
            <div style={{ width: "9px", height: "36px", borderRadius: "2px", background: "#fff" }} />
          </div>
          <span style={{ fontSize: "26px", fontWeight: 700, color: "#86efac" }}>
            MIS &amp; Excel Practical Guide
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: "62px", fontWeight: 800, lineHeight: 1.12 }}>
            MS Excel, Lookups, Pivot Tables &amp; Power Query
          </div>
          <div style={{ fontSize: "28px", color: "#cbd5e1", lineHeight: 1.4 }}>
            MIS Executive aur office reporting ke liye step-by-step practical documentation.
          </div>
        </div>

        <div style={{ display: "flex", gap: "16px", fontSize: "20px", color: "#94a3b8" }}>
          <span>Formulas</span>
          <span>•</span>
          <span>VLOOKUP &amp; XLOOKUP</span>
          <span>•</span>
          <span>Pivot Tables</span>
          <span>•</span>
          <span>Power Query</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
