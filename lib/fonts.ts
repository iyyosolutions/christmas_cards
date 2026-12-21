import { Allura, Caveat, Cormorant_Garamond, Dancing_Script, Great_Vibes, Oswald, Outfit, Patrick_Hand } from "next/font/google";

export const handFont = Caveat({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-caveat",
});

export const displayFont = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["500", "600"],
});

export const outfitFont = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const cormorantFont = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const scriptFont = Great_Vibes({
  variable: "--font-script",
  subsets: ["latin"],
  weight: "400",
});

export const dancingFont = Dancing_Script({
  variable: "--font-dancing",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const alluraFont = Allura({
  variable: "--font-allura",
  subsets: ["latin"],
  weight: "400",
});

export const patrickFont = Patrick_Hand({
  variable: "--font-patrick",
  subsets: ["latin"],
  weight: "400",
});
