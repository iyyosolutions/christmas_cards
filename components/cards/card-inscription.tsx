import { WishSteps } from "@/components/cards/wish-steps";
import { senderFontClass, wishFontClass } from "@/lib/card-fonts";
import { signOff } from "@/lib/sign-off";
import type { CardDraft } from "@/lib/types";
import { cn } from "@/lib/utils";

export function CardInscription({
  draft,
  playing,
  greetingClassName,
  messageClassName,
  senderClassName,
}: {
  draft: CardDraft;
  playing: boolean;
  greetingClassName: string;
  messageClassName: string;
  senderClassName?: string;
}) {
  const greeting = draft.recipientName.trim() ? `Dear ${draft.recipientName.trim()},` : "";
  const wishes = (draft.wishes ?? []).filter((wish) => wish.message.trim());
  const message = draft.message.trim() || "A Christmas wish, written just for you.";
  const sender = signOff(draft.senderName);
  const wishFont = wishFontClass(draft.style?.fontStyle);
  const color = draft.style?.textColor;
  const colorStyle = color ? { color } : undefined;

  return (
    <div className="flex min-h-0 flex-col gap-2 overflow-hidden">
      {greeting ? (
        <p className={cn(greetingClassName, wishFont)} style={colorStyle}>
          {greeting}
        </p>
      ) : null}
      {wishes.length > 0 ? (
        <WishSteps
          wishes={wishes}
          playing={playing}
          messageClassName={cn(messageClassName, wishFont)}
          senderClassName={cn("mt-1", senderFontClass(), senderClassName)}
          messageStyle={colorStyle}
        />
      ) : (
        <>
          <p className={cn("min-h-0 overflow-y-auto", messageClassName, wishFont)} style={colorStyle}>
            {message}
          </p>
          <p className={cn("mt-1 shrink-0", senderFontClass(), senderClassName)}>{sender}</p>
        </>
      )}
    </div>
  );
}
