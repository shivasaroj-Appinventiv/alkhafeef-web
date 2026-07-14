import { api, type ApiRequestConfig } from "@/lib/api/api";
import { STORE_ENDPOINTS } from "@/lib/api/endpoints";
import type {
  SearchListApiResponse,
  TopSearchMenuApiResponse,
} from "@/types/search";
import type { AxiosResponse } from "axios";

const searchRequestConfig = {
  skipErrorToast: true,
  skipSignOutOn401: true,
  useBasicAuth: true,
} as ApiRequestConfig;

export const searchService = {
  getSearchList(
    searchKey: string,
    servicesType: string,
    signal?: AbortSignal,
  ): Promise<AxiosResponse<SearchListApiResponse>> {
    return api.get(STORE_ENDPOINTS.ITEM_SEARCH_LIST, {
      ...searchRequestConfig,
      params: {
        searchKey,
        servicesType,
      },
      signal,
    });
  },

  getTopSearchMenu(
    servicesType: string,
    signal?: AbortSignal,
  ): Promise<AxiosResponse<TopSearchMenuApiResponse>> {
    return api.get(STORE_ENDPOINTS.TOP_SEARCH_MENU, {
      ...searchRequestConfig,
      params: {
        servicesType,
      },
      signal,
    });
  },
};
