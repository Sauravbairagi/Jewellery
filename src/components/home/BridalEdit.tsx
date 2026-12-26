// src/components/home/BridalEdit.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import Button from "@/components/ui/Button";
// import { products } from "@/data/products"; // Hardcoded fallback disabled — loaded strictly from backend
import { productsApi } from "@/lib/api/services";
import { mapApiProduct } from "@/lib/api/adapters";
import type { Product } from "@/types/jewellery";

// const FALLBACK_BRIDAL = products.filter((p) => p.isBridal).slice(0, 3);

export default function BridalEdit() {
  const [bridal, setBridal] = useState<Product[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    productsApi
      .list({ isBridal: true, limit: 3 })
      .then((res) => {
        if (!active) return;
        const mapped = (res.products || []).map(mapApiProduct);
        setBridal(mapped.slice(0, 3));
      })
      .catch(() => {
        if (active) setBridal([]);
      })
      .finally(() => {
        if (active) setLoaded(true);
      });
    return () => {
      active = false;
    };
  }, []);

  if (!loaded || bridal.length === 0) {
    return null;
  }

  return (
    <section className="bg-[#141414] py-20 text-[#FAF8F5]">
      <div className="container-luxury">
        <div className="mb-12 text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B89758]">
            The Bridal Edit
          </p>
          <h2 className="heading-serif mt-3 text-4xl font-medium sm:text-5xl">
            For the most cherished day
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-[#FAF8F5]/65">
            Handcrafted bridal ensembles in 22K gold with kundan, polki and
            certified diamonds — made to become heirlooms.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {bridal.map((p) => (
            <Link
              key={p.id}
              href={`/product/${p.slug}`}
              className="group relative overflow-hidden rounded-2xl img-zoom"
            >
              <div className="relative aspect-[4/5] bg-[#2a2a2a]">
                {p.images[0] ? (
                  <Image
                    src={p.images[0]}
                    alt={p.name}
                    fill
                    unoptimized={p.images[0].startsWith("data:")}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                ) : null}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-0 p-5">
                  <h3 className="heading-serif text-2xl font-semibold">{p.name}</h3>
                  <p className="mt-1 text-xs text-[#B89758]">{p.subtitle}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link href="/collection/bridal">
            <Button variant="gold" size="lg">Explore Bridal Sets</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
