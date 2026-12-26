// src/components/home/BestSellers.tsx
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
// import { products } from "@/data/products"; // Hardcoded fallback disabled — loaded strictly from backend
import { productsApi } from "@/lib/api/services";
import { mapApiProduct } from "@/lib/api/adapters";
import ProductCard from "@/components/product/ProductCard";
import type { Product } from "@/types/jewellery";

// const FALLBACK_BEST = products.filter((p) => p.isBestSeller).slice(0, 4);

export default function BestSellers() {
  const [best, setBest] = useState<Product[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    productsApi
      .list({ isBestSeller: true, limit: 4 })
      .then((res) => {
        if (!active) return;
        const mapped = (res.products || []).map(mapApiProduct);
        setBest(mapped.slice(0, 4));
      })
      .catch(() => {
        if (active) setBest([]);
      })
      .finally(() => {
        if (active) setLoaded(true);
      });
    return () => {
      active = false;
    };
  }, []);

  if (!loaded || best.length === 0) {
    return null;
  }

  return (
    <section className="container-luxury py-16">
      <div className="mb-10 flex items-end justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B89758]">
            Most loved
          </p>
          <h2 className="heading-serif mt-2 text-4xl font-medium">Best sellers</h2>
        </div>
        <Link href="/collection/necklaces" className="text-sm font-medium text-[#B89758] hover:underline">
          View all →
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 lg:gap-x-6">
        {best.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
