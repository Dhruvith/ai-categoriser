"use client";

import { Suspense, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { X } from "lucide-react";
import { SearchBar } from "@/components/SearchBar";
import { LibraryGrid } from "@/components/LibraryGrid";
import { PageHeader } from "@/components/PageHeader";
import { EmptyState } from "@/components/EmptyState";
import { useCurioStore } from "@/lib/store";
import { byNewest, filterItems } from "@/lib/selectors";

function SearchInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tag = searchParams.get("tag") ?? undefined;

  const [query, setQuery] = useState("");
  const items = useCurioStore((s) => s.items);

  const filtered = byNewest(filterItems(items, { query, tag }));
  const hasFilter = Boolean(query.trim() || tag);

  return (
    <div className="flex flex-col gap-7">
      <PageHeader
        kicker="Find"
        title="Search"
        description="Filter live across titles, captures, and tags."
      />

      <div className="flex flex-col gap-3">
        <SearchBar value={query} onChange={setQuery} autoFocus />

        {tag && (
          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] text-muted">Filtering by</span>
            <button
              type="button"
              onClick={() => router.push("/search")}
              className="inline-flex items-center gap-1.5 rounded-full border border-accent bg-accent-soft px-2.5 py-0.5 font-mono text-[12px] text-accent"
            >
              #{tag}
              <X className="size-3" strokeWidth={2.5} aria-hidden />
            </button>
          </div>
        )}
      </div>

      {hasFilter ? (
        <>
          <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
            {filtered.length} {filtered.length === 1 ? "result" : "results"}
          </p>
          <LibraryGrid
            items={filtered}
            empty={
              <EmptyState
                title="No matches."
                body="Try a different term, or clear the tag filter."
              />
            }
          />
        </>
      ) : (
        <EmptyState
          title="Search your cabinet."
          body="Start typing to filter everything you've captured — by title, by what's inside, or by tag."
        />
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={null}>
      <SearchInner />
    </Suspense>
  );
}
