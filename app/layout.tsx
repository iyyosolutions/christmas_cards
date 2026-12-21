import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import { RouteProgress } from "@/components/route-progress";
import { SiteHeader } from "@/components/site-header";
import { alluraFont, cormorantFont, dancingFont, displayFont, handFont, outfitFont, patrickFont, scriptFont } from "@/lib/fonts";
import { siteUrl } from "@/lib/utils";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: "Send A Wish — Christmas cards",
  description: "Create a personal Christmas card and share it with someone you love.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${outfitFont.variable} ${cormorantFont.variable} ${scriptFont.variable} ${displayFont.variable} ${handFont.variable} ${dancingFont.variable} ${alluraFont.variable} ${patrickFont.variable} h-full antialiased`}>
      <body className="min-h-full pb-14">
        <div className="notebook relative mx-1.5 my-2 min-h-[calc(100dvh-4.75rem)] max-w-5xl overflow-hidden rounded-2xl border border-black/10 sm:mx-auto sm:my-6 sm:min-h-[calc(100vh-5.5rem)] sm:rounded-[28px]">
          <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-center gap-2 overflow-hidden pt-1.5 sm:gap-6 sm:pt-2" aria-hidden>
            {Array.from({ length: 8 }).map((_, index) => (
              <span key={index} className="h-5 w-2 shrink-0 rounded-b-full border-2 border-[#8d8680] bg-[#d9d4cc] shadow-inner sm:h-7 sm:w-3" />
            ))}
          </div>
          <Suspense fallback={null}>
            <RouteProgress />
          </Suspense>
          <SiteHeader />
          <main className="relative z-10 px-4 pb-10 pt-2 sm:px-10">{children}</main>
        </div>
        <a
          href="https://iyyosolutions.com"
          target="_blank"
          rel="noopener noreferrer"
          className="tape fixed inset-x-0 bottom-0 z-40 flex h-11 items-center justify-center px-3 text-center text-[11px] font-medium leading-tight tracking-wide text-[#1f3d3a] sm:text-sm"
        >
          Designed &amp; Developed by IYYO SOLUTIONS
        </a>
      </body>
    </html>
  );
}
