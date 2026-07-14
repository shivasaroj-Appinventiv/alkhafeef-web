import { api, type ApiRequestConfig } from "@/lib/api/api";
import { CONTACT_ENDPOINTS } from "@/lib/api/endpoints";
import { SupportDetailsResponse, FAQListResponse, ContactUsPayload, ContactUsResponse } from "@/types/contact-us";

import type { AxiosResponse } from "axios";

const contactRequestConfig = {
  skipSignOutOn401: true,
  useBasicAuth: true,
} as ApiRequestConfig;

export const contactService = {
  /**
   * Get Contact Support Details
   */
  getSupportDetails(): Promise<AxiosResponse<SupportDetailsResponse>> {
    return api.get(CONTACT_ENDPOINTS.SUPPORT_DETAILS, {
      ...contactRequestConfig,
      skipErrorToast: true,
    } as ApiRequestConfig);
  },

  /**
   * Get FAQ List
   */
  getFAQList(
    faqLanguageType = "en",
  ): Promise<AxiosResponse<FAQListResponse>> {
    return api.get(CONTACT_ENDPOINTS.FAQ_LIST, {
      params: {
        faqLanguageType,
      },
      ...contactRequestConfig,
    } as ApiRequestConfig);
  },

  /**
   * Submit Contact Us Form
   */
  submitContactUs(
    payload: ContactUsPayload,
  ): Promise<AxiosResponse<ContactUsResponse>> {
    return api.post(
      CONTACT_ENDPOINTS.CONTACT_US,
      payload,
      contactRequestConfig,
    );
  },
};