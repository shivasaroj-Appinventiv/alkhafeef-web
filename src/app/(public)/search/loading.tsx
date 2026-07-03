import ItemGridSkeleton from "@/components/common/skeletons/ItemGridSkeleton";

export default function SearchLoading() {
  return (
    <section className="bg-[#F7F2E8] min-h-screen py-8">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-8 h-14 animate-pulse rounded-xl bg-white" />
        <ItemGridSkeleton />
      </div>
    </section>
  );
}
