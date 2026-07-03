import { auth } from "@/auth";
import ItemCard from "@/components/common/ItemCard";
import { getFavoriteItemsList, getMenuItemList } from "@/lib/menuListFetcher";
import { MenuItem } from "@/types/menu";
import CategoryPagination from "./CategoryPagination";

interface Props {
  categoryId: string;
  pageNo?: number;
  limit?: number;
}

function paginateItems(items: MenuItem[], pageNo: number, limit: number) {
  const totalCount = items.length;
  const start = (pageNo - 1) * limit;
  const paginatedItems = items.slice(start, start + limit);

  return { paginatedItems, totalCount };
}

export default async function CategoryItems({
  categoryId,
  pageNo = 1,
  limit = 12,
}: Props) {
  let items: MenuItem[] = [];
  let totalCount = 0;

  if (categoryId === "favorite-items") {
    const session = await auth();
    items = await getFavoriteItemsList(pageNo, limit, session?.accessToken);
    totalCount = items.length;
  } else {
    const allItems = await getMenuItemList(categoryId);
    const paginated = paginateItems(allItems, pageNo, limit);
    items = paginated.paginatedItems;
    totalCount = paginated.totalCount;
  }

  if (!items.length && pageNo > 1) {
    return (
      <div className="py-12 text-center text-gray-600">
        <p>No items on this page.</p>
        <CategoryPagination
          categoryId={categoryId}
          pageNo={1}
          limit={limit}
          totalCount={totalCount}
        />
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
        {items.map((item) => (
          <ItemCard key={item._id} item={item} />
        ))}
      </div>

      <CategoryPagination
        categoryId={categoryId}
        pageNo={pageNo}
        limit={limit}
        totalCount={totalCount}
      />
    </>
  );
}
