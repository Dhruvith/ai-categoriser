"use client";

import { CaptureBar } from "@/components/CaptureBar";
import { LibraryGrid } from "@/components/LibraryGrid";
import { PageHeader } from "@/components/PageHeader";
import { useCurioStore } from "@/lib/store";
import { byNewest } from "@/lib/selectors";

export default function LibraryPage() {
  const items = useCurioStore((s) => s.items);
  const sorted = byNewest(items);

  return (
    <div className="flex flex-col gap-7">
      <PageHeader
        kicker="The shelf"
        title="Library"
        description="Everything you've captured, newest first. Paste anything below — Curio detects the source and files it away."
      />
      <CaptureBar />
      <LibraryGrid items={sorted} />
    </div>
  );
}
