"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Mail, Phone, Loader2 } from "lucide-react";
import { contactService } from "@/services/contact-us.service";
import { SupportDetails } from "@/types/contact-us";


export default function ContactCard() {
  const [support, setSupport] = useState<SupportDetails | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSupportDetails();
  }, []);

  const fetchSupportDetails = async () => {
    try {
      const { data } = await contactService.getSupportDetails();

      if (data?.statusCode === 200) {
        setSupport(data.data);
      }
    } catch (error) {
      console.error("Failed to fetch support details", error);
    } finally {
      setLoading(false);
    }
  };

  const handlePhoneClick = () => {
    if (!support?.contactNumber) return;

    window.open(`tel:+966${support.contactNumber}`);
  };

  const handleEmailClick = () => {
    if (!support?.email) return;

    window.open(
      `https://mail.google.com/mail/?view=cm&fs=1&to=${support.email}`,
      "_blank"
    );
  };

  return (
    <aside className="rounded-3xl bg-[#F7F8FC] p-8">
      <div className="flex h-full flex-col justify-between">
        {/* Top Section */}

        <div>
          <div className="flex justify-center">
            <Image
              src="/svg/contact_right_img.svg"
              alt="Contact Support"
              width={220}
              height={220}
              priority
            />
          </div>

          <h3 className="mt-8 text-center text-xl font-semibold text-gray-900">
            We're Here To Help You
          </h3>

          <p className="mt-3 text-center text-sm leading-6 text-gray-500">
            Feel free to contact us anytime.
            <br />
            Our support team is always ready to help.
          </p>
        </div>

        {/* Bottom Section */}

        {loading ? (
          <div className="mt-10 flex justify-center">
            <Loader2 className="animate-spin" />
          </div>
        ) : (
          <div className="mt-10 space-y-4">
            <button
              type="button"
              onClick={handlePhoneClick}
              className="flex w-full items-center gap-4 rounded-2xl border bg-white p-4 transition hover:border-primary hover:shadow-sm"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <Phone
                  className="text-primary"
                  size={20}
                />
              </div>

              <div className="text-left">
                <p className="text-xs text-gray-500">
                  Phone Number
                </p>

                <p className="font-medium">
                  +966 {support?.contactNumber}
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={handleEmailClick}
              className="flex w-full items-center gap-4 rounded-2xl border bg-white p-4 transition hover:border-primary hover:shadow-sm"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <Mail
                  className="text-primary"
                  size={20}
                />
              </div>

              <div className="overflow-hidden text-left">
                <p className="text-xs text-gray-500">
                  Email Address
                </p>

                <p className="truncate font-medium">
                  {support?.email}
                </p>
              </div>
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}