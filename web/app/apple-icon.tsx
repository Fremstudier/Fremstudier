import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// The F from the logo, for home screens on iPhone and iPad.
const F = "M144.4 94.6 L43.4 94.6 L0.5 139.1 L0.5 207.7 L39.0 207.7 L39.0 141.3 L45.4 131.1 L55.1 127.3 L135.9 127.3Z M0.0 81.1 L3.1 82.8 L54.1 34.0 L160.1 34.0 L162.1 1.2 L40.6 1.2 L0.0 36.3Z";

export default function AppleIcon() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#14402F" }}>
      <svg width="90" height="116" viewBox="0 0 162 209">
        <path fill="#FBF8F1" fillRule="evenodd" d={F} />
      </svg>
    </div>,
    size,
  );
}
