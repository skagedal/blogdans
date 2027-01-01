import { ImageResponse } from "next/og";
import { OgFrame } from "@/components/og-frame";
import { ogImageSize } from "@/lib/open-graph";
import { getSite } from "@/lib/site";

export const dynamic = "force-static";
export const revalidate = false;

export function GET() {
  const site = getSite();

  return new ImageResponse(
    (
      <OgFrame justifyContent="center">
        <div
          style={{
            fontSize: 112,
            fontWeight: 700,
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
          }}
        >
          {site.name}
        </div>
        <div
          style={{
            marginTop: 32,
            fontSize: 34,
            color: "#cbd5e1",
            lineHeight: 1.35,
          }}
        >
          {site.description}
        </div>
      </OgFrame>
    ),
    {
      ...ogImageSize,
      headers: {
        "Cache-Control":
          "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
      },
    }
  );
}
