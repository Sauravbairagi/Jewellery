// src/app/wishlist/page.tsx
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
// import { products } from "@/data/products"; // Hardcoded fallback disabled — loaded strictly from backend
import { productsApi } from "@/lib/api/services";
import { mapApiProduct } from "@/lib/api/adapters";
import { useStore } from "@/lib/store";
import ProductCard from "@/components/product/ProductCard";
import Button from "@/components/ui/Button";
import type { Product } from "@/types/jewellery";

export default function WishlistPage() {
  const { wishlist } = useStore();
  const [catalog, setCatalog] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    productsApi
      .list({ limit: 50 })
      .then((res) => {
        if (active) setCatalog((res.products || []).map(mapApiProduct));
      })
      .catch(() => {
        if (active) setCatalog([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const saved = catalog.filter((p) => wishlist.includes(p.id));

  return (
    <div className="container-luxury py-12">
      <header className="mb-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B89758]">
          Saved Pieces
        </p>
        <h1 className="heading-serif mt-2 text-4xl font-medium sm:text-5xl">
          Your Wishlist
        </h1>
        <p className="mt-3 max-w-lg text-sm text-[#141414]/60">
          {loading
            ? "Loading your saved pieces…"
            : saved.length > 0
            ? `${saved.length} ${saved.length === 1 ? "piece" : "pieces"} saved for later.`
            : "Curate your favourite heirloom pieces here."}
        </p>
      </header>

      {loading ? (
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="aspect-[4/5] animate-pulse rounded-xl bg-[#efe9df]" />
          ))}
        </div>
      ) : saved.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#141414]/20 py-20 text-center">
          <p className="heading-serif text-2xl text-[#141414]/65">
            Your wishlist is empty
          </p>
          <p className="mt-2 text-sm text-[#141414]/45">
            Tap the heart icon on any piece to save it here.
          </p>
          <Link href="/collection/necklaces" className="mt-6 inline-block">
            <Button variant="gold" size="md">Explore Collections</Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
          {saved.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
