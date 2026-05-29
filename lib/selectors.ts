import type { CollectionId, Item } from "./types";

/** Newest first. */
export function byNewest(items: Item[]): Item[] {
  return [...items].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

/** Live counts per collection. "all" is the total. */
export function collectionCounts(items: Item[]): Record<string, number> {
  const counts: Record<string, number> = { all: items.length };
  for (const it of items) {
    counts[it.collectionId] = (counts[it.collectionId] ?? 0) + 1;
  }
  return counts;
}

export interface Filters {
  collectionId?: CollectionId;
  tag?: string;
  query?: string;
}

/** Filter by collection, tag, and free-text query (title + excerpt + tags). */
export function filterItems(items: Item[], filters: Filters): Item[] {
  const { collectionId, tag, query } = filters;
  const q = query?.trim().toLowerCase();

  return items.filter((it) => {
    if (collectionId && collectionId !== "all" && it.collectionId !== collectionId) {
      return false;
    }
    if (tag && !it.tags.includes(tag)) {
      return false;
    }
    if (q) {
      const haystack = [
        it.title,
        it.excerpt,
        ...it.tags,
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}

/** Distinct tags across items, sorted by frequency then alphabetically. */
export function allTags(items: Item[]): string[] {
  const freq = new Map<string, number>();
  for (const it of items) {
    for (const t of it.tags) freq.set(t, (freq.get(t) ?? 0) + 1);
  }
  return [...freq.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([t]) => t);
}
