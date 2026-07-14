"use client";

import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import clsx from "clsx";
import { contactService } from "@/services/contact-us.service";
import { FAQ } from "@/types/contact-us";


export default function FAQAccordion() {
  const [faqList, setFaqList] = useState<FAQ[]>([]);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getFAQList();
  }, []);

  const getFAQList = async () => {
    try {
      const { data } = await contactService.getFAQList("en");

      if (data.statusCode === 200) {
        setFaqList(data.data.list);
      }
    } catch (error) {
      console.error("Failed to fetch FAQ", error);
    } finally {
      setLoading(false);
    }
  };

  const toggleAccordion = (index: number) => {
    setExpandedIndex((prev) => (prev === index ? null : index));
  };

  if (loading) {
    return (
      <section className="mt-5 rounded-3xl bg-white shadow-sm p-8">
        <div className="flex justify-center py-10">
          <p className="text-gray-500">Loading FAQs...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="mt-5 rounded-3xl bg-white shadow-sm p-8">
      <h2 className="mb-5 text-2xl font-semibold text-gray-900">
        Frequently Asked Questions
      </h2>

      {faqList.length === 0 ? (
        <div className="py-10 text-center text-gray-500">
          No FAQs Available
        </div>
      ) : (
        <div className="space-y-4">
          {faqList.map((faq, index) => {
            const isOpen = expandedIndex === index;

            return (
              <div
                key={faq._id}
                className="overflow-hidden rounded-2xl border"
              >
                <button
                  type="button"
                  onClick={() => toggleAccordion(index)}
                  className="flex w-full items-center justify-between bg-white px-6 py-5 text-left transition hover:bg-gray-50 cursor-pointer"
                >
                  <span className="pr-4 text-base font-medium text-gray-900">
                    {faq.question}
                  </span>

                  <ChevronDown
                    size={20}
                    className={clsx(
                      "transition-transform duration-300",
                      isOpen && "rotate-180"
                    )}
                  />
                </button>

                <div
                  className={clsx(
                    "grid transition-all duration-300",
                    isOpen
                      ? "grid-rows-[1fr]"
                      : "grid-rows-[0fr]"
                  )}
                >
                  <div className="overflow-hidden">
                    <div className="border-t bg-gray-50 px-6 py-5 text-sm leading-7 text-gray-600">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}