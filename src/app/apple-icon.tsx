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
          alignItems: "center",
          backgroundColor: "#0A0A0A",
          border: "2px solid rgba(255,255,255,0.16)",
          borderRadius: 40,
          color: "#F5F5F3",
          display: "flex",
          fontSize: 92,
          fontWeight: 700,
          height: "100%",
          justifyContent: "center",
          letterSpacing: -10,
          position: "relative",
          width: "100%",
        }}
      >
        <span style={{ lineHeight: 1, transform: "translateX(-4px)" }}>AF</span>
        <div
          style={{
            backgroundColor: "#D96B52",
            border: "3px solid #0A0A0A",
            borderRadius: 12,
            bottom: 32,
            height: 12,
            position: "absolute",
            right: 32,
            width: 12,
          }}
        />
      </div>
    ),
    size,
  );
}
