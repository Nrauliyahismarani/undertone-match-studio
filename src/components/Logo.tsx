import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={cn("size-8", className)} aria-hidden="true">
      <rect width="64" height="64" rx="18" className="fill-primary" />
      <circle cx="26" cy="32" r="13" className="fill-background" />
      <circle cx="38" cy="32" r="13" className="fill-rose" fillOpacity={0.85} />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <LogoMark />
      <span className="font-display text-2xl font-semibold tracking-tight text-foreground">
        BeautyMatch
      </span>
    </span>
  );
}
