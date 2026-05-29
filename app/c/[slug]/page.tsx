"use client";

import { useParams } from "next/navigation";
import { LibraryGrid } from "@/components/LibraryGrid";
import { PageHeader } from "@/components/PageHeader";
import { EmptyState } from "@/components/EmptyState";
import { useCurioStore } from "@/lib/store";
import { byNewest, filterItems } from "@/lib/selectors";
import { COLLECTIONS, getCollection } from "@/lib/collections";
import type { CollectionId } from "@/lib/types";

export default function CollectionPage() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug as CollectionId;
  const known = COLLECTIONS.some((c) => c.id === slug);
  const collection = getCollection(slug);

  const items = useCurioStore((s) => s.items);
  const filtered = byNewest(filterItems(items, { collectionId: slug }));

  if (!known) {
    return (
      <PageHeader
        kicker="Not found"
        title="Unknown collection"
        description="That collection doesn't exist. Pick one from the sidebar."
      />
    );
  }

  return (
    <div className="flex flex-col gap-7">
      <PageHeader
        kicker="Collection"
        title={collection.label}
        description={collection.description}
        hue={collection.hue}
      />
      <LibraryGrid
        items={filtered}
        empty={
          <EmptyState
            title={`Nothing in ${collection.label} yet.`}
            body="Captures filed here will show up automatically. Paste a link from the Library to get started."
          />
        }
      />
    </div>
  );
}
