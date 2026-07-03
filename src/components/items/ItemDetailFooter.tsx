"use client";

import AddToCartButton from "@/components/common/AddToCartButton";
import { useCartItem } from "@/hooks/useCartItem";
import type { MenuItemDetail } from "@/types/menu";

interface Props {
  item: MenuItemDetail;
  totalPrice: number;
  onAddToCart: () => void;
  disabled?: boolean;
}

export default function ItemDetailFooter({
  item,
  totalPrice,
  onAddToCart,
  disabled = false,
}: Props) {
  const { quantity } = useCartItem(item);
  const itemCount = quantity > 0 ? quantity : 1;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#efe8dc] bg-white px-4 py-4 shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-4">
        <div>
          <p className="text-sm font-bold text-[#1d4744]">
            {itemCount} {itemCount === 1 ? "Item" : "Items"}
          </p>
          <p className="text-lg font-bold text-[#1d4744]">
            SR {totalPrice}
          </p>
        </div>

        {disabled ? (
          <button
            type="button"
            disabled
            className="
              min-w-[180px] flex-1 max-w-xs rounded-full
              bg-gray-200 px-8 py-3.5
              text-base font-semibold text-gray-500
              cursor-not-allowed
            "
          >
            Add to Cart
          </button>
        ) : (
          <div className="shrink-0">
            <AddToCartButton
              item={item}
              size="md"
              forceDirectAdd
              onAdd={onAddToCart}
            />
          </div>
        )}
      </div>
    </div>
  );
}
