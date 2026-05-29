import type { SourceTypeId } from "@/lib/types";
import { getSourceType } from "@/lib/sourceTypes";
import { getCollection } from "@/lib/collections";
import { cn } from "@/lib/utils";

/**
 * Uppercase mono source mark with a hue dot derived from the item kind.
 * Marks are plain text (never brand icons). A url-less note reads "NOTE".
 */
export function SourceChip({
  kind,
  isNote = false,
  className,
}: {
  kind: SourceTypeId;
  isNote?: boolean;
  className?: string;
}) {
  const source = getSourceType(kind);
  const hue = getCollection(source.defaultCollection).hue;
  const mark = isNote ? "NOTE" : source.mark;
  const label = isNote ? "Note" : source.label;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted",
        className,
      )}
      title={label}
    >
      <span
        aria-hidden
        className="size-1.5 rounded-full ring-1 ring-black/5"
        style={{ backgroundColor: hue }}
      />
      <span className="font-medium text-ink/70">{mark}</span>
      <span className="text-muted/80">· {label}</span>
    </span>
  );
}
