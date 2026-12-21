import { readFile } from "fs/promises";
import { join } from "path";
import { ImageResponse } from "next/og";

export const surpriseOgSize = { width: 1200, height: 630 };

export async function surpriseOgImage() {
  const fontData = await readFile(join(process.cwd(), "public/fonts/DancingScript-Bold.ttf"));
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(160deg, #1a4a38 0%, #0e2a20 100%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 1080,
            height: 510,
            border: "3px solid #d4af65",
            borderRadius: 28,
            background: "#123d2b",
            color: "#f6e7c9",
            fontSize: 168,
            fontFamily: "Dancing",
          }}
        >
          Surprise!
        </div>
      </div>
    ),
    {
      ...surpriseOgSize,
      fonts: [{ name: "Dancing", data: fontData, style: "normal", weight: 700 }],
    },
  );
}
