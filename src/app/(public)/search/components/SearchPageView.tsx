"use client";

import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import ItemCard from "@/components/common/ItemCard";
import ItemGridSkeleton from "@/components/common/skeletons/ItemGridSkeleton";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { toMenuItem } from "@/lib/search/map-search-item";
import {
  getRecentSearches,
  saveRecentSearch,
} from "@/lib/search/recent-searches";
import { useAppSelector } from "@/redux/hooks";
import { searchService } from "@/services/search.service";
import type {
  SearchCategoryResult,
  SearchItemResult,
  SearchResult,
  TopSearchMenuItem,
} from "@/types/search";
import SearchCategoryCard from "./SearchCategoryCard";

const SEARCH_DEBOUNCE_MS = 400;
const SEARCH_MAX_LENGTH = 15;

function isSearchItem(item: SearchResult): item is SearchItemResult {
  return "isItem" in item && item.isItem === true;
}

function isSearchCategory(
  item: SearchResult,
): item is SearchCategoryResult {
  return "isCategory" in item && item.isCategory === true;
}

export default function SearchPageView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeServiceType = useAppSelector(
    (state) => state.location.activeServiceType,
  );
  const servicesType = activeServiceType ?? "pickup";

  const [searchKey, setSearchKey] = useState("");
  const debouncedSearchKey = useDebouncedValue(searchKey, SEARCH_DEBOUNCE_MS);
  const [searchData, setSearchData] = useState<SearchResult[]>([]);
  const [topSearchMenu, setTopSearchMenu] = useState<TopSearchMenuItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSearching, setIsSearching] = useState(false);
  const [noResult, setNoResult] = useState(false);
  const [showRecentLabel, setShowRecentLabel] = useState(false);

  const trimmedSearchKey = debouncedSearchKey.trim();
  const hasSearchKey = trimmedSearchKey.length > 0;

  const searchItems = useMemo(
    () => searchData.filter(isSearchItem),
    [searchData],
  );
  const searchCategories = useMemo(
    () => searchData.filter(isSearchCategory),
    [searchData],
  );
  const hasCategory = searchCategories.length > 0;

  const searchItemMenuItems = useMemo(
    () => searchItems.map((item) => toMenuItem(item)),
    [searchItems],
  );

  const loadRecentSearches = useCallback(() => {
    const recent = getRecentSearches();
    setSearchData(recent);
    setNoResult(false);
    setShowRecentLabel(recent.length > 0);
    setIsLoading(false);
  }, []);

  const loadTopCategories = useCallback(
    async (signal?: AbortSignal) => {
      try {
        const response = await searchService.getTopSearchMenu(
          servicesType,
          signal,
        );
        setTopSearchMenu(response.data.data ?? []);
      } catch (error) {
        if (signal?.aborted) return;
        console.error(error);
        setTopSearchMenu([]);
      } finally {
        if (!signal?.aborted) {
          setIsLoading(false);
        }
      }
    },
    [servicesType],
  );

  useEffect(() => {
    const itemId = searchParams.get("itemId");
    if (itemId) {
      router.replace(`/items/${itemId}`);
    }
  }, [router, searchParams]);

  useEffect(() => {
    loadRecentSearches();
  }, [loadRecentSearches]);

  useEffect(() => {
    const controller = new AbortController();
    void loadTopCategories(controller.signal);
    return () => controller.abort();
  }, [loadTopCategories]);

  useEffect(() => {
    if (!hasSearchKey) {
      loadRecentSearches();
      return;
    }

    const controller = new AbortController();
    setIsSearching(true);
    setShowRecentLabel(false);

    searchService
      .getSearchList(trimmedSearchKey, servicesType, controller.signal)
      .then((response) => {
        const results = response.data.data ?? [];
        setSearchData(results);
        setNoResult(results.length === 0);
      })
      .catch((error) => {
        if (controller.signal.aborted) return;
        console.error(error);
        setSearchData([]);
        setNoResult(true);
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsSearching(false);
          setIsLoading(false);
        }
      });

    return () => controller.abort();
  }, [hasSearchKey, trimmedSearchKey, servicesType, loadRecentSearches]);

  const handleClearSearch = useCallback(() => {
    setSearchKey("");
    setNoResult(false);
    setIsLoading(true);
    loadRecentSearches();
  }, [loadRecentSearches]);

  const handleExplore = useCallback(
    (entry: SearchResult) => {
      saveRecentSearch(entry);

      if (isSearchCategory(entry)) {
        router.push(`/explore-menu/${entry._id}`);
        return;
      }

      router.push(`/items/${entry._id}?menuId=${entry.menuId}`);
    },
    [router],
  );

  const handleTopMenu = useCallback(
    (category: TopSearchMenuItem) => {
      router.push(`/explore-menu/${category._id}`);
    },
    [router],
  );

  const showLoader = isLoading && searchData.length === 0;
  const showNoResult = hasSearchKey && noResult && !isSearching;
  const showFoundCount = hasSearchKey && searchData.length > 0 && !isSearching;
  const showTopCategories = !noResult;

  return (
    <section className="bg-[#F7F2E8] min-h-screen py-8">
      <div className="mx-auto max-w-7xl px-6">
        <div className="relative">
          <input
            type="text"
            value={searchKey}
            maxLength={SEARCH_MAX_LENGTH}
            onChange={(event) => setSearchKey(event.target.value)}
            placeholder="Search"
            autoComplete="off"
            className="h-14 w-full rounded-xl border border-gray-200 bg-white px-5 pr-14 text-gray-700 outline-none transition-all focus:border-green-600 focus:ring-2 focus:ring-green-100"
          />

          {searchKey ? (
            <button
              type="button"
              onClick={handleClearSearch}
              className="absolute right-5 top-1/2 -translate-y-1/2 cursor-pointer"
              aria-label="Clear search"
            >
              <Image
                src="/images/remove-search.svg"
                alt=""
                width={20}
                height={20}
              />
            </button>
          ) : (
            <Image
              src="/svg/search-icon.svg"
              alt=""
              width={22}
              height={22}
              className="absolute right-5 top-1/2 -translate-y-1/2"
            />
          )}
        </div>

        {showLoader ? (
          <div className="mt-8">
            <ItemGridSkeleton />
          </div>
        ) : null}

        {showNoResult ? (
          <div className="mt-8">
            <p className="mb-5 text-base font-light text-[#1C2B27]">
              &quot;0&quot; Found
            </p>
            <div className="flex flex-col items-center py-10 text-center">
              <Image
                src="/svg/no_search.svg"
                alt="No search results"
                width={180}
                height={180}
                className="mb-6"
              />
              <h3 className="text-xl font-semibold text-[#1C2B27]">
                Sorry! No Result Found
              </h3>
              <p className="mt-2 max-w-md text-sm text-gray-600">
                We are sorry that there is no matching item for the entered
                keyword. Please try another one.
              </p>
            </div>
          </div>
        ) : null}

        {!showLoader && !showNoResult ? (
          <>
            {!hasSearchKey && searchData.length > 0 && showRecentLabel ? (
              <h3 className="mt-8 mb-4 text-sm font-light text-[#1C2B27]">
                Recent Searches
              </h3>
            ) : null}

            {showFoundCount ? (
              <p className="mt-8 mb-4 text-base font-light text-[#1C2B27]">
                &quot;{searchData.length}&quot; Found
              </p>
            ) : null}

            {isSearching && searchData.length === 0 ? (
              <div className="mt-8">
                <ItemGridSkeleton />
              </div>
            ) : null}

            {searchItems.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {searchItems.map((item, index) => (
                  <div
                    key={item._id}
                    onClickCapture={() => saveRecentSearch(item)}
                  >
                    <ItemCard item={searchItemMenuItems[index]} />
                  </div>
                ))}
              </div>
            ) : null}

            {hasCategory ? (
              <p className="mt-10 mb-4 text-base font-light text-[#1C2B27]">
                In Category
              </p>
            ) : null}

            {searchCategories.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {searchCategories.map((category) => (
                  <SearchCategoryCard
                    key={category._id}
                    category={category}
                    onSelect={() => handleExplore(category)}
                  />
                ))}
              </div>
            ) : null}

            {showTopCategories && topSearchMenu.length > 0 ? (
              <>
                <h2 className="mt-10 mb-6 text-small font-bold text-[#42695a]">
                  Popular Search
                </h2>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {topSearchMenu.map((category) => (
                    <SearchCategoryCard
                      key={category._id}
                      category={category}
                      onSelect={() => handleTopMenu(category)}
                    />
                  ))}
                </div>
              </>
            ) : null}
          </>
        ) : null}
      </div>
    </section>
  );
}
