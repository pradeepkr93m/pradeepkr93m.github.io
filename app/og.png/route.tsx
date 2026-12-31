import { ImageResponse } from "next/og";
import { site } from "@/content/site";
import { rosetteDataUri } from "@/lib/brand-image";

export const dynamic = "force-static";

/** The preview image shown when the site is shared on LinkedIn, X or Slack. */
export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0a2029", color: "#eaf3f0", padding: 72 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={rosetteDataUri("medallion", 620, 24, 120)} width={620} height={620} alt="" style={{ position: "absolute", right: -130, top: 5 }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 690 }}>
          <div style={{ display: "flex", fontSize: 34 }}>{site.name}</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 64, lineHeight: 1.1, letterSpacing: -2 }}>{site.headline.replace(`${site.name} `, "").replace(/^./, (c) => c.toUpperCase())}</div>
            <div style={{ display: "flex", fontSize: 28, marginTop: 28, color: "#a3bbbd" }}>{`${site.role} at ${site.company}, ${site.location.label}`}</div>
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
