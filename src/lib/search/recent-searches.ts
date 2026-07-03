import type { SearchResult } from "@/types/search";

export const RECENT_SEARCHES_KEY = "alkhafeef_search_menu";
export const MAX_RECENT_SEARCHES = 5;

export function getRecentSearches(): SearchResult[] {
  if (typeof window === "undefined") return [];

  const stored = localStorage.getItem(RECENT_SEARCHES_KEY);
  if (!stored) return [];

  try {
    const parsed = JSON.parse(stored) as SearchResult[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveRecentSearch(entry: SearchResult) {
  if (typeof window === "undefined") return;

  const existing = getRecentSearches();
  const filtered = existing.filter((item) => item._id !== entry._id);
  const next = [entry, ...filtered].slice(0, MAX_RECENT_SEARCHES);
  localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(next));
}
