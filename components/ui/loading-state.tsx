import { handFont } from "@/lib/fonts";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";

export function LoadingState({
  label = "Just a moment…",
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div className={cn("flex min-h-[40vh] flex-col items-center justify-center gap-3 py-16 text-center", className)} role="status" aria-live="polite">
      <span className="inline-flex flex-col items-center gap-2 rounded-2xl bg-white/90 px-5 py-4 shadow-[3px_4px_0_rgba(60,50,40,0.12)]">
        <Spinner size="lg" />
        <p className={`${handFont.className} text-2xl leading-none text-[#2c2824]`}>{label}</p>
      </span>
    </div>
  );
}

export function LoadingOverlay({
  show,
  label,
}: {
  show: boolean;
  label: string;
}) {
  if (!show) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-[#2c313b]/45 p-4 pb-16"
      role="status"
      aria-live="polite"
    >
      <div className="flex flex-col items-center gap-2 rounded-2xl bg-white/90 px-5 py-4 shadow-[3px_4px_0_rgba(60,50,40,0.12)]">
        <Spinner size="lg" />
        <p className={`${handFont.className} text-2xl leading-none text-[#2c2824]`}>{label}</p>
      </div>
    </div>
  );
}
