"use client";

import { useEffect, useState } from "react";
import { CardInscription } from "@/components/cards/card-inscription";
import { GreetingCard } from "@/components/cards/greeting-card";
import type { CardDraft } from "@/lib/types";
import { cn } from "@/lib/utils";

export function OpeningCard({
  draft,
  auto = false,
}: {
  draft: CardDraft;
  auto?: boolean;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!auto) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => setOpen(true), reduced ? 0 : 500);
    return () => window.clearTimeout(timer);
  }, [auto]);

  const align = draft.style?.textAlign === "center" ? "text-center" : "text-left";

  return (
    <div className="w-full [perspective:1400px]">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="relative block aspect-[3/4] w-full cursor-pointer text-left"
      >
        <div className={cn("absolute inset-0 flex flex-col justify-start gap-4 overflow-hidden rounded-[28px] bg-[#fff9f0] px-4 py-5 shadow-[0_18px_40px_rgba(18,61,43,0.12)] sm:px-7 sm:py-8", align)}>
          {draft.photoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={draft.photoUrl} alt="" className="h-auto max-h-36 w-44 max-w-full shrink-0 rounded-md object-contain" />
          ) : null}
          <CardInscription
            draft={draft}
            playing={open}
            greetingClassName="text-3xl leading-none text-[#123d2b]"
            messageClassName="text-xl leading-snug text-[#241c16]/85"
            senderClassName="text-[#c62828]"
          />
        </div>
        <div
          className={cn(
            "absolute inset-0 origin-left transition-transform duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] [transform-style:preserve-3d]",
            open ? "[transform:rotateY(-168deg)]" : "[transform:rotateY(0deg)]",
          )}
        >
          <div className="absolute inset-0 [backface-visibility:hidden]">
            <GreetingCard draft={draft} />
          </div>
          <div className="absolute inset-0 rounded-[28px] border border-[#d4af65]/40 bg-[#f4efe4] [transform:rotateY(180deg)] [backface-visibility:hidden]" />
        </div>
      </button>
      <p className="mt-2 text-center text-xs text-ink/45">{open ? "Click to close" : "Click to open"}</p>
    </div>
  );
}
