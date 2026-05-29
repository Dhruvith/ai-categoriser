"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { useRouter } from "next/navigation";
import { ExternalLink, Sparkles, Trash2, X } from "lucide-react";
import { useCurioStore } from "@/lib/store";
import { getCollection } from "@/lib/collections";
import { formatDate, hostLabel } from "@/lib/format";
import { PENDING_EXCERPT } from "@/lib/constants";
import { SourceChip } from "./SourceChip";
import { TagPill } from "./TagPill";

/**
 * Right slide-in detail panel. Globally mounted; opens whenever the store has
 * an `openItemId`. Radix handles focus trap, Esc, and scroll lock.
 */
export function ItemDrawer() {
  const router = useRouter();
  const openItemId = useCurioStore((s) => s.openItemId);
  const items = useCurioStore((s) => s.items);
  const setOpenItem = useCurioStore((s) => s.setOpenItem);
  const updateItem = useCurioStore((s) => s.updateItem);
  const deleteItem = useCurioStore((s) => s.deleteItem);

  const item = items.find((i) => i.id === openItemId) ?? null;
  const open = !!item;

  const collection = item ? getCollection(item.collectionId) : null;
  const host = hostLabel(item?.url ?? null);
  const isNote = item ? item.url === null : false;
  const isPending = item ? item.excerpt === PENDING_EXCERPT : false;

  return (
    <Dialog.Root open={open} onOpenChange={(o) => !o && setOpenItem(null)}>
      <Dialog.Portal>
        <Dialog.Overlay className="overlay-enter fixed inset-0 z-50 bg-ink/30 backdrop-blur-[1px]" />
        <Dialog.Content className="drawer-enter fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-hairline bg-surface shadow-2xl focus:outline-none">
          {item && collection && (
            <>
              <div className="flex items-center justify-between border-b border-hairline px-5 py-4">
                <SourceChip kind={item.kind} isNote={isNote} />
                <Dialog.Close
                  aria-label="Close"
                  className="inline-flex size-8 items-center justify-center rounded-md text-muted transition-colors hover:bg-ink/[0.05] hover:text-ink"
                >
                  <X className="size-[18px]" strokeWidth={1.75} />
                </Dialog.Close>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-5">
                <Dialog.Title asChild>
                  <textarea
                    value={item.title}
                    onChange={(e) =>
                      updateItem(item.id, { title: e.target.value })
                    }
                    rows={2}
                    aria-label="Title"
                    className="w-full resize-none bg-transparent font-display text-2xl font-medium leading-tight text-ink focus:outline-none focus-visible:rounded-md"
                  />
                </Dialog.Title>

                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-muted">
                  <span
                    className="inline-flex items-center gap-1.5"
                    style={{ color: collection.hue }}
                  >
                    <span
                      aria-hidden
                      className="size-1.5 rounded-full"
                      style={{ backgroundColor: collection.hue }}
                    />
                    {collection.label}
                  </span>
                  <span aria-hidden>·</span>
                  <span>{formatDate(item.createdAt)}</span>
                  {host && (
                    <>
                      <span aria-hidden>·</span>
                      <span className="truncate">{host}</span>
                    </>
                  )}
                </div>

                {item.url && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 rounded-lg border border-hairline bg-bg/50 px-3.5 py-2 text-sm font-medium text-ink transition-colors hover:border-accent/40 hover:text-accent"
                  >
                    <ExternalLink className="size-4" strokeWidth={1.75} />
                    Open original
                  </a>
                )}

                {/* Excerpt */}
                <section className="mt-6">
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                    Capture
                  </h3>
                  <p
                    className={`mt-2 text-[14px] leading-relaxed ${
                      isPending ? "italic text-muted/70" : "text-ink/90"
                    }`}
                  >
                    {item.excerpt}
                  </p>
                </section>

                {/* Key points — extracted in Phase 2 */}
                <section className="mt-6">
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                    Key points
                  </h3>
                  {item.keyPoints.length > 0 ? (
                    <ul className="mt-2 space-y-1.5">
                      {item.keyPoints.map((p, i) => (
                        <li
                          key={i}
                          className="flex gap-2 text-[14px] leading-relaxed text-ink/90"
                        >
                          <span className="mt-2 size-1 shrink-0 rounded-full bg-accent" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-2 text-[13px] italic leading-relaxed text-muted/70">
                      Extracted automatically in Phase 2.
                    </p>
                  )}
                </section>

                {/* Tags */}
                {item.tags.length > 0 && (
                  <section className="mt-6">
                    <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                      Tags
                    </h3>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {item.tags.map((t) => (
                        <TagPill
                          key={t}
                          tag={t}
                          onClick={(tag) => {
                            setOpenItem(null);
                            router.push(`/search?tag=${encodeURIComponent(tag)}`);
                          }}
                        />
                      ))}
                    </div>
                  </section>
                )}
              </div>

              {/* Footer actions */}
              <div className="flex items-center justify-between gap-3 border-t border-hairline px-5 py-3.5">
                <button
                  type="button"
                  disabled
                  title="Coming soon — Phase 2"
                  aria-disabled
                  className="inline-flex cursor-not-allowed items-center gap-2 rounded-lg border border-hairline bg-bg/40 px-3.5 py-2 text-sm font-medium text-muted/70"
                >
                  <Sparkles className="size-4" strokeWidth={1.75} aria-hidden />
                  Summarize
                  <span className="font-mono text-[9px] uppercase tracking-wider text-accent/70">
                    Soon
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => deleteItem(item.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-sm text-muted transition-colors hover:bg-accent-soft/40 hover:text-accent"
                >
                  <Trash2 className="size-4" strokeWidth={1.75} aria-hidden />
                  Remove
                </button>
              </div>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
