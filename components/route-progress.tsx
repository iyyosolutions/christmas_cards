"use client";

import { useEffect, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { Spinner } from "@/components/ui/spinner";

export function RouteProgress() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [active, setActive] = useState(false);

  useEffect(() => {
    setActive(false);
  }, [pathname, searchParams]);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as HTMLElement | null)?.closest("a");
      if (!link || link.target === "_blank" || link.hasAttribute("download")) return;
      const href = link.getAttribute("href");
      if (!href || href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("#")) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname && url.search === window.location.search) return;
      setActive(true);
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!active) return null;

  return (
    <>
      <div className="pointer-events-none absolute inset-x-0 top-0 z-50 h-1 overflow-hidden rounded-t-[inherit]" aria-hidden>
        <div className="h-full w-1/3 bg-[#7eb8b2] motion-safe:animate-pulse" />
      </div>
      <div className="pointer-events-none absolute right-3 top-3 z-50 sm:right-5 sm:top-5" role="status" aria-live="polite" aria-label="Loading">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-2.5 py-1.5 shadow-[3px_4px_0_rgba(60,50,40,0.12)]">
          <Spinner size="sm" />
        </span>
      </div>
    </>
  );
}
