"use client";

import { useEffect, useMemo, useState } from "react";
import { Link2, CornerDownLeft } from "lucide-react";
import { categorize } from "@/lib/categorize";
import { ASSIGNABLE_COLLECTIONS, getCollection } from "@/lib/collections";
import { getSourceType } from "@/lib/sourceTypes";
import { useCurioStore } from "@/lib/store";
import type { CollectionId } from "@/lib/types";
import { cn } from "@/lib/utils";

export function CaptureBar() {
  const addItem = useCurioStore((s) => s.addItem);
  const showToast = useCurioStore((s) => s.showToast);

  const [value, setValue] = useState("");
  const [chosen, setChosen] = useState<CollectionId | null>(null);

  const trimmed = value.trim();
  const detection = useMemo(
    () => (trimmed ? categorize(value) : null),
    [value, trimmed],
  );

  // Follow the suggestion whenever detection's default collection changes,
  // unless the user has manually overridden it for the current input.
  useEffect(() => {
    setChosen(detection ? detection.collectionId : null);
  }, [detection?.collectionId]); // eslint-disable-line react-hooks/exhaustive-deps

  const activeCollection = chosen ?? detection?.collectionId ?? "inbox";

  function save() {
    if (!trimmed) return;
    addItem(value, activeCollection);
    showToast(`Saved to ${getCollection(activeCollection).label}`);
    setValue("");
    setChosen(null);
  }

  const source = detection ? getSourceType(detection.kind) : null;
  const isNote = detection ? !detection.isUrl : false;

  return (
    <section
      aria-label="Capture"
      className="rounded-xl border border-hairline bg-surface p-2.5 shadow-[0_1px_0_rgba(27,24,19,0.03)]"
    >
      <div className="flex items-center gap-2">
        <Link2
          className="ml-2 size-[18px] shrink-0 text-muted"
          strokeWidth={1.75}
          aria-hidden
        />
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              save();
            }
          }}
          aria-label="Paste a link or type a thought"
          placeholder="Paste a link, or type a thought…"
          className="min-w-0 flex-1 bg-transparent py-2 text-[15px] text-ink placeholder:text-muted/70 focus:outline-none"
        />
        <button
          type="button"
          onClick={save}
          disabled={!trimmed}
          className={cn(
            "inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
            trimmed
              ? "bg-accent text-surface hover:bg-accent/90"
              : "cursor-not-allowed bg-ink/[0.06] text-muted",
          )}
        >
          Save
          <CornerDownLeft className="size-3.5" strokeWidth={2} aria-hidden />
        </button>
      </div>

      {/* Live detection + collection override */}
      {detection && source && (
        <div className="clip-enter mt-2 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-hairline px-2 pt-2.5">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            <span
              aria-hidden
              className="size-1.5 rounded-full ring-1 ring-black/5"
              style={{
                backgroundColor: getCollection(
                  getSourceType(detection.kind).defaultCollection,
                ).hue,
              }}
            />
            Detected
            <span className="font-semibold text-ink/80">
              {isNote ? "NOTE" : source.mark} · {isNote ? "Note" : source.label}
            </span>
          </span>

          <span aria-hidden className="text-muted/50">
            →
          </span>

          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            File into
          </span>

          <div className="flex flex-wrap gap-1.5">
            {ASSIGNABLE_COLLECTIONS.map((c) => {
              const selected = activeCollection === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setChosen(c.id)}
                  aria-pressed={selected}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[12px] transition-colors",
                    selected
                      ? "border-accent bg-accent-soft text-accent"
                      : "border-hairline bg-bg/50 text-muted hover:border-ink/20 hover:text-ink",
                  )}
                >
                  <span
                    aria-hidden
                    className="size-1.5 rounded-full ring-1 ring-black/5"
                    style={{ backgroundColor: c.hue }}
                  />
                  {c.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
