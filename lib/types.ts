/** Core domain types for Curio. */

/** A single captured clipping. */
export interface Item {
  /** uuid */
  id: string;
  /** original pasted url; null for raw text notes */
  url: string | null;
  /** one of SourceType["id"] */
  kind: SourceTypeId;
  /** og:title or first line of text; editable */
  title: string;
  /** short preview; Phase 1 = pending placeholder, Phase 2 = AI summary */
  excerpt: string;
  /** 3-5 bullets; Phase 1 = empty, Phase 2 = AI extracted */
  keyPoints: string[];
  /** fk to a Collection id */
  collectionId: CollectionId;
  /** auto-suggested plus manual */
  tags: string[];
  /** ISO timestamp */
  createdAt: string;
}

/** A collection (folder). `count` is derived at render time, never stored. */
export interface Collection {
  /** slug */
  id: CollectionId;
  /** display name */
  label: string;
  /** hue hex from categoryHues */
  hue: string;
  /** human description */
  description: string;
}

export type CollectionId =
  | "all"
  | "inbox"
  | "reading"
  | "watch"
  | "inspiration"
  | "build"
  | "ideas";

export type SourceTypeId =
  | "x"
  | "linkedin"
  | "instagram"
  | "tiktok"
  | "youtube"
  | "github"
  | "image"
  | "article"
  | "link";

/** A recognised source of content. */
export interface SourceType {
  id: SourceTypeId;
  /** display label, e.g. "Post", "Video" */
  label: string;
  /** short uppercase text mark, e.g. "X", "YT" (text, not a brand icon) */
  mark: string;
  /** collection an item of this kind seeds into */
  defaultCollection: CollectionId;
}
