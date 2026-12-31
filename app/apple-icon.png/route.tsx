import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0a2029", color: "#eaf3f0", fontSize: 84, letterSpacing: -4 }}>
      {site.initials}
    </div>,
    { width: 180, height: 180 },
  );
}
