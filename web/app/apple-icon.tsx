import { ImageResponse } from "next/og";
import { COMPASS_BOX, CompassShapes } from "@/components/Logo";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// The compass, for home screens on iPhone and iPad.
export default function AppleIcon() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#FBF8F1" }}>
      <svg width="147" height="150" viewBox={COMPASS_BOX}>{CompassShapes()}</svg>
    </div>,
    size,
  );
}
