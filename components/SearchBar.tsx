"use client";

import { Search, X } from "lucide-react";

/** Real-time filter input over title, excerpt, and tags. */
export function SearchBar({
  value,
  onChange,
  autoFocus,
}: {
  value: string;
  onChange: (v: string) => void;
  autoFocus?: boolean;
}) {
  return (
    <div className="flex items-center gap-2.5 rounded-xl border border-hairline bg-surface px-3.5 py-2.5">
      <Search className="size-[18px] shrink-0 text-muted" strokeWidth={1.75} aria-hidden />
      <input
        type="search"
        value={value}
        // eslint-disable-next-line jsx-a11y/no-autofocus
        autoFocus={autoFocus}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Search captures"
        placeholder="Search titles, captures, and tags…"
        className="min-w-0 flex-1 bg-transparent text-[15px] text-ink placeholder:text-muted/70 focus:outline-none [&::-webkit-search-cancel-button]:hidden"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="inline-flex size-7 items-center justify-center rounded-md text-muted transition-colors hover:bg-ink/[0.05] hover:text-ink"
        >
          <X className="size-4" strokeWidth={1.75} />
        </button>
      )}
    </div>
  );
}
