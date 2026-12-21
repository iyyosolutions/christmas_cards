import { surpriseOgImage } from "@/lib/og-surprise";

export const alt = "Surprise!";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const runtime = "nodejs";

export default function Image() {
  return surpriseOgImage();
}
