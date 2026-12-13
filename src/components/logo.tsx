import Link from "next/link";
import { site } from "@/content/site";
import { cn } from "@/components/ui";

export function LogoMark({
  className,
  invert = false,
}: {
  className?: string;
  invert?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden
      className={cn("size-8 shrink-0", className)}
    >
      <rect width="32" height="32" rx="9" fill={invert ? "#E1E0CC" : "#1e1e1e"} />
      <path
        d="M9 16.5l4.5 4.5L23 11.5"
        fill="none"
        stroke={invert ? "#1e1e1e" : "#fff"}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Logo({
  invert = false,
  className,
}: {
  invert?: boolean;
  className?: string;
}) {
  return (
    <Link
      href="/"
      className={cn("inline-flex items-center gap-2.5", className)}
      aria-label={`${site.name} home`}
    >
      <LogoMark invert={invert} />
      <span
        className={cn(
          "font-display text-[0.95rem] leading-[1.1] font-bold tracking-tight sm:text-xl",
          invert ? "text-[#E1E0CC]" : "text-ink",
        )}
      >
        {site.name}
      </span>
    </Link>
  );
}
