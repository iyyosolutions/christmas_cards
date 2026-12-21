"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { dancingFont } from "@/lib/fonts";
import { signOff } from "@/lib/sign-off";

export function ShareDesk({
  slug,
  senderName,
  recipientName,
}: {
  slug: string;
  senderName: string;
  recipientName: string | null;
  imageUrl?: string | null;
}) {
  const [note, setNote] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const who = recipientName?.trim() || "";
  const sendLabel = who ? `Send to ${who}` : "Send this wish";

  function shareUrl() {
    return `${window.location.origin}/card/${slug}`;
  }

  function previewUrl() {
    return `${window.location.origin}/card/${slug}/opengraph-image`;
  }

  function shareText() {
    const forWho = who ? ` for ${who}` : "";
    const from = signOff(senderName);
    const intro = from === "Made with love" ? `I made you a Christmas card${forWho}.` : `I made you a Christmas card${forWho}, from ${from}.`;
    return `${intro} Tap to open it — it unfolds.`;
  }

  async function surpriseFromCanvas() {
    const family = "Dancing Script Share";
    const face = new FontFace(family, "url(/fonts/DancingScript-Bold.ttf)");
    await face.load();
    document.fonts.add(face);
    await document.fonts.load(`700 168px "${family}"`);
    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = 630;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#c45b58";
    ctx.font = `700 168px "${family}"`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("Surprise!", canvas.width / 2, canvas.height / 2);
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
    if (!blob) return undefined;
    return new File([blob], "surprise.png", { type: "image/png" });
  }

  async function cardFile() {
    try {
      const drawn = await surpriseFromCanvas();
      if (drawn) return drawn;
    } catch {
      // fall through to the generated preview image
    }
    try {
      const response = await fetch(previewUrl());
      if (!response.ok) return undefined;
      const blob = await response.blob();
      return new File([blob], "surprise.png", { type: blob.type || "image/png" });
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
      <div className="flex aspect-[1200/630] w-full items-center justify-center rounded-2xl bg-white shadow-sm">
        <p className={`${dancingFont.className} text-5xl text-[#c45b58] sm:text-7xl`}>Surprise!</p>
      </div>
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
