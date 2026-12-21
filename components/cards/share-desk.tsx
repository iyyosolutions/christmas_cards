"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { signOff } from "@/lib/sign-off";

export function ShareDesk({
  slug,
  senderName,
  recipientName,
  imageUrl,
}: {
  slug: string;
  senderName: string;
  recipientName: string | null;
  imageUrl: string | null;
}) {
  const [note, setNote] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const who = recipientName?.trim() || "";
  const sendLabel = who ? `Send to ${who}` : "Send this wish";

  function shareUrl() {
    return `${window.location.origin}/card/${slug}`;
  }

  function shareText() {
    const forWho = who ? ` for ${who}` : "";
    const from = signOff(senderName);
    const intro = from === "Made with love" ? `I made you a Christmas card${forWho}.` : `I made you a Christmas card${forWho}, from ${from}.`;
    return `${intro} Tap to open it — it unfolds.`;
  }

  async function cardFile() {
    if (!imageUrl) return undefined;
    try {
      const response = await fetch(imageUrl);
      if (!response.ok) return undefined;
      const blob = await response.blob();
      const type = blob.type || "image/png";
      const name = type.includes("jpeg") ? "christmas-card.jpg" : "christmas-card.png";
      return new File([blob], name, { type });
    } catch {
      return undefined;
    }
  }

  async function send() {
    setPending(true);
    setNote(null);
    const url = shareUrl();
    const text = shareText();
    const file = await cardFile();
    const payload: ShareData = { title: sendLabel, text, url };
    try {
      if (typeof navigator.share === "function") {
        const withFile = file ? { ...payload, files: [file] } : payload;
        if (file && navigator.canShare?.({ files: [file] })) {
          await navigator.share(withFile);
        } else {
          await navigator.share(payload);
        }
        setNote("Opened your share sheet.");
        return;
      }
      window.open(`https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`, "_blank", "noopener,noreferrer");
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      window.open(`https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`, "_blank", "noopener,noreferrer");
    } finally {
      setPending(false);
    }
  }

  async function copy() {
    await navigator.clipboard.writeText(shareUrl());
    setNote("Link copied.");
  }

  function whatsapp() {
    window.open(`https://wa.me/?text=${encodeURIComponent(`${shareText()} ${shareUrl()}`)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="space-y-4 rounded-[28px] border border-ink/10 bg-cream/90 p-3 sm:p-5">
      <p className="text-xs uppercase tracking-[0.2em] text-pine/60">Send it</p>
      <Button type="button" className="w-full" size="lg" pending={pending} onClick={send}>
        {pending ? "Preparing…" : sendLabel}
      </Button>
      <div className="grid grid-cols-2 gap-2 [&>button]:w-full sm:flex sm:flex-wrap sm:[&>button]:w-auto">
        <Button type="button" variant="outline" size="sm" onClick={whatsapp}>
          WhatsApp
        </Button>
        <Button type="button" variant="outline" size="sm" onClick={copy}>
          Copy link
        </Button>
      </div>
      {note && <p className="text-sm text-pine">{note}</p>}
    </div>
  );
}
