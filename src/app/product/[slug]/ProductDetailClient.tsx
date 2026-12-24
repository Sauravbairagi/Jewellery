// src/app/product/[slug]/ProductDetailClient.tsx
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import AddToBagButton from "@/components/product/AddToBagButton";
import ProductGallery from "@/components/product/ProductGallery";
import PuritySelector from "@/components/product/PuritySelector";
import PriceBreakupAccordion from "@/components/product/PriceBreakup";
import ProductReviews from "@/components/product/ProductReviews";
import { computePriceBreakup } from "@/data/products";
import { pricingApi } from "@/lib/api/services";
import { formatINR, variantLabel } from "@/lib/formatters";
import { isMongoId, useStore } from "@/lib/store";
import type { PriceBreakup, Product } from "@/types/jewellery";

export default function ProductDetailClient({ product }: { product: Product }) {
  const [variantId, setVariantId] = useState(product.variants[0].id);
  const { wishlist, toggleWishlist } = useStore();
  const liked = wishlist.includes(product.id);

  const variant = product.variants.find((v) => v.id === variantId)!;
  const localBreakup = useMemo(() => computePriceBreakup(variant), [variant]);
  const [serverBreakup, setServerBreakup] = useState<PriceBreakup | null>(null);
  const label = variantLabel(variant.metal, variant.purity, variant.netWeightGrams);

  useEffect(() => {
    if (!isMongoId(product.id)) return;
    let active = true;
    pricingApi
      .getBreakup({
        productId: product.id,
        variantId: isMongoId(variant.id) ? variant.id : undefined,
        quantity: 1,
        gstType: "cgst_sgst",
      })
      .then(({ pricing }) => {
        if (!active || !pricing) return;
        setServerBreakup({
          metalValue: Math.round(pricing.metalValue ?? localBreakup.metalValue),
          makingCharges: Math.round(pricing.makingCharges ?? localBreakup.makingCharges),
          gst: Math.round(
            pricing.gst ??
              ((pricing.cgst ?? 0) + (pricing.sgst ?? 0) + (pricing.igst ?? 0) ||
                localBreakup.gst)
          ),
          finalPrice: Math.round(
            pricing.finalPrice ?? pricing.total ?? localBreakup.finalPrice
          ),
          netWeightGrams: pricing.netWeightGrams ?? localBreakup.netWeightGrams,
        });
      })
      .catch(() => {
        if (active) setServerBreakup(null);
      });
    return () => {
      active = false;
    };
  }, [product.id, variant.id, localBreakup]);

  const breakup = serverBreakup ?? localBreakup;

  return (
    <div className="container-luxury py-8">
      {/* Breadcrumb */}
      <nav className="mb-6 text-xs text-[#141414]/45">
        <Link href="/" className="hover:text-[#B89758]">Home</Link>
        <span className="mx-2">/</span>
        <Link href={`/collection/${product.category}`} className="hover:text-[#B89758]">
          {product.categoryLabel}
        </Link>
        <span className="mx-2">/</span>
        <span className="text-[#141414]/70">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        {/* Gallery */}
        <ProductGallery images={product.images} alt={product.name} />

        {/* Details */}
        <div>
          <div className="flex flex-wrap items-center gap-2">
            {product.isBestSeller && <Badge tone="gold">Best Seller</Badge>}
            {product.isBridal && <Badge tone="dark">Bridal</Badge>}
            {product.isNew && <Badge tone="light">New Arrival</Badge>}
          </div>

          <h1 className="heading-serif mt-4 text-4xl font-medium text-[#141414] sm:text-5xl">
            {product.name}
          </h1>
          <p className="mt-2 text-sm text-[#141414]/55">{product.subtitle}</p>

          <div className="mt-4 flex items-center gap-3 text-sm">
            <span className="flex items-center gap-1 text-[#B89758]">
              ★ {product.rating}
            </span>
            <span className="text-[#141414]/40">({product.reviewCount} reviews)</span>
            <span className="h-3 w-px bg-[#141414]/15" />
            <span className="text-[11px] uppercase tracking-wider text-[#141414]/50">
              {product.bisHallmark}
            </span>
          </div>

          <p className="mt-5 text-[15px] leading-relaxed text-[#141414]/70">
            {product.description}
          </p>

          {/* Price */}
          <div className="mt-6 flex items-baseline gap-3">
            <span className="heading-serif text-3xl font-semibold text-[#141414]">
              {formatINR(breakup.finalPrice)}
            </span>
            {product.compareAtPrice && (
              <span className="text-sm text-[#141414]/40 line-through">
                {formatINR(product.compareAtPrice)}
              </span>
            )}
          </div>
          <p className="mt-1 text-xs text-[#141414]/45">
            Inclusive of all taxes · 3% GST shown in breakup
          </p>

          {/* Purity selector */}
          <div className="mt-8">
            <PuritySelector
              variants={product.variants}
              selectedId={variantId}
              onSelect={setVariantId}
            />
          </div>

          {/* Actions */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <AddToBagButton
              size="lg"
              item={{
                productId: product.id,
                productSlug: product.slug,
                variantId: variant.id,
                name: product.name,
                variantLabel: label,
                image: product.images[0],
                unitPrice: breakup.finalPrice,
              }}
            />
            <Button
              variant="outline"
              size="lg"
              fullWidth
              onClick={() => toggleWishlist(product.id)}
            >
              {liked ? "♥ In Wishlist" : "♡ Wishlist"}
            </Button>
          </div>

          {/* Price breakup accordion */}
          <div className="mt-8">
            <PriceBreakupAccordion breakup={breakup} variantLabel={label} />
          </div>

          {/* Trust row */}
          <ul className="mt-8 grid grid-cols-2 gap-3 text-xs text-[#141414]/65">
            {[
              "BIS 916 Hallmarked",
              "Lifetime Exchange",
              "Insured Free Shipping",
              "15-day Easy Returns",
            ].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#B89758" strokeWidth="2">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                {t}
              </li>
            ))}
          </ul>

          {/* Gemstones / occasion */}
          {(product.gemstones?.length || product.occasion?.length) && (
            <div className="mt-8 space-y-3 border-t border-[#141414]/10 pt-6 text-sm">
              {product.gemstones?.length ? (
                <p>
                  <span className="text-[#141414]/50">Gemstones: </span>
                  <span className="text-[#141414]">{product.gemstones.join(", ")}</span>
                </p>
              ) : null}
              {product.occasion?.length ? (
                <p>
                  <span className="text-[#141414]/50">Occasion: </span>
                  <span className="text-[#141414]">{product.occasion.join(", ")}</span>
                </p>
              ) : null}
            </div>
          )}
        </div>
      </div>

      <ProductReviews
        productId={product.id}
        initialRating={product.rating}
        initialCount={product.reviewCount}
      />
    </div>
  );
}