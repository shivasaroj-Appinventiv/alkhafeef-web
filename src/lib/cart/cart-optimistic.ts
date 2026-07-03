import { buildAddToCartPayload, buildCartHashId } from "@/lib/cart/cart-payload";
import type { CartItem, CartItemDetails, CartMenu } from "@/types/cart";
import type { MenuItem } from "@/types/menu";
import type { CartState } from "@/types/cart";

function mapMenuItemToCartDetails(menuItem: MenuItem): CartItemDetails {
  return {
    _id: menuItem._id,
    allergicComponent: menuItem.allergicComponent ?? [],
    descriptionArabic: menuItem.descriptionArabic ?? "",
    descriptionEnglish: menuItem.descriptionEnglish ?? "",
    excludeLocations: menuItem.excludeLocations ?? [],
    isAvailable: menuItem.isAvailable,
    isCustomised: menuItem.isCustomised,
    isOfferExcluded: menuItem.isOfferExcluded ?? false,
    itemId: menuItem.itemId,
    itemImageUrl: menuItem.itemImageUrl,
    mediaType: menuItem.mediaType ?? "1",
    menuId: menuItem.menuId,
    nameArabic: menuItem.nameArabic,
    nameEnglish: menuItem.nameEnglish,
    price: menuItem.price,
    servicesAvailable: menuItem.servicesAvailable ?? "pickup",
  };
}

function createPlaceholderMenu(menuItem: MenuItem): CartMenu {
  return {
    _id: menuItem.menuId,
    isAvailable: true,
    isTimeRangeSet: false,
    menuTempId: menuItem.menuId,
    servicesAvailable: menuItem.servicesAvailable ?? "pickup",
    timeRange: [],
    titleArabic: menuItem.titleArabic,
    titleEnglish: menuItem.titleEnglish,
  };
}

export function findCartLineForMutation(
  state: CartState,
  menuItem: MenuItem,
  modGroups: unknown[] = [],
) {
  if (modGroups.length > 0) {
    const hashId = buildCartHashId(menuItem.menuId, menuItem.itemId, modGroups);
    return state.items.find((line) => line.hashId === hashId);
  }

  return state.items.find(
    (line) =>
      line.itemDetails._id === menuItem._id || line.itemId === menuItem._id,
  );
}

export function createOptimisticCartLine(
  menuItem: MenuItem,
  modGroups: unknown[] = [],
  existingLine?: CartItem,
): CartItem {
  const payload = buildAddToCartPayload(menuItem, existingLine, modGroups);

  return {
    _id: existingLine?._id ?? `optimistic-${payload.hashId}`,
    userId: existingLine?.userId ?? "",
    storeId: existingLine?.storeId ?? null,
    itemId: menuItem._id,
    menuId: menuItem.menuId,
    quantity: (existingLine?.quantity ?? 0) + 1,
    itemSdmId: menuItem.itemId,
    isCustomised: menuItem.isCustomised || modGroups.length > 0,
    offeredItem: false,
    hashId: payload.hashId,
    modGroups: payload.modGroups,
    servicesAvailable: payload.servicesAvailable,
    isAvailable: menuItem.isAvailable,
    status: existingLine?.status ?? "active",
    created: existingLine?.created ?? Date.now(),
    itemDetails: mapMenuItemToCartDetails(menuItem),
    menu: existingLine?.menu ?? createPlaceholderMenu(menuItem),
  };
}
