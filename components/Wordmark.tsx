import Link from "next/link";
import { cn } from "@/lib/utils";

/** The Curio wordmark — Fraunces, with a vermilion terminal dot. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-baseline font-display text-[22px] font-semibold tracking-tight text-ink",
        className,
      )}
    >
      Curio
      <span className="text-accent">.</span>
    </Link>
  );
}
