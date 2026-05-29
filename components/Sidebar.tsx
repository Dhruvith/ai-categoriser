"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, Settings, X } from "lucide-react";
import { Wordmark } from "./Wordmark";
import { CollectionNav } from "./CollectionNav";
import { cn } from "@/lib/utils";

function UtilityLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const links = [
    { href: "/search", label: "Search", icon: Search },
    { href: "/settings", label: "Settings", icon: Settings },
  ];
  return (
    <ul className="flex flex-col gap-0.5">
      {links.map(({ href, label, icon: Icon }) => {
        const active = pathname === href;
        return (
          <li key={href}>
            <Link
              href={href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex items-center gap-2.5 rounded-md px-3 py-1.5 text-sm transition-colors",
                active
                  ? "bg-accent-soft/60 text-accent"
                  : "text-ink/80 hover:bg-ink/[0.04] hover:text-ink",
              )}
            >
              <Icon className="size-4 shrink-0" strokeWidth={1.75} aria-hidden />
              <span>{label}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function RailContents({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="flex h-full flex-col">
      <div className="px-5 pt-6 pb-5">
        <Wordmark />
        <p className="mt-1.5 font-mono text-[10px] leading-relaxed tracking-wide text-muted">
          A cabinet of curiosities
          <br />
          for the internet.
        </p>
      </div>
      <div className="mx-3 border-t border-hairline" />
      <div className="flex-1 overflow-y-auto px-2 py-4">
        <CollectionNav onNavigate={onNavigate} />
      </div>
      <div className="mx-3 border-t border-hairline" />
      <div className="px-2 py-4">
        <UtilityLinks onNavigate={onNavigate} />
      </div>
    </div>
  );
}

export function Sidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Desktop: fixed left rail */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-hairline bg-surface/70 backdrop-blur-[1px] md:flex">
        <RailContents />
      </aside>

      {/* Mobile: top bar that expands into the nav */}
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-hairline bg-surface/90 px-4 py-3 backdrop-blur md:hidden">
        <Wordmark className="text-[20px]" />
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close navigation" : "Open navigation"}
          className="inline-flex size-9 items-center justify-center rounded-md border border-hairline bg-surface text-ink transition-colors hover:bg-ink/[0.04]"
        >
          {open ? (
            <X className="size-5" strokeWidth={1.75} />
          ) : (
            <Menu className="size-5" strokeWidth={1.75} />
          )}
        </button>
      </header>

      {open && (
        <div
          id="mobile-nav"
          className="sticky top-[57px] z-30 border-b border-hairline bg-surface px-2 py-4 md:hidden"
        >
          <div className="px-2">
            <CollectionNav onNavigate={() => setOpen(false)} />
          </div>
          <div className="mx-2 my-3 border-t border-hairline" />
          <div className="px-2">
            <UtilityLinks onNavigate={() => setOpen(false)} />
          </div>
        </div>
      )}
    </>
  );
}
