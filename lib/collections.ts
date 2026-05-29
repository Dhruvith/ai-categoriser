import type { Collection, CollectionId } from "./types";

/**
 * Canonical collections. `hue` values come from designTokens.categoryHues.
 * "all" is a virtual collection (no hue of its own beyond ink).
 */
export const COLLECTIONS: Collection[] = [
  {
    id: "all",
    label: "All",
    hue: "var(--ink)",
    description: "Everything captured, newest first",
  },
  {
    id: "inbox",
    label: "Inbox",
    hue: "var(--hue-inbox)",
    description: "Unsorted captures awaiting review",
  },
  {
    id: "reading",
    label: "Reading",
    hue: "var(--hue-reading)",
    description: "Articles, threads, long-form links",
  },
  {
    id: "watch",
    label: "Watch",
    hue: "var(--hue-watch)",
    description: "Videos, reels, and TikToks to watch later",
  },
  {
    id: "inspiration",
    label: "Inspiration",
    hue: "var(--hue-inspiration)",
    description: "Visual and design references",
  },
  {
    id: "build",
    label: "Build",
    hue: "var(--hue-build)",
    description: "Repos, tools, and dev resources",
  },
  {
    id: "ideas",
    label: "Ideas",
    hue: "var(--hue-ideas)",
    description: "Quick thoughts and saved posts",
  },
];

/** Collections shown in the sidebar nav (all of them). */
export const NAV_COLLECTIONS = COLLECTIONS;

/** Collections an item can actually live in (excludes the virtual "all"). */
export const ASSIGNABLE_COLLECTIONS = COLLECTIONS.filter((c) => c.id !== "all");

const COLLECTION_MAP = new Map<CollectionId, Collection>(
  COLLECTIONS.map((c) => [c.id, c]),
);

export function getCollection(id: CollectionId): Collection {
  return COLLECTION_MAP.get(id) ?? COLLECTIONS[0];
}
