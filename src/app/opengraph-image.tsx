import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name}, AI + industrial IoT engineer in Sri Lanka`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  // ImageResponse cannot read woff2, so this weight is there as TTF too
  const kanit = await readFile(join(process.cwd(), "src/app/fonts/kanit-900.ttf"));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 80px",
          background: "#0C0C0C",
          color: "#D7E2EA",
          fontFamily: "Kanit",
        }}
      >
        {/* The site's single accent moment, echoed as a top hairline */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: 10,
            background:
              "linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)",
          }}
        />

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 24,
            color: "#8B98A3",
          }}
        >
          <div style={{ display: "flex" }}>Sri Lanka</div>
          <div style={{ display: "flex" }}>{new URL(site.url).host}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 108,
              fontWeight: 900,
              lineHeight: 1.02,
              letterSpacing: -2,
              textTransform: "uppercase",
              color: "#F2F3F5",
            }}
          >
            Deeghayu
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 108,
              fontWeight: 900,
              lineHeight: 1.02,
              letterSpacing: -2,
              textTransform: "uppercase",
              backgroundImage: "linear-gradient(123deg, #B600A8 10%, #7621B0 90%)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            Adhikari
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 34,
              fontWeight: 900,
              color: "#D7E2EA",
            }}
          >
            AI + industrial IoT engineer
          </div>
          <div style={{ display: "flex", fontSize: 24, color: "#8B98A3" }}>
            Microgrids, factories, camera AI
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Kanit", data: kanit, style: "normal", weight: 900 }],
    },
  );
}
