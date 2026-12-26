// src/components/home/FeaturedCategories.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
// import { categories as fallbackCategories } from "@/data/products"; // Hardcoded fallback disabled — loaded from backend
import { useLiveCategories } from "@/lib/api/useLiveCategories";

export default function FeaturedCategories() {
  const { categories: items, loading } = useLiveCategories();

  if (!loading && items.length === 0) {
    return null;
  }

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

      {loading && items.length === 0 ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="space-y-3">
              <div className="aspect-[10/11] animate-pulse rounded-2xl bg-[#efe9df]" />
              <div className="mx-auto h-3.5 w-20 animate-pulse rounded bg-[#efe9df]" />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
          {items.map((c, i) => (
            <Link
              key={c.slug}
              href={`/collection/${c.slug}`}
              className="group block text-center"
            >
              <div className="relative aspect-[10/11] overflow-hidden rounded-2xl bg-[#efe9df] img-zoom">
                {c.image ? (
                  <Image
                    src={c.image}
                    alt={c.label}
                    fill
                    unoptimized={c.image.startsWith("data:")}
                    loading={i < 6 ? "eager" : "lazy"}
                    decoding="async"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 17vw"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center px-3 text-center text-[11px] uppercase tracking-wider text-[#141414]/35">
                    No image
                  </div>
                )}
              </div>
              <h3 className="mt-3 text-sm font-medium tracking-wide text-[#141414] transition-colors group-hover:text-[#B89758] group-hover:underline group-hover:underline-offset-4">
                {c.label}
              </h3>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
