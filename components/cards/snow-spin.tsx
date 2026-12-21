"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CardInscription } from "@/components/cards/card-inscription";
import type { CardDraft } from "@/lib/types";

export function SnowSpin({ draft }: { draft: CardDraft }) {
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => {
      setOpen(true);
      setReady(true);
    }, reduced ? 0 : 600);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="mx-auto w-full max-w-sm">
      <button
        type="button"
        className="relative block aspect-[3/4] w-full overflow-hidden rounded-[18px] bg-[#0b2744]"
        onClick={() => ready && setOpen((value) => !value)}
        aria-label={open ? "Close the card" : "Open the card"}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/designs/snow-back.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-x-[12%] top-[22%] bottom-[22%] flex flex-col items-center justify-center overflow-hidden px-2 text-center text-[#f4e7c3]">
          {draft.photoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={draft.photoUrl} alt="" className="mx-auto mb-2 h-auto max-h-40 w-48 max-w-full rounded-md object-contain" />
          ) : null}
          <CardInscription
            draft={draft}
            playing={open}
            greetingClassName="text-xl"
            messageClassName="text-base leading-snug"
            senderClassName="text-[#f4e7c3]/80"
          />
        </div>
        <motion.div
          className="absolute inset-0 overflow-hidden"
          style={{ transformOrigin: "center" }}
          animate={{
            rotate: open ? 18 : 0,
            scale: open ? 0 : 1,
            opacity: open ? 0 : 1,
            borderRadius: open ? "50%" : "0%",
          }}
          transition={{ duration: 0.95, ease: [0.4, 0, 0.2, 1] }}
        >
          <video
            src="/designs/snow-spin.mp4"
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          />
        </motion.div>
      </button>
      {ready && <p className="mt-3 text-center text-xs text-ink/50">{open ? "Tap the card to close it" : "Tap the card to open it"}</p>}
    </div>
  );
}
