"use client";

import { useEffect, useState } from "react";

import { ContactUsPayload, FAQ, SupportDetails } from "@/types/contact-us";
import { contactService } from "@/services/contact-us.service";
import { toastService } from "@/utils/toast.service";



export default function useContactUs() {

  const [loading, setLoading] = useState(true);
  const [submitLoading, setSubmitLoading] = useState(false);

  const [faqList, setFaqList] = useState<FAQ[]>([]);

  const [support, setSupport] =
    useState<SupportDetails | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {

      const [faqRes, supportRes] =
        await Promise.all([
          contactService.getFAQList(),
          contactService.getSupportDetails(),
        ]);

      setFaqList(faqRes.data.data.list);

      setSupport(supportRes.data.data);

    } finally {
      setLoading(false);
    }
  };

  const handleFormSubmit = async (values: ContactUsPayload, { resetForm }: { resetForm: () => void }) => {
    try {
      setSubmitLoading(true);

      const payload: ContactUsPayload = {
        ...values,
        email: values.email || undefined,
      };

      const res = await contactService.submitContactUs(payload);
      if (res.data.statusCode === 200) {
        toastService.showToast(res.data.message, "success");
      } else {
        toastService.showToast(res.data.message, "error");
      }

      resetForm();
    } catch (error) {
      console.error(error);
    } finally {
      setSubmitLoading(false);
    }
  }

  return {
    loading,
    submitLoading,
    faqList,
    support,
    handleFormSubmit
  };
}