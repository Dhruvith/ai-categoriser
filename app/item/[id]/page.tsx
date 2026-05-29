"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import { LibraryGrid } from "@/components/LibraryGrid";
import { PageHeader } from "@/components/PageHeader";
import { useCurioStore } from "@/lib/store";
import { byNewest } from "@/lib/selectors";

/**
 * Deep-linkable item view. The detail itself renders in the global ItemDrawer;
 * this route just opens that drawer for the given id and shows the library
 * behind it so closing lands somewhere sensible.
 */
export default function ItemPage() {
  const params = useParams<{ id: string }>();
  const setOpenItem = useCurioStore((s) => s.setOpenItem);
  const items = useCurioStore((s) => s.items);
  const sorted = byNewest(items);

  useEffect(() => {
    setOpenItem(params.id);
  }, [params.id, setOpenItem]);

  return (
    <div className="flex flex-col gap-7">
      <PageHeader
        kicker="The shelf"
        title="Library"
        description="Everything you've captured, newest first."
      />
      <LibraryGrid items={sorted} />
    </div>
  );
}
