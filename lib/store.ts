import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { CollectionId, Item } from "./types";
import { categorize } from "./categorize";
import { SEED_ITEMS } from "./seedData";
import { PENDING_EXCERPT, STORAGE_KEY } from "./constants";

interface ToastState {
  /** monotonic id so repeated toasts re-trigger the timer */
  id: number;
  message: string;
}

interface CurioState {
  items: Item[];
  /** id of the item shown in the drawer, or null */
  openItemId: string | null;
  toast: ToastState | null;
  /** true once localStorage has been read on the client */
  hasHydrated: boolean;

  /** Categorize raw input and prepend a new item. Returns the created item. */
  addItem: (rawInput: string, collectionOverride?: CollectionId) => Item;
  updateItem: (id: string, patch: Partial<Item>) => void;
  deleteItem: (id: string) => void;
  setOpenItem: (id: string | null) => void;
  showToast: (message: string) => void;
  clearToast: () => void;
  setHydrated: () => void;
}

let toastSeq = 0;

export const useCurioStore = create<CurioState>()(
  persist(
    (set, get) => ({
      items: SEED_ITEMS,
      openItemId: null,
      toast: null,
      hasHydrated: false,

      addItem: (rawInput, collectionOverride) => {
        const detection = categorize(rawInput);
        const item: Item = {
          id:
            typeof crypto !== "undefined" && "randomUUID" in crypto
              ? crypto.randomUUID()
              : `item-${Date.now()}-${toastSeq++}`,
          url: detection.url,
          kind: detection.kind,
          title: detection.suggestedTitle || "Untitled capture",
          // Never fabricate a summary in Phase 1.
          excerpt: PENDING_EXCERPT,
          keyPoints: [],
          collectionId: collectionOverride ?? detection.collectionId,
          tags: [],
          createdAt: new Date().toISOString(),
        };
        set((s) => ({ items: [item, ...s.items] }));
        return item;
      },

      updateItem: (id, patch) =>
        set((s) => ({
          items: s.items.map((it) => (it.id === id ? { ...it, ...patch } : it)),
        })),

      deleteItem: (id) =>
        set((s) => ({
          items: s.items.filter((it) => it.id !== id),
          openItemId: s.openItemId === id ? null : s.openItemId,
        })),

      setOpenItem: (id) => set({ openItemId: id }),

      showToast: (message) => set({ toast: { id: ++toastSeq, message } }),
      clearToast: () => set({ toast: null }),

      setHydrated: () => set({ hasHydrated: true }),
    }),
    {
      name: STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
      // Only persist the data, not transient UI state.
      partialize: (s) => ({ items: s.items }),
      // Rehydrate manually after mount to keep SSR markup deterministic.
      skipHydration: true,
    },
  ),
);
