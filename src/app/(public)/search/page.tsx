import { Suspense } from "react";
import ItemGridSkeleton from "@/components/common/skeletons/ItemGridSkeleton";
import SearchPageView from "./components/SearchPageView";

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <section className="bg-[#F7F2E8] min-h-screen py-8">
          <div className="mx-auto max-w-7xl px-6">
            <ItemGridSkeleton />
          </div>
        </section>
      }
    >
      <SearchPageView />
    </Suspense>
  );
}
