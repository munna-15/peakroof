import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#04386B", display: "flex" }}>
        <svg width="180" height="180" viewBox="0 0 64 64">
          <path d="M10 49 32 17l22 32" fill="none" stroke="#fff" strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" />
          <path d="M20 49l12-16 12 16z" fill="#D8243C" />
        </svg>
      </div>
    ),
    size,
  );
}
