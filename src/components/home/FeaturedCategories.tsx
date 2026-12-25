// src/components/home/FeaturedCategories.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { categories as fallbackCategories } from "@/data/products";
import { categoriesApi } from "@/lib/api/services";
import { mapApiCategory } from "@/lib/api/adapters";
import type { CategoryInfo } from "@/types/jewellery";

export default function FeaturedCategories() {
  const [items, setItems] = useState<CategoryInfo[]>(fallbackCategories);

  useEffect(() => {
    let active = true;
    categoriesApi
      .list()
      .then((res) => {
        if (!active) return;
        const mapped = (res.categories || [])
          .filter((c) => c.isActive !== false)
          .map(mapApiCategory);
        if (mapped.length > 0) setItems(mapped);
      })
      .catch(() => {
        // Keep local categories when backend is offline
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="container-luxury py-12 md:py-14">
      <div className="mb-8 text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B89758]">
          Curated Collections
        </p>
        <h2 className="heading-serif mt-1.5 text-3xl font-medium sm:text-4xl">
          Shop By Category
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
        {items.map((c, i) => (
          <Link
            key={c.slug}
            href={`/collection/${c.slug}`}
            className="group block text-center"
          >
            <div className="relative aspect-[10/11] overflow-hidden rounded-2xl bg-[#efe9df] img-zoom">
              <Image
                src={c.image}
                alt={c.label}
                fill
                loading={i < 6 ? "eager" : "lazy"}
                decoding="async"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 17vw"
                className="object-cover"
              />
            </div>
            <h3 className="mt-3 text-sm font-medium tracking-wide text-[#141414] transition-colors group-hover:text-[#B89758] group-hover:underline group-hover:underline-offset-4">
              {c.label}
            </h3>
          </Link>
        ))}
      </div>
    </section>
  );
}
