// src/components/product/ProductCard.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";
import Badge from "@/components/ui/Badge";
import AddToBagButton from "@/components/product/AddToBagButton";
import { computePriceBreakup } from "@/data/products";
import { formatINR, variantLabel } from "@/lib/formatters";
import { useStore } from "@/lib/store";
import type { Product } from "@/types/jewellery";

export default function ProductCard({ product }: { product: Product }) {
  const { wishlist, toggleWishlist } = useStore();
  const liked = wishlist.includes(product.id);

  // Pick the lowest-priced variant so the card price matches what gets added
  const { variant: defaultVariant, price: defaultPrice } = useMemo(
    () =>
      product.variants
        .map((v) => ({ variant: v, price: computePriceBreakup(v).finalPrice }))
        .reduce((best, curr) => (curr.price < best.price ? curr : best)),
    [product.variants]
  );

  return (
    <article className="group relative">
      <Link href={`/product/${product.slug}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[#efe9df] img-zoom">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover"
          />
          {/* Badges */}
          <div className="absolute left-3 top-3 flex flex-col gap-1.5">
            {product.isBestSeller && <Badge tone="gold">Best Seller</Badge>}
            {product.isNew && <Badge tone="dark">New</Badge>}
            {product.compareAtPrice && product.compareAtPrice > product.basePrice && (
              <Badge tone="light">
                {Math.round(
                  ((product.compareAtPrice - product.basePrice) / product.compareAtPrice) * 100
                )}
                % off
              </Badge>
            )}
          </div>
        </div>
      </Link>

      {/* Wishlist */}
      <button
        aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
        onClick={() => toggleWishlist(product.id)}
        className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 backdrop-blur transition-transform hover:scale-105"
      >
        <svg
          width="16" height="16" viewBox="0 0 24 24"
          fill={liked ? "#B89758" : "none"}
          stroke={liked ? "#B89758" : "#141414"}
          strokeWidth="1.5"
        >
          <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z" />
        </svg>
      </button>

      <div className="mt-3">
        <p className="text-[11px] uppercase tracking-wider text-[#B89758]">
          {product.categoryLabel}
        </p>
        <Link href={`/product/${product.slug}`}>
          <h3 className="heading-serif mt-1 line-clamp-1 text-lg font-semibold text-[#141414] hover:text-[#B89758]">
            {product.name}
          </h3>
        </Link>
        <p className="mt-0.5 line-clamp-1 text-xs text-[#141414]/50">{product.subtitle}</p>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-sm font-semibold text-[#141414]">
            {formatINR(product.basePrice)}
          </span>
          {product.compareAtPrice && (
            <span className="text-xs text-[#141414]/40 line-through">
              {formatINR(product.compareAtPrice)}
            </span>
          )}
        </div>
        <p className="mt-1 text-[10px] uppercase tracking-wider text-[#141414]/40">
          {product.bisHallmark}
        </p>

        <div className="mt-3">
          <AddToBagButton
            size="sm"
            item={{
              productId: product.id,
              productSlug: product.slug,
              variantId: defaultVariant.id,
              name: product.name,
              variantLabel: variantLabel(
                defaultVariant.metal,
                defaultVariant.purity,
                defaultVariant.netWeightGrams
              ),
              image: product.images[0],
              unitPrice: defaultPrice,
            }}
          />
        </div>
      </div>
    </article>
  );
}