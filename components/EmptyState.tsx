import { cn } from "@/lib/utils";

/**
 * Editorial empty layout. Not centered-giant-hero — a quiet left-aligned
 * clippings note prompting the first capture.
 */
export function EmptyState({
  title = "Nothing filed yet.",
  body = "Paste a link or a stray thought into the bar above. Curio detects the source and files it into a collection — automatically.",
  className,
}: {
  title?: string;
  body?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative max-w-md rounded-lg border border-dashed border-hairline bg-surface/50 p-8",
        className,
      )}
    >
      <span
        aria-hidden
        className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent"
      >
        Empty shelf
      </span>
      <h2 className="mt-3 font-display text-2xl font-medium leading-tight text-ink">
        {title}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
    </div>
  );
}
