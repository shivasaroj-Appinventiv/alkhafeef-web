"use client";

import { useEffect } from "react";
import { useSession } from "next-auth/react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  fetchCart,
  selectCartItems,
} from "@/redux/slices/cartSlice";
import Cart, { CartEmptyState, CartLoadingState } from "@/components/cart/Cart";

export default function CartPage() {
  const dispatch = useAppDispatch();
  const { status: sessionStatus } = useSession();
  const items = useAppSelector(selectCartItems);
  const status = useAppSelector((state) => state.cart.status);

  useEffect(() => {
    if (sessionStatus !== "authenticated") return;
    if (status === "idle" || status === "error") {
      dispatch(fetchCart());
    }
  }, [dispatch, sessionStatus, status]);

  if (status === "loading" && items.length === 0) {
    return <CartLoadingState />;
  }

  if (items.length === 0) {
    return <CartEmptyState />;
  }

  return <Cart />;
}
