# Curio

**A cabinet of curiosities for the internet.**

Paste any link or thought and it files itself into clean collections and captures the key bits. Curio auto-detects the source (X, LinkedIn, Reels, TikTok, YouTube, GitHub, images, articles, raw text), auto-sorts it into a collection, and keeps a short capture — a save-anything inbox for curators, researchers, and builders.

> **Status: Phase 1 — UI + categorization.** The interface is complete, persistence is real (localStorage), and categorization runs on real domain matching. AI summaries are intentionally *not* wired up yet — newly saved items show a "capture pending" placeholder rather than a fabricated summary. Phase 2 adds AI via OpenRouter (see below).

## What works today

- **Paste bar with live source detection** — type or paste and the source mark + suggested collection appear instantly.
- **Domain-based auto-categorization** — pure client-side string matching, no network, no AI.
- **Masonry clipping grid** — warm editorial cards with a staggered fade-up entrance and a hover lift.
- **Collections sidebar** with live counts.
- **Item drawer** — full detail in a focus-trapped slide-in panel; deep-linkable at `/item/[id]`.
- **Filtering** by collection, tag, and live search across title / capture / tags.
- **localStorage persistence** with hand-seeded example clippings on first load.
- **Responsive** (sidebar collapses to a top bar under 768px; grid drops to one column) and **accessible** (visible focus rings, keyboard-reachable, respects `prefers-reduced-motion`).

## Design

A warm editorial reading-room — a printer's clippings table, not a SaaS dashboard. Bone-paper background with subtle grain, hairline rules instead of heavy shadows, one sharp vermilion accent.

| Role | Typeface |
|------|----------|
| Display (wordmark, titles, headers) | **Fraunces** |
| Body (UI, paragraphs, inputs) | **Hanken Grotesk** |
| Mono (labels, tags, timestamps) | **Spline Sans Mono** |

All colors are CSS variables (`app/globals.css`); components never hardcode hex.

## Stack

- **Next.js 15** (App Router, TypeScript)
- **Tailwind CSS v4** with design tokens as CSS variables
- **Zustand** (single client store, persisted to localStorage)
- **Radix UI** dialog primitive for the accessible drawer
- **lucide-react** for UI glyphs (source marks are text, not brand icons)

## Getting started

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build    # production build
```

## Categorization heuristic

On paste, the input is lowercased and matched against known domains in priority order; images match by file extension; anything unmatched falls back to a generic link; multi-word input is treated as a note. The matched source type seeds the collection, which the user can override with a chip before saving. This is entirely client-side string matching — see `lib/categorize.ts`.

| Source | Match | Files into |
|--------|-------|-----------|
| X / Post | `x.com`, `twitter.com` | Ideas |
| LinkedIn / Post | `linkedin.com` | Inbox |
| Instagram / Reel | `instagram.com` | Inspiration |
| TikTok / Video | `tiktok.com` | Watch |
| YouTube / Video | `youtube.com`, `youtu.be` | Watch |
| GitHub / Repo | `github.com` | Build |
| Image | `.jpg .png .webp .gif .avif` | Inspiration |
| Article | `substack.com`, `medium.com` | Reading |
| Link (fallback) | anything else | Inbox |

## Phase 2 (planned, not built)

AI runs through a Next.js server route — never the client.

- Fetch link metadata (title, image, site) server-side.
- Send content to **OpenRouter** and return a short excerpt + key points.
- Auto-suggest tags and refine the collection from the AI result.
- Wire the **Summarize** action (currently a disabled "coming soon" stub).

Configured via env (server-side only):

```
OPENROUTER_API_KEY=   # your OpenRouter key
OPENROUTER_MODEL=     # a free model id from openrouter.ai/models, swappable
```

---

Built with [Claude Code](https://claude.com/claude-code).
