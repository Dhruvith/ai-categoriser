"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * Small mono pill prefixed with #. Clicking filters the grid via the search
 * route (deep-linkable). Pass `onClick` to intercept instead of navigating.
 */
export function TagPill({
  tag,
  onClick,
  className,
}: {
  tag: string;
  onClick?: (tag: string) => void;
  className?: string;
}) {
  const classes = cn(
    "inline-flex items-center rounded-full border border-hairline bg-bg/60 px-2 py-0.5 font-mono text-[11px] text-muted transition-colors hover:border-accent/40 hover:bg-accent-soft/50 hover:text-accent",
    className,
  );

  if (onClick) {
    return (
      <button
        type="button"
        className={classes}
        onClick={(e) => {
          e.stopPropagation();
          onClick(tag);
        }}
      >
        #{tag}
      </button>
    );
  }

  return (
    <Link
      href={`/search?tag=${encodeURIComponent(tag)}`}
      className={classes}
      onClick={(e) => e.stopPropagation()}
    >
      #{tag}
    </Link>
  );
}
