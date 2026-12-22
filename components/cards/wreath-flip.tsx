"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CardInscription } from "@/components/cards/card-inscription";
import { CardPhoto } from "@/components/cards/card-photo";
import type { CardDraft } from "@/lib/types";
import { FRONT_HOLD_MS } from "@/lib/use-auto-open";

export function WreathFlip({ draft }: { draft: CardDraft }) {
  const [showBack, setShowBack] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => {
      setShowBack(true);
      setReady(true);
    }, reduced ? 0 : FRONT_HOLD_MS);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="mx-auto w-full max-w-sm">
      <div className="relative aspect-[3/4] w-full [perspective:1400px]">
        <motion.button
          type="button"
          className="relative block h-full w-full [transform-style:preserve-3d]"
          animate={{ rotateY: showBack ? 180 : 0 }}
          transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
          onClick={() => ready && setShowBack((side) => !side)}
          aria-label="Flip the card"
        >
          <div className="absolute inset-0 overflow-hidden rounded-[18px] [backface-visibility:hidden]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/designs/wreath-front.png" alt="" className="h-full w-full object-cover" />
          </div>
          <div className="absolute inset-0 overflow-hidden rounded-[18px] [transform:rotateY(180deg)] [backface-visibility:hidden]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/designs/wreath-back.png" alt="" className="h-full w-full object-cover" />
            <div className="absolute inset-x-[18%] top-[22%] bottom-[20%] flex flex-col justify-center overflow-hidden px-2 text-center text-[#7a2430]">
              {draft.photoUrl ? <CardPhoto src={draft.photoUrl} className="mb-2" /> : null}
              <CardInscription
                draft={draft}
                playing={showBack}
                greetingClassName="text-xl"
                messageClassName="text-base leading-snug"
              />
            </div>
          </div>
        </motion.button>
      </div>
      {ready && <p className="mt-3 text-center text-xs text-ink/50">Tap the card to flip it</p>}
    </div>
  );
}
