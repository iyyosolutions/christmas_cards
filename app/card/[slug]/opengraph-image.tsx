import { ImageResponse } from "next/og";

export const alt = "Surprise!";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function dancingScript() {
  const css = await fetch("https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&display=swap", {
    headers: {
      "User-Agent": "Mozilla/5.0 (Windows NT 6.1; rv:27.0) Gecko/20100101 Firefox/27.0",
    },
  });
  const text = await css.text();
  const urls = [...text.matchAll(/url\(([^)]+)\)/g)].map((match) => match[1]);
  const url = urls.find((item) => item.includes(".ttf") || item.includes(".otf")) ?? urls[0];
  if (!url) throw new Error("Could not load Dancing Script.");
  const font = await fetch(url);
  return font.arrayBuffer();
}

export default async function Image() {
  const font = await dancingScript();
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
            letterSpacing: "0.02em",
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
