import type { MenuItem } from "@/types/menu";

export interface SearchCategoryResult {
  _id: string;
  isAvailable: boolean;
  isTimeRangeSet: boolean;
  itemCount: number;
  menuImageUrl: string;
  timeRange: unknown[];
  titleArabic: string;
  titleEnglish: string;
  isCategory: true;
}

export interface SearchItemResult extends MenuItem {
  isItem: true;
}

export type SearchResult = SearchCategoryResult | SearchItemResult;

export interface SearchListApiResponse {
  statusCode: number;
  message: string;
  type: string;
  data: SearchResult[];
}

export interface TopSearchMenuItem {
  _id: string;
  isTimeRangeSet: boolean;
  itemCount: number;
  menuImageUrl: string;
  timeRange: unknown[];
  titleArabic: string;
  titleEnglish: string;
}

export interface TopSearchMenuApiResponse {
  statusCode: number;
  message: string;
  data: TopSearchMenuItem[];
}
