import Link from "next/link";

interface Props {
  categoryId: string;
  pageNo: number;
  limit: number;
  totalCount: number;
}

export default function CategoryPagination({
  categoryId,
  pageNo,
  limit,
  totalCount,
}: Props) {
  const totalPages = Math.max(1, Math.ceil(totalCount / limit));

  if (totalPages <= 1) {
    return null;
  }

  const buildHref = (page: number) => {
    const params = new URLSearchParams();
    if (page > 1) {
      params.set("page", String(page));
    }
    if (limit !== 12) {
      params.set("limit", String(limit));
    }
    const query = params.toString();
    return `/explore-menu/${categoryId}${query ? `?${query}` : ""}`;
  };

  return (
    <nav
      className="mt-8 flex items-center justify-center gap-3"
      aria-label="Category pagination"
    >
      <Link
        href={buildHref(pageNo - 1)}
        aria-disabled={pageNo <= 1}
        className={`rounded-full border border-[#efe8dc] px-4 py-2 text-sm font-semibold ${
          pageNo <= 1
            ? "pointer-events-none text-gray-400"
            : "text-[#42695a] hover:border-[#F26A21] hover:text-[#F26A21]"
        }`}
      >
        Previous
      </Link>

      <span className="text-sm font-medium text-[#42695a]">
        Page {pageNo} of {totalPages}
      </span>

      <Link
        href={buildHref(pageNo + 1)}
        aria-disabled={pageNo >= totalPages}
        className={`rounded-full border border-[#efe8dc] px-4 py-2 text-sm font-semibold ${
          pageNo >= totalPages
            ? "pointer-events-none text-gray-400"
            : "text-[#42695a] hover:border-[#F26A21] hover:text-[#F26A21]"
        }`}
      >
        Next
      </Link>
    </nav>
  );
}
