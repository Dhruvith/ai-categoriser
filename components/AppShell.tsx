"use client";

import { useEffect } from "react";
import { Sidebar } from "./Sidebar";
import { ItemDrawer } from "./ItemDrawer";
import { Toast } from "./Toast";
import { useCurioStore } from "@/lib/store";

/**
 * Top-level layout: fixed sidebar (left rail on desktop, top bar on mobile),
 * a main content column, plus the global drawer and toast slots. Also reads
 * persisted state from localStorage once, after mount.
 */
export function AppShell({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Rehydrate from localStorage after mount so SSR markup stays deterministic.
    Promise.resolve(useCurioStore.persist.rehydrate()).finally(() => {
      useCurioStore.getState().setHydrated();
    });
  }, []);

  return (
    <>
      <div className="md:pl-64">
        <Sidebar />
        <main className="mx-auto w-full max-w-[1500px] px-5 py-7 md:px-10 md:py-10">
          {children}
        </main>
      </div>
      <ItemDrawer />
      <Toast />
    </>
  );
}
