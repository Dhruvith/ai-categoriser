"use client";

import type { Item } from "@/lib/types";
import { ClippingCard } from "./ClippingCard";
import { EmptyState } from "./EmptyState";

/**
 * CSS-columns masonry of clipping cards. Drops to a single column on mobile;
 * cards fade up in a stagger on mount.
 */
export function LibraryGrid({
  items,
  empty,
}: {
  items: Item[];
  /** rendered when there are no items (defaults to the standard EmptyState) */
  empty?: React.ReactNode;
}) {
  if (items.length === 0) {
    return <>{empty ?? <EmptyState />}</>;
  }

  return (
    <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [@media(min-width:1400px)]:columns-4">
      {items.map((item, i) => (
        <ClippingCard key={item.id} item={item} index={i} />
      ))}
    </div>
  );
}
