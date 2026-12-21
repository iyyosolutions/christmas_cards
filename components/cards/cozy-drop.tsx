"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CardInscription } from "@/components/cards/card-inscription";
import type { CardDraft } from "@/lib/types";

export function CozyDrop({ draft }: { draft: CardDraft }) {
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => {
      setOpen(true);
      setReady(true);
    }, reduced ? 0 : 400);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="mx-auto w-full max-w-sm">
      <button
        type="button"
        className="relative block aspect-[3/4] w-full overflow-hidden rounded-[18px] bg-[#a33b3b]"
        onClick={() => ready && setOpen((value) => !value)}
        aria-label={open ? "Close the card" : "Open the card"}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/designs/cozy-bear-back.png" alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-x-[14%] top-[14%] bottom-[14%] flex flex-col items-center justify-center overflow-hidden px-2 text-center text-[#8d3a38]">
          {draft.photoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={draft.photoUrl} alt="" className="mx-auto mb-2 h-auto max-h-40 w-48 max-w-full rounded-md object-contain" />
          ) : null}
          <CardInscription
            draft={draft}
            playing={open}
            greetingClassName="text-xl"
            messageClassName="text-base leading-snug"
          />
        </div>
        <motion.div
          className="absolute inset-0"
          animate={open ? { y: "112%", rotate: 4 } : { y: "0%", rotate: 0 }}
          transition={{ type: "spring", stiffness: 90, damping: 14, mass: 0.8 }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/designs/cozy-bear-front.png" alt="" className="h-full w-full object-cover" />
        </motion.div>
      </button>
      {ready && <p className="mt-3 text-center text-xs text-ink/50">{open ? "Tap the card to close it" : "Tap the card to open it"}</p>}
    </div>
  );
}
