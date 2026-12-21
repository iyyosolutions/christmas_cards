import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function siteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (explicit) return explicit;
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
  if (vercel) return `https://${vercel.replace(/^https?:\/\//, "")}`;
  return "http://localhost:3000";
}

function firstHeader(value: string | null) {
  return value?.split(",")[0]?.trim() || "";
}

export async function publicOrigin() {
  const { headers } = await import("next/headers");
  const headerList = await headers();
  const host = firstHeader(headerList.get("x-forwarded-host") ?? headerList.get("host"));
  const proto = firstHeader(headerList.get("x-forwarded-proto"));
  const local = !host || host.includes("localhost") || host.startsWith("127.");
  if (host && !local) return `${proto || "https"}://${host}`;
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (explicit && !explicit.includes("localhost")) return explicit;
  if (host) return `${proto || "http"}://${host}`;
  return siteUrl();
}

export function cardUrl(slug: string) {
  return `${siteUrl()}/card/${slug}`;
}
