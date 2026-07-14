export default function MenuTabsSkeleton() {
  return (
    <section className="sticky top-[var(--app-header-height)] z-30 -mx-4 bg-[#f6efe5] px-4 pb-4 pt-2 sm:mx-0 sm:px-0">
      <div className="flex min-w-max gap-3 pb-2">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="flex h-14 min-w-[150px] animate-pulse items-center gap-3 rounded-xl border border-gray-200 bg-white px-3"
          >
            <div className="h-10 w-10 shrink-0 rounded-lg bg-[#efe8dc]" />
            <div className="h-3 w-20 rounded bg-[#efe8dc]" />
          </div>
        ))}
      </div>
    </section>
  );
}
