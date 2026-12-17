import type { Shade } from "@/data/types";
import { shadeColor } from "@/lib/format";
import { cn } from "@/lib/utils";

export function ShadeSwatch({ shade, className }: { shade: Shade; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("inline-block size-4 shrink-0 rounded-full border border-border", className)}
      style={{ backgroundColor: shadeColor(shade.skinTone, shade.undertone) }}
    />
  );
}

export function ShadeChip({ shade, highlight = false }: { shade: Shade; highlight?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border bg-background px-2.5 py-1 text-xs",
        highlight && "border-rose bg-blush font-medium",
      )}
    >
      <ShadeSwatch shade={shade} className="size-3" />
      {shade.name}
    </span>
  );
}
