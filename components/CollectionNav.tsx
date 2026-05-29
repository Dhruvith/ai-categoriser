"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_COLLECTIONS } from "@/lib/collections";
import { useCurioStore } from "@/lib/store";
import { collectionCounts } from "@/lib/selectors";
import { cn } from "@/lib/utils";

function hrefFor(id: string) {
  return id === "all" ? "/" : `/c/${id}`;
}

export function CollectionNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const items = useCurioStore((s) => s.items);
  const hasHydrated = useCurioStore((s) => s.hasHydrated);
  const counts = collectionCounts(items);

  return (
    <nav aria-label="Collections">
      <p className="px-3 pb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
        Collections
      </p>
      <ul className="flex flex-col gap-0.5">
        {NAV_COLLECTIONS.map((c) => {
          const href = hrefFor(c.id);
          const active =
            href === "/" ? pathname === "/" : pathname === href;
          const count = counts[c.id] ?? 0;
          return (
            <li key={c.id}>
              <Link
                href={href}
                onClick={onNavigate}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "group flex items-center gap-2.5 rounded-md px-3 py-1.5 text-sm transition-colors",
                  active
                    ? "bg-accent-soft/60 text-accent"
                    : "text-ink/80 hover:bg-ink/[0.04] hover:text-ink",
                )}
              >
                <span
                  aria-hidden
                  className="size-2 shrink-0 rounded-full ring-1 ring-black/5"
                  style={{ backgroundColor: c.hue }}
                />
                <span className="flex-1 truncate">{c.label}</span>
                <span
                  className={cn(
                    "font-mono text-[11px] tabular-nums transition-opacity",
                    active ? "text-accent" : "text-muted",
                    hasHydrated ? "opacity-100" : "opacity-0",
                  )}
                >
                  {count}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
