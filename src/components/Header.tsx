"use client";
import Link from "next/link";
import { User } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { openModal, setStep } from "@/redux/slices/authModalSlice";
import { useSession } from "next-auth/react";
import { selectCartCount } from "@/redux/slices/cartSlice";
import Image from "next/image";
import { useLocationSelection } from "@/hooks/useLocationSelection";

interface HeaderProps {
  userName?: string;
  lang?: "en" | "ar";
}

export default function Header({ lang = "en" }: HeaderProps) {
  const dispatch = useAppDispatch();

  const { data: session } = useSession();
  const isLoggedIn = !!session?.user;
  const handleLogin = () => {
    dispatch(setStep("LOGIN"));
    dispatch(openModal());
  };
  const cartCount = useAppSelector(selectCartCount);
  const { bannerText, buttonLabel, hasAddress, openLocation } =
    useLocationSelection();

  const profileHref = isLoggedIn ? "/profile/orders" : "/";

  const iconButtonClass =
    "inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#d9e2df] bg-white text-[#113d2d] transition hover:bg-[#f8faf9] sm:h-11 sm:w-11";

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-[0_1px_0_0_rgba(0,0,0,0.06)]">
      <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 sm:gap-4">
          <Link href="/" className="flex shrink-0 items-center">
            <Image
              src="/svg/logo.svg"
              alt="Alkhafeef"
              width={58}
              height={72}
              className="h-11 w-auto sm:h-12"
              priority
            />
          </Link>

          <div className="min-w-0 flex-1">
            <label htmlFor="site-search" className="sr-only">
              Search Item
            </label>
            <Link href="/search" className="relative mx-auto block max-w-2xl">
              <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-[#113d2d]">
                <Image
                  src="/svg/search-icon.svg"
                  alt=""
                  width={18}
                  height={18}
                  className="h-[18px] w-[18px]"
                />
              </span>
              <span className="flex w-full cursor-pointer items-center rounded-full border border-[#d9e2df] bg-white py-3 pl-11 pr-4 text-sm text-[#9aa8a3] sm:py-3.5 sm:pl-12">
                Search Item
              </span>
            </Link>
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            {isLoggedIn ? (
              <Link
                href="/cart"
                className="relative inline-flex items-center gap-2 rounded-full border border-[#d9e2df] bg-white px-3 py-2.5 text-sm font-medium text-[#113d2d] transition hover:bg-[#f8faf9] sm:px-4 sm:py-3"
              >
                <Image
                  src="/svg/cart-icon.svg"
                  alt=""
                  width={18}
                  height={18}
                  className="h-[18px] w-[18px]"
                />
                <span className="hidden sm:inline">Cart</span>
                {cartCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#e53935] px-1 text-[10px] font-bold text-white">
                    {cartCount}
                  </span>
                )}
              </Link>
            ) : null}

            <button
              type="button"
              aria-label={lang === "en" ? "Switch language" : "تغيير اللغة"}
              className={iconButtonClass}
            >
              <Image
                src="/svg/language-icon.svg"
                alt=""
                width={20}
                height={20}
                className="h-5 w-5"
              />
            </button>

            {isLoggedIn ? (
              <Link
                href="/profile/notifications"
                aria-label="Notifications"
                className={`relative ${iconButtonClass}`}
              >
                <Image
                  src="/svg/notification-icon.svg"
                  alt=""
                  width={20}
                  height={20}
                  className="h-5 w-5"
                />
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#e53935]" />
              </Link>
            ) : null}

            {isLoggedIn ? (
              <Link
                href={profileHref}
                aria-label="Profile"
                className={iconButtonClass}
              >
                <User className="h-[18px] w-[18px]" strokeWidth={1.75} />
              </Link>
            ) : (
              <button
                type="button"
                onClick={handleLogin}
                aria-label="Sign in"
                className={`cursor-pointer ${iconButtonClass} sm:w-20`}
              >
                {/* <User className="h-[18px] w-[18px]" strokeWidth={1.75} /> */}
                Sign In
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center gap-2 bg-[#113d2d] bg-[url('/svg/second-header-bg.svg')] bg-cover bg-center px-3 py-3 sm:flex-row sm:gap-3 sm:px-4">
        <div className="flex min-w-0 items-center gap-2">
          <Image
            src="/svg/pin-location.svg"
            alt="Location"
            width={20}
            height={20}
            className="shrink-0"
          />

          <button
            type="button"
            onClick={openLocation}
            className="max-w-[70vw] cursor-pointer truncate text-xs font-light uppercase text-white underline sm:max-w-[50vw] sm:text-sm"
          >
            {bannerText}
          </button>
        </div>

        <button
          type="button"
          onClick={openLocation}
          className={`shrink-0 cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition sm:px-5 sm:text-sm ${
            hasAddress
              ? "border border-white bg-white text-[#113d2d] hover:bg-white/90"
              : "bg-[#f26a21] text-white hover:bg-[#e05c2a]"
          }`}
        >
          {buttonLabel}
        </button>
      </div>
    </header>
  );
}
