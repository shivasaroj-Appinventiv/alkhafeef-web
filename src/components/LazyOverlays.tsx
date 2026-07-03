"use client";

import dynamic from "next/dynamic";

const AuthModal = dynamic(() => import("@/components/auth/authModel"), {
  ssr: false,
});

const LocationSelection = dynamic(
  () => import("@/components/location-selection/LocationSelection"),
  { ssr: false },
);

export default function LazyOverlays() {
  return (
    <>
      <AuthModal />
      <LocationSelection />
    </>
  );
}
