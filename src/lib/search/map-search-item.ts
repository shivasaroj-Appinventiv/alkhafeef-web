import type { MenuItem } from "@/types/menu";
import type { SearchItemResult } from "@/types/search";

export function toMenuItem(item: SearchItemResult): MenuItem {
  return {
    _id: item._id,
    itemId: item.itemId,
    menuId: item.menuId,
    nameEnglish: item.nameEnglish,
    nameArabic: item.nameArabic,
    titleEnglish: item.titleEnglish,
    titleArabic: item.titleArabic,
    descriptionEnglish: item.descriptionEnglish ?? "",
    descriptionArabic: item.descriptionArabic ?? "",
    itemImageUrl: item.itemImageUrl,
    mediaType: item.mediaType ?? "1",
    calories: item.calories ?? 0,
    price: item.price ?? 0,
    isAvailable: item.isAvailable,
    isCustomised: item.isCustomised,
    isOfferExcluded: item.isOfferExcluded ?? false,
    isTimeRangeSet: item.isTimeRangeSet ?? false,
    servicesAvailable: item.servicesAvailable ?? "pickup",
    allergicComponent: item.allergicComponent ?? [],
    excludeLocations: item.excludeLocations ?? [],
    timeRange: item.timeRange ?? [],
    nutritionArabic: item.nutritionArabic ?? "",
    nutritionEnglish: item.nutritionEnglish ?? "",
    stampStartDate: item.stampStartDate ?? 0,
    stampEndDate: item.stampEndDate ?? 0,
    stampFromTime: item.stampFromTime ?? 0,
    stampToTime: item.stampToTime ?? 0,
    stampName: item.stampName,
    stampNameAr: item.stampNameAr,
    stampColorCode: item.stampColorCode,
    isApplicable: item.isApplicable,
    thumbnailImage: item.thumbnailImage,
  };
}
