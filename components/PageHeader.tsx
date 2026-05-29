export function PageHeader({
  kicker,
  title,
  description,
  hue,
}: {
  kicker?: string;
  title: string;
  description?: string;
  /** optional accent dot color (e.g. a collection hue) */
  hue?: string;
}) {
  return (
    <header className="flex flex-col gap-1.5">
      {kicker && (
        <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
          {hue && (
            <span
              aria-hidden
              className="size-2 rounded-full ring-1 ring-black/5"
              style={{ backgroundColor: hue }}
            />
          )}
          {kicker}
        </span>
      )}
      <h1 className="font-display text-[28px] font-medium leading-tight text-ink md:text-[32px]">
        {title}
      </h1>
      {description && (
        <p className="max-w-prose text-sm leading-relaxed text-muted">
          {description}
        </p>
      )}
    </header>
  );
}
