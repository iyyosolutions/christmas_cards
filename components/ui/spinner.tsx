import { cn } from "@/lib/utils";

export function Spinner({
  className,
  size = "sm",
}: {
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const dim = size === "lg" ? "size-10" : size === "md" ? "size-8" : "size-4";

  return (
    <span className={cn("relative inline-block shrink-0 text-pine-deep", dim, className)} aria-hidden>
      <span className="absolute inset-0 rounded-full border-2 border-current/25 border-t-current motion-safe:animate-spin" />
      <svg
        className="absolute inset-[22%] motion-safe:animate-[spin_2.6s_linear_infinite_reverse]"
        viewBox="0 0 24 24"
        fill="none"
      >
        <path
          d="M12 2.5v19M4.2 7.2l15.6 9.6M4.2 16.8l15.6-9.6"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d="M12 6.2 10.2 4.8M12 6.2l1.8-1.4M12 17.8l-1.8 1.4M12 17.8l1.8 1.4M7.1 9.1 5 8.6M7.1 9.1 6.2 7.1M16.9 14.9l2.1.5M16.9 14.9l.9 2M7.1 14.9 5 15.4M7.1 14.9l-.9 2M16.9 9.1l2.1-.5M16.9 9.1l.9-2"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}
