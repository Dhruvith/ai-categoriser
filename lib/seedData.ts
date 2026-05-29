import type { Item } from "./types";

/**
 * Hand-written example items so the grid looks alive on first load.
 * Timestamps and ids are fixed for deterministic, stable seeding.
 * (Seed excerpts are illustrative copy — distinct from the Phase 1 capture
 * placeholder used for newly saved items.)
 */
export const SEED_ITEMS: Item[] = [
  {
    id: "seed-01",
    url: "https://github.com/pmndrs/zustand",
    kind: "github",
    title: "Zustand — a small, fast state manager",
    excerpt:
      "Bear-bones state management with a comfy hooks API. No boilerplate, no context providers, works outside React too.",
    keyPoints: [],
    collectionId: "build",
    tags: ["state", "react", "open-source"],
    createdAt: "2026-05-28T09:14:00.000Z",
  },
  {
    id: "seed-02",
    url: "https://www.youtube.com/watch?v=8aGhZQkoFbQ",
    kind: "youtube",
    title: "What the heck is the event loop anyway?",
    excerpt:
      "Philip Roberts' classic JSConf talk that finally makes the call stack, the queue, and async timing click.",
    keyPoints: [],
    collectionId: "watch",
    tags: ["javascript", "talk"],
    createdAt: "2026-05-27T18:40:00.000Z",
  },
  {
    id: "seed-03",
    url: "https://stratechery.substack.com/p/the-bill-gates-line",
    kind: "article",
    title: "The Bill Gates Line",
    excerpt:
      "Where aggregators end and platforms begin — a sharp framing of who actually captures value in a network.",
    keyPoints: [],
    collectionId: "reading",
    tags: ["strategy", "essay", "platforms"],
    createdAt: "2026-05-27T08:05:00.000Z",
  },
  {
    id: "seed-04",
    url: "https://x.com/naval/status/1002103360646823936",
    kind: "x",
    title: "How to get rich (without getting lucky)",
    excerpt:
      "The thread that became a book. Seek wealth, not money or status; pick a business model with leverage.",
    keyPoints: [],
    collectionId: "ideas",
    tags: ["wealth", "leverage", "thread"],
    createdAt: "2026-05-26T21:30:00.000Z",
  },
  {
    id: "seed-05",
    url: "https://www.instagram.com/reel/C5x9k2pLqRt",
    kind: "instagram",
    title: "Risograph print process, start to finish",
    excerpt:
      "Two-colour riso layering on warm stock — the registration shift is the whole charm.",
    keyPoints: [],
    collectionId: "inspiration",
    tags: ["print", "riso", "texture"],
    createdAt: "2026-05-26T15:12:00.000Z",
  },
  {
    id: "seed-06",
    url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e.jpg",
    kind: "image",
    title: "Studio still life, warm window light",
    excerpt:
      "Reference shot — the falloff and the bone-coloured backdrop are exactly the palette I keep reaching for.",
    keyPoints: [],
    collectionId: "inspiration",
    tags: ["palette", "light", "reference"],
    createdAt: "2026-05-25T11:48:00.000Z",
  },
  {
    id: "seed-07",
    url: "https://medium.com/@addyosmani/the-cost-of-javascript-2018-7d8950fbb5d4",
    kind: "article",
    title: "The cost of JavaScript",
    excerpt:
      "Bytes are not bytes — parse and execution time dominate on mid-tier phones. Ship less, defer the rest.",
    keyPoints: [],
    collectionId: "reading",
    tags: ["performance", "web"],
    createdAt: "2026-05-24T19:22:00.000Z",
  },
  {
    id: "seed-08",
    url: "https://www.tiktok.com/@craigsdrums/video/7244889911223",
    kind: "tiktok",
    title: "One groove, four feels",
    excerpt:
      "Same tempo, four pocket variations — a tidy little lesson in how much ghost notes carry.",
    keyPoints: [],
    collectionId: "watch",
    tags: ["music", "drums"],
    createdAt: "2026-05-24T07:10:00.000Z",
  },
  {
    id: "seed-09",
    url: null,
    kind: "link",
    title: "What if collections had a 'mood' axis, not just a topic?",
    excerpt:
      "Sort by how something feels to revisit — sharp, cosy, urgent — alongside what it's about. Worth a sketch.",
    keyPoints: [],
    collectionId: "ideas",
    tags: ["product", "note"],
    createdAt: "2026-05-23T22:55:00.000Z",
  },
  {
    id: "seed-10",
    url: "https://www.linkedin.com/posts/sample-hiring-post",
    kind: "linkedin",
    title: "We're hiring a design engineer",
    excerpt:
      "Small team, real ownership, taste-driven product work. Flagged to read properly and decide if it's worth a reply.",
    keyPoints: [],
    collectionId: "inbox",
    tags: ["hiring", "follow-up"],
    createdAt: "2026-05-23T13:18:00.000Z",
  },
];
