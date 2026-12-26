// src/app/product/[slug]/ProductLiveLoader.tsx
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { productsApi } from "@/lib/api/services";
import { mapApiProduct } from "@/lib/api/adapters";
import ProductDetailClient from "./ProductDetailClient";
import Button from "@/components/ui/Button";
import type { Product } from "@/types/jewellery";

export default function ProductLiveLoader({
  slug,
  fallback,
}: {
  slug: string;
  fallback?: Product;
}) {
  const [product, setProduct] = useState<Product | null>(fallback ?? null);
  const [loading, setLoading] = useState(!fallback);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    let active = true;
    productsApi
      .getBySlug(slug)
      .then((res) => {
        if (!active || !res.product) return;
        setProduct(mapApiProduct(res.product));
        setMissing(false);
      })
      .catch(() => {
        if (!active) return;
        if (!fallback) setMissing(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug, fallback]);

  if (product) return <ProductDetailClient product={product} />;

  if (loading) {
    return (
      <div className="container-luxury py-20 text-center text-sm text-[#141414]/50">
        Loading piece…
      </div>
    );
  }

  if (missing) {
    return (
      <div className="container-luxury py-20 text-center">
        <h1 className="heading-serif text-4xl font-medium">Piece not found</h1>
        <p className="mt-2 text-sm text-[#141414]/55">
          This item may have been removed or is currently inactive.
        </p>
        <Link href="/" className="mt-6 inline-block">
          <Button variant="primary" size="md">
            Back to Home
          </Button>
        </Link>
      </div>
    );
  }

  return null;
}
