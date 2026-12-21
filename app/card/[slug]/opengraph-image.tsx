import { readFile } from "node:fs/promises";
import { ImageResponse } from "next/og";

export const alt = "Surprise!";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const font = await readFile(new URL("./DancingScript-Bold.ttf", import.meta.url));
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#ffffff",
        }}
      >
        <div
          style={{
            display: "flex",
            fontFamily: "Dancing Script",
            fontSize: 168,
            fontWeight: 700,
            color: "#c45b58",
          }}
        >
          Surprise!
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Dancing Script", data: font, style: "normal", weight: 700 }],
    },
  );
}
