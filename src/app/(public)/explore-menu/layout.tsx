import { Suspense } from "react";
import { fetchMenList } from "@/lib/menuListFetcher";
import ExploreMenuHeader from "./components/ExploreMenuHeader";
import ItemGridSkeleton from "@/components/common/skeletons/ItemGridSkeleton";
import MenuTabsSkeleton from "@/components/common/skeletons/MenuTabsSkeleton";

async function ExploreMenuHeaderSection() {
  const menus = await fetchMenList();
  return <ExploreMenuHeader menus={menus} />;
}

export default function ExploreMenuLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 sm:py-6">
      <div className="flex flex-col gap-6 sm:gap-8">
        <Suspense fallback={<MenuTabsSkeleton />}>
          <ExploreMenuHeaderSection />
        </Suspense>

        <div className="relative z-0">
          <Suspense fallback={<ItemGridSkeleton />}>{children}</Suspense>
        </div>
      </div>
    </div>
  );
}
