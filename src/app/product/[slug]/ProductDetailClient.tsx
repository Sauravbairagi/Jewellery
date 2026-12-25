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
import ProductCard from "@/components/product/ProductCard";
import ProductReviews from "@/components/product/ProductReviews";
import { computePriceBreakup, getProductsByCategory } from "@/data/products";
import { pricingApi, productsApi, shippingApi } from "@/lib/api/services";
import { mapApiProduct } from "@/lib/api/adapters";
import { formatINR, variantLabel } from "@/lib/formatters";
import { isMongoId, useStore } from "@/lib/store";
import type { ApiShippingCheck } from "@/lib/api/types";
import type { PriceBreakup, Product } from "@/types/jewellery";

export default function ProductDetailClient({ product }: { product: Product }) {
  const [variantId, setVariantId] = useState(product.variants[0].id);
  const { wishlist, toggleWishlist } = useStore();
  const liked = wishlist.includes(product.id);

  const variant = product.variants.find((v) => v.id === variantId)!;
  const localBreakup = useMemo(() => computePriceBreakup(variant), [variant]);
  const [serverBreakup, setServerBreakup] = useState<PriceBreakup | null>(null);
  const label = variantLabel(variant.metal, variant.purity, variant.netWeightGrams);

  // Pincode serviceability check (GET /shipping/check)
  const [pincode, setPincode] = useState("");
  const [pinBusy, setPinBusy] = useState(false);
  const [pinResult, setPinResult] = useState<ApiShippingCheck | null>(null);
  const [pinMsg, setPinMsg] = useState("");

  // Related products (GET /products/:slug/related with local fallback)
  const fallbackRelated = useMemo(
    () =>
      getProductsByCategory(product.category)
        .filter((p) => p.id !== product.id)
        .slice(0, 4),
    [product.category, product.id]
  );
  const [related, setRelated] = useState<Product[]>(fallbackRelated);

  useEffect(() => {
    let active = true;
    productsApi
      .getRelated(product.slug)
      .then((res) => {
        if (!active) return;
        const mapped = (res.products || []).map(mapApiProduct);
        if (mapped.length > 0) setRelated(mapped.slice(0, 4));
      })
      .catch(() => {
        // Keep local category-matched related products
      });
    return () => {
      active = false;
    };
  }, [product.slug]);

  const checkPincode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pincode.length !== 6) {
      setPinMsg("Please enter a valid 6-digit Indian pincode.");
      setPinResult(null);
      return;
    }
    setPinBusy(true);
    setPinMsg("");
    try {
      const res = await shippingApi.check(pincode);
      setPinResult(res);
      setPinMsg(
        res.message ||
          (res.serviceable === false || res.available === false
            ? "Delivery not available at this pincode yet."
            : `Insured delivery available in ${res.estimatedDays || res.edd || "3–5 business days"}.`)
      );
    } catch {
      setPinResult(null);
      setPinMsg("Could not verify right now. Free insured shipping applies across India.");
    } finally {
      setPinBusy(false);
    }
  };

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

          {/* Pincode delivery check */}
          <form
            onSubmit={checkPincode}
            className="mt-6 rounded-xl border border-[#141414]/10 bg-white/70 p-4"
          >
            <label className="text-[11px] font-semibold uppercase tracking-widest text-[#141414]/60">
              Check Delivery Availability
            </label>
            <div className="mt-2 flex gap-2">
              <input
                value={pincode}
                onChange={(e) => setPincode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                placeholder="Enter 6-digit pincode"
                className="h-9 flex-1 rounded-full border border-[#141414]/15 bg-white px-4 text-xs outline-none focus:border-[#B89758]"
              />
              <Button type="submit" size="sm" variant="outline" disabled={pinBusy}>
                {pinBusy ? "…" : "Check"}
              </Button>
            </div>
            {pinMsg && (
              <p
                className={`mt-2 text-xs font-medium ${
                  pinResult?.serviceable === false || pinResult?.available === false
                    ? "text-red-600"
                    : "text-emerald-700"
                }`}
              >
                {pinMsg}
              </p>
            )}
          </form>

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

      {related.length > 0 && (
        <section className="mt-16 border-t border-[#141414]/10 pt-12" aria-label="Related jewellery">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B89758]">
                Pair It With
              </p>
              <h2 className="heading-serif mt-1.5 text-3xl font-medium">
                You May Also Like
              </h2>
            </div>
            <Link
              href={`/collection/${product.category}`}
              className="text-sm font-medium text-[#B89758] hover:underline"
            >
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 lg:gap-x-6">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}