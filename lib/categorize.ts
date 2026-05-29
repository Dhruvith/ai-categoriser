import type { CollectionId, SourceTypeId } from "./types";
import { SOURCE_TYPES } from "./sourceTypes";

/**
 * Result of inspecting a raw capture input.
 * This is PURE client-side string matching — no network, no AI (Phase 1).
 */
export interface Detection {
  /** detected source kind */
  kind: SourceTypeId;
  /** seeded collection (from the source type's defaultCollection) */
  collectionId: CollectionId;
  /** true when the input parsed as a URL */
  isUrl: boolean;
  /** normalised url (or null for raw-text notes) */
  url: string | null;
  /** a readable title derived from the slug or first line of text */
  suggestedTitle: string;
}

/** Domain match rules, evaluated in this order (image is handled by extension). */
const DOMAIN_RULES: { id: SourceTypeId; domains: string[] }[] = [
  { id: "x", domains: ["x.com", "twitter.com"] },
  { id: "linkedin", domains: ["linkedin.com"] },
  { id: "instagram", domains: ["instagram.com"] },
  { id: "tiktok", domains: ["tiktok.com"] },
  { id: "youtube", domains: ["youtube.com", "youtu.be"] },
  { id: "github", domains: ["github.com"] },
  { id: "article", domains: ["substack.com", "medium.com"] },
];

const IMAGE_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif"];

/** Heuristic URL test — does the trimmed input look like a link? */
function looksLikeUrl(input: string): boolean {
  const t = input.trim();
  if (/\s/.test(t)) return false; // multi-word → treat as a note
  if (/^https?:\/\//i.test(t)) return true;
  // bare domain like "x.com/foo" or "youtu.be/abc"
  return /^[a-z0-9.-]+\.[a-z]{2,}(\/|$)/i.test(t);
}

function normaliseUrl(input: string): string {
  const t = input.trim();
  return /^https?:\/\//i.test(t) ? t : `https://${t}`;
}

/** Build a readable title from a URL's path slug, falling back to the host. */
function titleFromUrl(url: string): string {
  try {
    const u = new URL(url);
    const segments = u.pathname.split("/").filter(Boolean);
    const last = segments[segments.length - 1] ?? "";
    const slug = last
      .replace(/\.[a-z0-9]+$/i, "") // drop file extension
      .replace(/[-_]+/g, " ")
      .replace(/\b\d{6,}\b/g, "") // drop long numeric ids
      .trim();
    const host = u.hostname.replace(/^www\./, "");
    if (slug.length >= 3) {
      return slug.replace(/\b\w/g, (c) => c.toUpperCase());
    }
    return host;
  } catch {
    return url;
  }
}

/** First non-empty line of free text, capped to a sensible length. */
function titleFromText(text: string): string {
  const firstLine = text.trim().split(/\r?\n/)[0]?.trim() ?? "";
  return firstLine.length > 90 ? `${firstLine.slice(0, 87)}…` : firstLine;
}

/**
 * Inspect a raw capture (URL or free text) and return the detected source
 * kind, the seeded collection, and a suggested title. Domain matching runs in
 * priority order; the image rule keys off the file extension; anything
 * unmatched falls back to the generic "link" type.
 */
export function categorize(rawInput: string): Detection {
  const input = rawInput.trim();

  // Raw text / a thought → a note. No source type matches; file under Ideas.
  if (!looksLikeUrl(input)) {
    return {
      kind: "link",
      collectionId: "ideas",
      isUrl: false,
      url: null,
      suggestedTitle: titleFromText(input) || "Untitled note",
    };
  }

  const url = normaliseUrl(input);
  const lower = url.toLowerCase();

  // Image by extension (checked against the path, ignoring query strings).
  const path = lower.split("?")[0].split("#")[0];
  if (IMAGE_EXTENSIONS.some((ext) => path.endsWith(ext))) {
    return finalize("image", url);
  }

  // Domain rules, in order.
  for (const rule of DOMAIN_RULES) {
    if (rule.domains.some((d) => lower.includes(d))) {
      return finalize(rule.id, url);
    }
  }

  // Fallback.
  return finalize("link", url);
}

function finalize(kind: SourceTypeId, url: string): Detection {
  return {
    kind,
    collectionId: SOURCE_TYPES[kind].defaultCollection,
    isUrl: true,
    url,
    suggestedTitle: titleFromUrl(url),
  };
}
