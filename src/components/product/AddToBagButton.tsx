// src/components/product/AddToBagButton.tsx
"use client";

import Button from "@/components/ui/Button";
import { useStore } from "@/lib/store";
import type { CartItem } from "@/types/jewellery";

interface AddToBagButtonProps {
  item: Omit<CartItem, "quantity">;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export default function AddToBagButton({
  item,
  size = "sm",
  className = "",
}: AddToBagButtonProps) {
  const { cart, addToCart, updateQty } = useStore();
  const existing = cart.find((c) => c.variantId === item.variantId);
  const qty = existing?.quantity ?? 0;

  if (qty > 0) {
    const heightClass = size === "lg" ? "h-13" : size === "md" ? "h-11" : "h-9";
    return (
      <div
        className={`flex ${heightClass} w-full items-center justify-between rounded-full border border-[#141414] bg-white px-2 text-[#141414] ${className}`}
      >
        <button
          type="button"
          aria-label={`Decrease quantity of ${item.name}`}
          onClick={() => updateQty(item.variantId, qty - 1)}
          className="flex h-7 w-8 items-center justify-center rounded-full text-base font-medium transition-colors hover:bg-[#141414]/8"
        >
          −
        </button>
        <span className="text-xs font-semibold tracking-wider tabular-nums">
          {qty} IN BAG
        </span>
        <button
          type="button"
          aria-label={`Increase quantity of ${item.name}`}
          onClick={() => updateQty(item.variantId, qty + 1)}
          className="flex h-7 w-8 items-center justify-center rounded-full text-base font-medium transition-colors hover:bg-[#141414]/8"
        >
          +
        </button>
      </div>
    );
  }

  return (
    <Button
      type="button"
      variant="primary"
      size={size}
      fullWidth
      className={className}
      onClick={() => addToCart({ ...item, quantity: 1 })}
    >
      Add to Bag
    </Button>
  );
}
