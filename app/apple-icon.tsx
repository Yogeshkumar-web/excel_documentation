import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          gap: "16px",
          paddingBottom: "38px",
          borderRadius: "36px",
          background: "linear-gradient(135deg, #15803d 0%, #16a34a 100%)",
        }}
      >
        <div
          style={{
            width: "26px",
            height: "48px",
            borderRadius: "6px",
            background: "#ffffff",
          }}
        />
        <div
          style={{
            width: "26px",
            height: "78px",
            borderRadius: "6px",
            background: "#ffffff",
          }}
        />
        <div
          style={{
            width: "26px",
            height: "102px",
            borderRadius: "6px",
            background: "#ffffff",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
