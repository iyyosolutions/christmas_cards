import { cn } from "@/lib/utils";

export function CardPhoto({
  src,
  className,
}: {
  src: string;
  className?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      className={cn(
        "mx-auto block h-auto max-h-40 w-auto max-w-full shrink-0 rounded-md object-contain object-center",
        className,
      )}
    />
  );
}
