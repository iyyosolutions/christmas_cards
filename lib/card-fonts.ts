export const wishFonts = [
  { id: "serif", label: "Serif" },
  { id: "caveat", label: "Caveat" },
  { id: "great-vibes", label: "Great Vibes" },
  { id: "allura", label: "Allura" },
  { id: "patrick-hand", label: "Patrick Hand" },
] as const;

export type WishFont = (typeof wishFonts)[number]["id"];

export function parseWishFont(value: unknown): WishFont {
  if (value === "caveat" || value === "great-vibes" || value === "allura" || value === "patrick-hand") return value;
  if (value === "script") return "great-vibes";
  return "serif";
}

export function wishFontClass(value: unknown) {
  const font = parseWishFont(value);
  if (font === "caveat") return "[font-family:var(--font-caveat),cursive]";
  if (font === "great-vibes") return "[font-family:var(--font-script),cursive]";
  if (font === "allura") return "[font-family:var(--font-allura),cursive]";
  if (font === "patrick-hand") return "[font-family:var(--font-patrick),cursive]";
  return "font-serif";
}

export function senderFontClass() {
  return "[font-family:var(--font-dancing),cursive] text-[1.65rem] leading-none normal-case tracking-normal";
}
