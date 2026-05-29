"use client";

import { useEffect } from "react";
import { Check } from "lucide-react";
import { useCurioStore } from "@/lib/store";

/**
 * Transient confirmation, bottom-center, auto-dismissing. Re-keyed on the
 * toast id so repeat saves restart the animation and timer.
 */
export function Toast() {
  const toast = useCurioStore((s) => s.toast);
  const clearToast = useCurioStore((s) => s.clearToast);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(clearToast, 2600);
    return () => clearTimeout(t);
  }, [toast, clearToast]);

  return (
    <div
      aria-live="polite"
      role="status"
      className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4"
    >
      {toast && (
        <div
          key={toast.id}
          className="toast-enter pointer-events-auto flex items-center gap-2.5 rounded-full border border-hairline bg-ink px-4 py-2.5 text-surface shadow-lg"
        >
          <span className="flex size-4 items-center justify-center rounded-full bg-good">
            <Check className="size-3 text-surface" strokeWidth={3} aria-hidden />
          </span>
          <span className="text-[13px] font-medium">{toast.message}</span>
        </div>
      )}
    </div>
  );
}
