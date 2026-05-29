"use client";

import type { Item } from "@/lib/types";
import { useCurioStore } from "@/lib/store";
import { formatDate, hostLabel } from "@/lib/format";
import { PENDING_EXCERPT } from "@/lib/constants";
import { SourceChip } from "./SourceChip";
import { TagPill } from "./TagPill";
import { cn } from "@/lib/utils";

export function ClippingCard({
  item,
  index = 0,
}: {
  item: Item;
  /** position used to stagger the entrance animation */
  index?: number;
}) {
  const setOpenItem = useCurioStore((s) => s.setOpenItem);
  const host = hostLabel(item.url);
  const isNote = item.url === null;
  const isPending = item.excerpt === PENDING_EXCERPT;

  return (
    <article
      className={cn(
        "clip-card clip-enter relative mb-4 break-inside-avoid overflow-hidden rounded-lg border border-hairline bg-surface p-4",
      )}
      style={{ animationDelay: `${Math.min(index, 12) * 45}ms` }}
    >
      {/* Primary action covers the whole card; tags sit above it. */}
      <button
        type="button"
        onClick={() => setOpenItem(item.id)}
        className="absolute inset-0 z-0 cursor-pointer"
        aria-label={`Open “${item.title}”`}
      />

      <div className="pointer-events-none relative z-10 flex flex-col gap-2.5">
        <div className="flex items-center justify-between gap-3">
          <SourceChip kind={item.kind} isNote={isNote} />
          <time
            dateTime={item.createdAt}
            className="font-mono text-[10px] tracking-wide text-muted"
          >
            {formatDate(item.createdAt)}
          </time>
        </div>

        <h3 className="font-display text-[19px] font-medium leading-snug text-ink">
          {item.title}
        </h3>

        <p
          className={cn(
            "line-clamp-3 text-[13.5px] leading-relaxed text-muted",
            isPending && "italic text-muted/70",
          )}
        >
          {item.excerpt}
        </p>

        {host && (
          <p className="truncate font-mono text-[10.5px] text-muted/70">
            {host}
          </p>
        )}

        {item.tags.length > 0 && (
          <div className="pointer-events-auto flex flex-wrap gap-1.5 pt-0.5">
            {item.tags.map((t) => (
              <TagPill key={t} tag={t} />
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
