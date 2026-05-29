import type { SourceType, SourceTypeId } from "./types";

/**
 * Recognised source types, in match priority order.
 * `mark` is plain uppercase text (never a brand icon — see designDirection).
 */
export const SOURCE_TYPES: Record<SourceTypeId, SourceType> = {
  x: { id: "x", label: "Post", mark: "X", defaultCollection: "ideas" },
  linkedin: { id: "linkedin", label: "Post", mark: "IN", defaultCollection: "inbox" },
  instagram: { id: "instagram", label: "Reel", mark: "IG", defaultCollection: "inspiration" },
  tiktok: { id: "tiktok", label: "Video", mark: "TT", defaultCollection: "watch" },
  youtube: { id: "youtube", label: "Video", mark: "YT", defaultCollection: "watch" },
  github: { id: "github", label: "Repo", mark: "GH", defaultCollection: "build" },
  image: { id: "image", label: "Image", mark: "IMG", defaultCollection: "inspiration" },
  article: { id: "article", label: "Article", mark: "ART", defaultCollection: "reading" },
  link: { id: "link", label: "Link", mark: "LNK", defaultCollection: "inbox" },
};

export function getSourceType(id: SourceTypeId): SourceType {
  return SOURCE_TYPES[id] ?? SOURCE_TYPES.link;
}
