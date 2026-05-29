"use client";

import { Check, Lock } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { cn } from "@/lib/utils";

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
      {children}
    </h2>
  );
}

function Phase2Badge() {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-hairline bg-bg/60 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-accent/80">
      <Lock className="size-2.5" strokeWidth={2.5} aria-hidden />
      Phase 2
    </span>
  );
}

export default function SettingsPage() {
  return (
    <div className="flex max-w-2xl flex-col gap-8">
      <PageHeader
        kicker="Preferences"
        title="Settings"
        description="Appearance now; automatic summaries and tagging arrive in Phase 2."
      />

      {/* Theme */}
      <section className="flex flex-col gap-3 rounded-xl border border-hairline bg-surface p-5">
        <SectionTitle>Theme</SectionTitle>
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center justify-between rounded-lg border border-accent bg-accent-soft/50 px-3.5 py-3">
            <span className="flex items-center gap-2.5">
              <span className="flex gap-1" aria-hidden>
                <span className="size-3.5 rounded-full bg-bg ring-1 ring-black/5" />
                <span className="size-3.5 rounded-full bg-accent ring-1 ring-black/5" />
              </span>
              <span className="text-sm font-medium text-ink">Warm paper</span>
            </span>
            <Check className="size-4 text-accent" strokeWidth={2.5} aria-hidden />
          </div>
          <div
            aria-disabled
            className="flex cursor-not-allowed items-center justify-between rounded-lg border border-hairline bg-bg/40 px-3.5 py-3 opacity-70"
          >
            <span className="flex items-center gap-2.5">
              <span className="flex gap-1" aria-hidden>
                <span className="size-3.5 rounded-full bg-ink ring-1 ring-black/5" />
                <span className="size-3.5 rounded-full bg-muted ring-1 ring-black/5" />
              </span>
              <span className="text-sm font-medium text-muted">Dark</span>
            </span>
            <span className="font-mono text-[9px] uppercase tracking-wider text-muted/70">
              Soon
            </span>
          </div>
        </div>
      </section>

      {/* AI model — disabled in Phase 1 */}
      <section
        aria-label="AI model configuration"
        className="flex flex-col gap-4 rounded-xl border border-hairline bg-surface p-5"
      >
        <div className="flex items-center justify-between">
          <SectionTitle>AI summaries</SectionTitle>
          <Phase2Badge />
        </div>
        <p className="text-sm leading-relaxed text-muted">
          Curio will send captured content to OpenRouter to generate a short
          excerpt and key points. Calls run server-side; your key never touches
          the browser. These controls activate in Phase 2.
        </p>

        <fieldset disabled className="flex flex-col gap-4 opacity-60">
          <label className="flex flex-col gap-1.5">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              OpenRouter API key
            </span>
            <input
              type="password"
              placeholder="sk-or-•••••••••••••••••"
              className="cursor-not-allowed rounded-lg border border-hairline bg-bg/50 px-3.5 py-2.5 font-mono text-sm text-ink placeholder:text-muted/60"
            />
            <span className="text-[11px] text-muted/70">
              Stored server-side as OPENROUTER_API_KEY.
            </span>
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              Model
            </span>
            <input
              type="text"
              placeholder="a free model id from openrouter.ai/models"
              className="cursor-not-allowed rounded-lg border border-hairline bg-bg/50 px-3.5 py-2.5 font-mono text-sm text-ink placeholder:text-muted/60"
            />
            <span className="text-[11px] text-muted/70">
              Swappable via OPENROUTER_MODEL.
            </span>
          </label>

          <label className="flex items-center gap-2.5">
            <span className="grid size-4 place-items-center rounded border border-hairline bg-bg" />
            <span className="text-sm text-muted">
              Auto-summarize captures on save
            </span>
          </label>
        </fieldset>
      </section>

      <p className="font-mono text-[11px] text-muted/70">
        Curio · Phase 1 — UI &amp; categorization. No AI calls are made.
      </p>
    </div>
  );
}
