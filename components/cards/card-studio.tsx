"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { saveCard } from "@/app/actions/cards";
import { GreetingCard } from "@/components/cards/greeting-card";
import { OpeningCard } from "@/components/cards/opening-card";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/field";
import { LoadingOverlay } from "@/components/ui/loading-state";
import type { CardStyle } from "@/lib/types";
import type { Template } from "@/lib/templates";
import { coloursFor, MESSAGE_LIMIT, wishes as wishList, wishCategories, type WishCategory } from "@/lib/wishes";
import { cn } from "@/lib/utils";

type PreviewMode = "desktop" | "mobile" | "front";

export function CardStudio({
  template,
  designId,
  senderName,
}: {
  template: Template;
  designId: string;
  senderName: string;
}) {
  const router = useRouter();
  const cardRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"general" | "personal">("general");
  const [recipientName, setRecipientName] = useState("");
  const [message, setMessage] = useState("");
  const [sender, setSender] = useState(senderName);
  const [wishes, setWishes] = useState([{ message: "", senderName }]);
  const [activeWish, setActiveWish] = useState(0);
  const [category, setCategory] = useState<WishCategory>("Heartfelt");
  const [style, setStyle] = useState<CardStyle>({
    textColor: coloursFor(designId)[0].value,
    fontStyle: "serif",
    textAlign: "left",
  });
  const [preview, setPreview] = useState<PreviewMode>("front");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  const colours = coloursFor(designId);
  const personalWishes = wishes
    .map((wish) => ({ message: wish.message.trim(), senderName: wish.senderName.trim() }))
    .filter((wish) => wish.message);
  const draft = {
    templateId: designId,
    recipientName: mode === "personal" ? recipientName : "",
    message: mode === "personal" ? personalWishes.map((wish) => wish.message).join("\n\n") : message,
    senderName: mode === "personal" ? personalWishes[0]?.senderName || sender : sender,
    wishes: mode === "personal" ? personalWishes : undefined,
    style,
  };

  function updateStyle(patch: Partial<CardStyle>) {
    setStyle((current) => ({ ...current, ...patch }));
  }

  async function onGenerate() {
    if (mode === "general" && message.trim().length < 8) {
      setError("Write a slightly longer wish.");
      return;
    }
    if (mode === "personal" && recipientName.trim().length < 1) {
      setError("Add the recipient's name, or switch to a general wish.");
      return;
    }
    if (mode === "personal" && personalWishes.some((wish) => wish.message.length < 8)) {
      setError("Each wish needs a few more words.");
      return;
    }
    if (mode === "personal" && personalWishes.length < 1) {
      setError("Add at least one wish.");
      return;
    }
    setPending(true);
    setError(null);
    let imageDataUrl: string | undefined;
    if (cardRef.current) {
      const { toPng } = await import("html-to-image");
      await document.fonts.ready;
      imageDataUrl = await toPng(cardRef.current, { pixelRatio: 3, cacheBust: true });
    }
    if (!imageDataUrl) {
      setPending(false);
      setError("The card image could not be created.");
      return;
    }
    const result = await saveCard({
      ...draft,
      wishMode: mode,
      imageDataUrl,
    });
    if (result.error || !result.slug) {
      setPending(false);
      setError(result.error ?? "The card could not be saved.");
      return;
    }
    router.push(`/share/${result.slug}`);
  }

  return (
    <div className="relative mx-auto grid max-w-6xl items-start gap-10 px-5 py-12 lg:grid-cols-[minmax(0,1fr)_440px]">
      <LoadingOverlay show={pending} label="Making your card…" />
      <div className="space-y-8">
        <div>
          <h1 className="font-serif text-5xl text-pine-deep">{template.name}</h1>
        </div>

        <fieldset className="space-y-3">
          <legend className="text-xs uppercase tracking-[0.16em] text-pine/70">Recipient</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            <button type="button" onClick={() => setMode("general")} className={choiceClass(mode === "general")}>
              <span className="block font-medium">General Christmas wish</span>
            </button>
            <button type="button" onClick={() => setMode("personal")} className={choiceClass(mode === "personal")}>
              <span className="block font-medium">Personalised Christmas wish</span>
            </button>
          </div>
          {mode === "personal" && (
            <div className="space-y-3 pt-2">
              <div>
                <Label htmlFor="recipient">Recipient&apos;s name</Label>
                <Input id="recipient" value={recipientName} maxLength={40} onChange={(event) => setRecipientName(event.target.value)} />
              </div>
            </div>
          )}
        </fieldset>

        {mode === "personal" ? (
          <div className="space-y-6">
            {wishes.map((wish, index) => (
              <div key={index} className="space-y-3 rounded-2xl border border-ink/10 bg-cream/60 p-4">
                <div className="flex items-center justify-between">
                  <p className="text-xs uppercase tracking-[0.16em] text-pine/70">Wish {index + 1}</p>
                  {wishes.length > 1 && (
                    <button type="button" className="text-xs text-berry" onClick={() => setWishes((current) => current.filter((_, item) => item !== index))}>
                      Remove
                    </button>
                  )}
                </div>
                <div>
                  <Label htmlFor={`from-${index}`}>From</Label>
                  <Input
                    id={`from-${index}`}
                    value={wish.senderName}
                    maxLength={40}
                    onChange={(event) => setWishes((current) => current.map((item, itemIndex) => itemIndex === index ? { ...item, senderName: event.target.value } : item))}
                  />
                </div>
                <div>
                  <Label htmlFor={`wish-${index}`}>Christmas wish</Label>
                  <Textarea
                    id={`wish-${index}`}
                    value={wish.message}
                    maxLength={MESSAGE_LIMIT}
                    placeholder="Write this person's wish."
                    onFocus={() => setActiveWish(index)}
                    onChange={(event) => setWishes((current) => current.map((item, itemIndex) => itemIndex === index ? { ...item, message: event.target.value } : item))}
                  />
                  <p className="mt-1 text-right text-xs text-ink/50">{wish.message.length}/{MESSAGE_LIMIT}</p>
                </div>
              </div>
            ))}
            {wishes.length < 8 && (
              <Button type="button" variant="outline" onClick={() => setWishes((current) => [...current, { message: "", senderName: "" }])}>
                Add another person&apos;s wish
              </Button>
            )}
          </div>
        ) : (
        <div>
          <Label htmlFor="message">Your Christmas wish</Label>
          <Textarea id="message" value={message} maxLength={MESSAGE_LIMIT} onChange={(event) => setMessage(event.target.value)} placeholder="Write your own, or choose a suggestion below." />
          <p className="mt-1 text-right text-xs text-ink/50">{message.length}/{MESSAGE_LIMIT}</p>
        </div>
        )}
        <div>
          <div className="mt-3 flex flex-wrap gap-2">
            {wishCategories.map((item) => (
              <button key={item} type="button" onClick={() => setCategory(item)} className={cn("rounded-full border px-3 py-1 text-xs", category === item ? "border-pine bg-pine text-cream" : "border-ink/10 bg-cream")}>
                {item}
              </button>
            ))}
          </div>
          <div className="mt-3 space-y-2">
            {wishList.filter((wish) => wish.category === category).map((wish) => (
              <button key={wish.text} type="button" onClick={() => {
                const text = wish.text.slice(0, MESSAGE_LIMIT);
                if (mode === "personal") {
                  setWishes((current) => current.map((item, index) => index === activeWish ? { ...item, message: text } : item));
                } else {
                  setMessage(text);
                }
              }} className="block w-full rounded-2xl border border-ink/10 bg-cream px-4 py-3 text-left text-sm text-ink/80 hover:border-gold">
                {wish.text}
              </button>
            ))}
          </div>
        </div>

        <fieldset className="space-y-3">
          <legend className="text-xs uppercase tracking-[0.16em] text-pine/70">Text</legend>
          <div className="flex flex-wrap gap-2">
            {colours.map((colour) => (
              <button key={colour.value} type="button" aria-label={colour.label} onClick={() => updateStyle({ textColor: colour.value })} className={cn("size-8 rounded-full border-2", style.textColor === colour.value ? "border-pine" : "border-transparent")} style={{ background: colour.value }} />
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {(["serif", "sans", "script"] as const).map((font) => (
              <button key={font} type="button" onClick={() => updateStyle({ fontStyle: font })} className={cn("rounded-full border px-3 py-1 text-xs capitalize", style.fontStyle === font ? "border-pine bg-pine text-cream" : "border-ink/10 bg-cream")}>
                {font}
              </button>
            ))}
            {(["left", "center"] as const).map((align) => (
              <button key={align} type="button" onClick={() => updateStyle({ textAlign: align })} className={cn("rounded-full border px-3 py-1 text-xs capitalize", style.textAlign === align ? "border-pine bg-pine text-cream" : "border-ink/10 bg-cream")}>
                {align}
              </button>
            ))}
          </div>
        </fieldset>

        {error && <p className="text-sm text-berry">{error}</p>}
        <Button onClick={onGenerate} pending={pending}>
          {pending ? "Generating…" : "Generate Christmas Card"}
        </Button>
      </div>

      <div className="lg:sticky lg:top-24">
        <div className="mb-3 flex gap-2">
          {(["desktop", "mobile", "front"] as const).map((item) => (
            <button key={item} type="button" onClick={() => setPreview(item)} className={cn("rounded-full px-3 py-1 text-xs capitalize", preview === item ? "bg-pine text-cream" : "bg-cream text-ink/70")}>
              {item}
            </button>
          ))}
        </div>
        <div className={cn("mx-auto flex justify-center", preview === "mobile" && "w-[280px] rounded-[36px] border-8 border-pine-deep bg-pine-deep p-2")}>
          <div className={cn("w-full", preview === "mobile" ? "max-w-[250px]" : preview === "desktop" ? "max-w-[360px]" : "max-w-[420px]")}>
            <OpeningCard draft={draft} auto />
          </div>
        </div>
        <div ref={cardRef} className="pointer-events-none fixed top-0 left-[-2000px] w-[480px]" aria-hidden>
          <GreetingCard draft={draft} />
        </div>
        <p className="mt-3 text-center text-xs text-ink/50">Click the card to open it. The saved image stays flat.</p>
      </div>
    </div>
  );
}

function choiceClass(active: boolean) {
  return cn("rounded-2xl border px-4 py-3 text-left", active ? "border-pine bg-cream" : "border-ink/10 bg-cream/50");
}
