import { parseWishFont, senderFontClass, wishFontClass, wishFonts, type WishFont } from "@/lib/card-fonts";
import { cn } from "@/lib/utils";

export function FontPicker({
  value,
  onChange,
}: {
  value: WishFont | string | undefined;
  onChange: (font: WishFont) => void;
}) {
  const selected = parseWishFont(value);

  return (
    <div>
      <p className="mb-2 text-xs uppercase tracking-[0.16em] text-pine/70">Wish font</p>
      <div className="flex flex-wrap gap-2">
        {wishFonts.map((font) => (
          <button
            key={font.id}
            type="button"
            onClick={() => onChange(font.id)}
            className={cn(
              "rounded-full border px-3 py-1 text-xs",
              selected === font.id ? "border-pine bg-pine text-cream" : "border-ink/10 bg-cream",
            )}
            style={{
              fontFamily:
                font.id === "caveat"
                  ? "var(--font-caveat), cursive"
                  : font.id === "great-vibes"
                    ? "var(--font-script), cursive"
                    : font.id === "allura"
                      ? "var(--font-allura), cursive"
                      : font.id === "patrick-hand"
                        ? "var(--font-patrick), cursive"
                        : "var(--font-cormorant), serif",
            }}
          >
            {font.label}
          </button>
        ))}
      </div>
      <div className="mt-3 rounded-2xl border border-ink/10 bg-white/70 px-4 py-3">
        <p className={cn("text-lg leading-snug text-ink", wishFontClass(selected))}>A Christmas wish for you.</p>
        <p className={cn("mt-2 text-ink", senderFontClass())}>From your name</p>
      </div>
    </div>
  );
}
