"use client";
import { useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";

export default function FavoritePick() {

   const { status } = useSession();

  if (status !== "authenticated") {
    return null;
  }
  return (
    <section
      className="
        relative mt-6
        h-[360px]
        sm:h-[420px]
        md:h-[550px]
        lg:mt-20
        lg:h-[480px]
        xl:h-[600px]
        2xl:h-[680px]
      "
    >
      {/* Desktop Background */}
      <Image
        src="/images/favourite-banner.svg"
        alt="Favourite Banner"
        fill
        priority
        className="hidden object-cover md:block"
      />

      {/* Mobile Background */}
      <Image
        src="/images/mobile-favourite-banner.svg"
        alt="Favourite Banner"
        fill
        priority
        className="object-cover md:hidden"
      />

      <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-4 lg:px-8">
        {/* Empty left side */}
        <div className="hidden md:block md:w-1/2" />

        {/* Right content */}
        <div className="flex w-full justify-center md:w-1/2 md:justify-start">
          <div className="max-w-md text-center text-white md:text-left">
            <h2 className="text-2xl font-bold uppercase md:text-4xl xl:text-5xl">
              YOUR BELOVED PICKS
            </h2>

            <p className="mt-4 text-base md:text-xl">
              YOUR FAVORITE FLAVORS
            </p>

            <Link
              href="/explore-menu/favorite-items"
              className="mt-8 inline-flex items-center rounded-full bg-[#F26A21] px-2 py-2 pl-6 text-sm font-semibold text-white transition hover:opacity-90"
            >
              <span>ORDER NOW</span>

              <span className="ml-4 flex h-10 w-10 items-center justify-center rounded-full bg-white">
                <Image
                  src="/svg/arrow.png"
                  alt="Arrow"
                  width={18}
                  height={18}
                />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}