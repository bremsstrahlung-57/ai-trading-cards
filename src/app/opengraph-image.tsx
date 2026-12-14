import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "ModelDex — AI model trading cards";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const logo = await readFile(join(process.cwd(), "public/modeldex.png"));
  return new ImageResponse(
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "space-around",
      width: "100%", height: "100%", background: "#d2c5ff", color: "#151329",
      border: "22px solid #151329",
    }}>
      {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders this embedded logo into a PNG at build time. */}
      <img alt="" width={340} height={340} src={`data:image/png;base64,${logo.toString("base64")}`} />
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 140, fontWeight: 900, letterSpacing: -8, textShadow: "5px 6px #ff75ba" }}>
          ModelDex
        </div>
        <div style={{ fontSize: 44, background: "#bcff64", padding: "10px 24px" }}>
          AI model trading cards
        </div>
      </div>
    </div>,
    size,
  );
}
