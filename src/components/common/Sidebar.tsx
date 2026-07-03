"use client";

import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useSession } from "next-auth/react";
import {
  ClipboardList,
  CreditCard,
  Heart,
  Gift,
  Bell,
  UserX,
  LogOut,
  Check,
  type LucideIcon,
} from "lucide-react";
import { logoutUser } from "@/lib/auth/logout-client";
import { toastService } from "@/utils/toast.service";
import { useAppDispatch } from "@/redux/hooks";
import { closeModal, openEditProfileModal } from "@/redux/slices/authModalSlice";
import { resetLoginMobileNo } from "@/redux/slices/authSlice";
import { clearCart } from "@/redux/slices/cartSlice";
import { openDialog } from "@/redux/slices/globalSlice";

interface SidebarProps {
  user?: {
    fullName: string;
    email: string;
    mobileNo: string;
    countryCode: string;
    isEmailVerified?: boolean;
  };
}

const menuItems = [
  { label: "Order", href: "/profile/orders", icon: ClipboardList },
  { label: "Payments", href: "/profile/payments", icon: CreditCard },
  { label: "Favorites", href: "/profile/favorites", icon: Heart },
  { label: "My Offers", href: "/profile/my-offers", icon: Gift },
];

const controlItems = [
  {
    label: "Notifications Preferences",
    href: "/profile/notification-preferences",
    icon: Bell,
  },
];

function NavLink({
  href,
  label,
  icon: Icon,
  active,
}: {
  href: string;
  label: string;
  icon: LucideIcon;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      className={`relative flex items-center gap-3 py-3 pl-4 pr-3 text-sm font-medium transition ${
        active ? "text-white" : "text-white/90 hover:bg-white/[0.06]"
      }`}
    >
      {active ? (
        <span
          aria-hidden
          className="absolute inset-y-0 left-0 right-0 bg-gradient-to-r from-[#f26a21] from-0% via-[#f26a21]/75 via-[35%] to-transparent"
        />
      ) : null}
      <Icon size={18} strokeWidth={1.75} className="relative z-10 shrink-0" />
      <span className="relative z-10">{label}</span>
    </Link>
  );
}

function SidebarAction({
  label,
  icon: Icon,
  onClick,
}: {
  label: string;
  icon: LucideIcon;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full cursor-pointer items-center gap-3 py-3 pl-4 pr-3 text-sm font-medium text-white/90 transition hover:bg-white/[0.06]"
    >
      <Icon size={18} strokeWidth={1.75} className="shrink-0" />
      {label}
    </button>
  );
}

export default function Sidebar({ user: initialUser }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { data: session } = useSession();

  const user = session?.user ?? initialUser;

  if (!user?.fullName || !user.mobileNo || !user.countryCode) {
    return null;
  }

  const initials = user.fullName
    .split(" ")
    .map((part) => part.charAt(0))
    .join("")
    .slice(0, 1)
    .toUpperCase();

  const isEmailVerified = user.isEmailVerified ?? false;
  const displayEmail = user.email?.trim() || "Add email address";

  const handleLogout = async () => {
    dispatch(closeModal());
    dispatch(clearCart());
    await logoutUser(router);
    dispatch(resetLoginMobileNo());
    toastService.showToast("Logged out successfully", "success");
  };

  const onLogoutClick = () => {
    dispatch(
      openDialog({
        open: true,
        message: "Are you sure you want to logout?",
        onConfirm: handleLogout,
      }),
    );
  };

  const handleDeactivateProfile = () => {
    dispatch(
      openDialog({
        open: true,
        message:
          "Are you sure you want to deactivate your profile? This action cannot be undone.",
        onConfirm: async () => {
          console.log("Profile deactivated");
        },
      }),
    );
  };

  const handleEditProfile = () => {
    dispatch(
      openEditProfileModal({
        fullName: user.fullName,
        email: user.email ?? "",
        mobileNo: user.mobileNo,
        countryCode: user.countryCode,
      }),
    );
  };

  return (
    <aside className="relative w-full shrink-0 overflow-hidden rounded-[24px] bg-[#3d5a4e] text-white lg:w-[300px]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[url('/svg/user-sidebar-bg.svg')] bg-cover bg-center opacity-50"
      />

      <div className="relative">
        <div className="px-5 pb-5 pt-6">
          <div className="relative">
            <button
              type="button"
              onClick={handleEditProfile}
              aria-label="Edit profile"
              className="absolute right-0 top-0 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#f26a21] shadow-sm"
            >
              <Image src="/svg/edit-icon.svg" alt="" width={16} height={16} />
            </button>

            <div className="flex items-start gap-3 pr-11">
              <div className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full bg-white text-lg font-semibold text-[#8a8a8a]">
                {initials}
              </div>

              <div className="min-w-0">
                <p className="truncate text-[15px] font-bold leading-tight text-white">
                  {user.fullName}
                </p>

                <div className="mt-1.5 flex items-center gap-1.5">
                  <span className="truncate text-xs text-white/85">
                    +{user.countryCode}-{user.mobileNo}
                  </span>
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#e53935]">
                    <Check size={9} strokeWidth={3} className="text-white" />
                  </span>
                </div>

                <p className="mt-1 truncate text-xs text-white/75">
                  {displayEmail}
                </p>

                {!isEmailVerified ? (
                  <button
                    type="button"
                    onClick={handleEditProfile}
                    className="mt-1.5 cursor-pointer text-xs font-medium text-white underline underline-offset-2"
                  >
                    Verify Now
                  </button>
                ) : null}
              </div>
            </div>
          </div>
        </div>

        <div className="mx-5 border-t border-dashed border-white/30" />

        <div className="px-3 py-4">
          <h3 className="mb-1 px-4 text-[15px] font-bold text-white">
            My Account
          </h3>
          <nav className="flex flex-col">
            {menuItems.map(({ label, href, icon }) => (
              <NavLink
                key={href}
                href={href}
                label={label}
                icon={icon}
                active={pathname === href}
              />
            ))}
          </nav>
        </div>

        <div className="mx-5 border-t border-dashed border-white/30" />

        <div className="px-3 py-4 pb-6">
          <h3 className="mb-1 px-4 text-[15px] font-bold text-white">
            Control Center
          </h3>
          <nav className="flex flex-col">
            {controlItems.map(({ label, href, icon }) => (
              <NavLink
                key={href}
                href={href}
                label={label}
                icon={icon}
                active={pathname === href}
              />
            ))}

            <SidebarAction
              label="Deactivate Profile"
              icon={UserX}
              onClick={handleDeactivateProfile}
            />

            <SidebarAction
              label="Logout"
              icon={LogOut}
              onClick={onLogoutClick}
            />
          </nav>
        </div>
      </div>
    </aside>
  );
}
