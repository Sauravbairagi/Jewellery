// src/app/collection/[slug]/CollectionClient.tsx
"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "@/components/product/ProductCard";
import FilterSidebar, {
  DEFAULT_FILTERS,
  type FilterState,
} from "@/components/product/FilterSidebar";
import { productsApi } from "@/lib/api/services";
import { mapApiProduct, uiMetalToApi } from "@/lib/api/adapters";
import type { Product } from "@/types/jewellery";

type SortKey = "featured" | "price-asc" | "price-desc" | "rating";

export default function CollectionClient({
  activeCategory,
}: {
  products?: Product[];
  activeCategory: string;
}) {
  const searchParams = useSearchParams();
  const initialOccasion = searchParams.get("occasion");
  const [filters, setFilters] = useState<FilterState>(() => ({
    ...DEFAULT_FILTERS,
    occasions: initialOccasion ? [initialOccasion] : [],
  }));
  const [sortBy, setSortBy] = useState<SortKey>("featured");
  const [remoteProducts, setRemoteProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  // Strictly live backend filter & sort (GET /products)
  useEffect(() => {
    let active = true;
    const apiSort =
      sortBy === "price-asc"
        ? "price_asc"
        : sortBy === "price-desc"
        ? "price_desc"
        : sortBy === "rating"
        ? "rating"
        : "newest";

    Promise.resolve().then(() => {
      if (active) setLoading(true);
    });

    productsApi
      .list({
        category: activeCategory,
        metal: filters.metals.length === 1 ? uiMetalToApi(filters.metals[0]) : undefined,
        purity: filters.purities.length === 1 ? filters.purities[0] : undefined,
        occasion: filters.occasions.length === 1 ? filters.occasions[0] : undefined,
        maxPrice: filters.maxPrice < 2500000 ? filters.maxPrice : undefined,
        sort: apiSort,
        limit: 50,
      })
      .then((res) => {
        if (!active) return;
        setRemoteProducts((res.products || []).map(mapApiProduct));
      })
      .catch(() => {
        if (active) setRemoteProducts([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [activeCategory, filters, sortBy]);

  const filtered = remoteProducts;

  return (
    <div className="flex flex-col gap-7 lg:flex-row lg:items-start">
      <FilterSidebar
        value={filters}
        onChange={setFilters}
        activeCategory={activeCategory}
      />

      <div className="min-w-0 flex-1">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-[#141414]/55">
            {loading ? (
              "Loading pieces…"
            ) : (
              <>
                Showing <span className="font-medium text-[#141414]">{filtered.length}</span>{" "}
                {filtered.length === 1 ? "piece" : "pieces"}
              </>
            )}
          </p>

          <select
            aria-label="Sort products"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortKey)}
            className="h-9 rounded-full border border-[#141414]/15 bg-white px-4 text-xs font-medium text-[#141414] outline-none focus:border-[#B89758]"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:gap-x-5 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="space-y-3">
                <div className="aspect-[4/5] animate-pulse rounded-xl bg-[#efe9df]" />
                <div className="h-4 w-3/4 animate-pulse rounded bg-[#efe9df]" />
                <div className="h-3 w-1/2 animate-pulse rounded bg-[#efe9df]" />
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#141414]/20 bg-white/50 py-20 text-center">
            <p className="heading-serif text-2xl text-[#141414]/65">
              No pieces found in this collection
            </p>
            <p className="mt-2 text-sm text-[#141414]/45">
              Try widening your filters or add active products from the admin panel.
            </p>
            <button
              type="button"
              onClick={() => setFilters({ ...DEFAULT_FILTERS })}
              className="mt-5 rounded-full bg-[#141414] px-5 py-2 text-xs font-semibold uppercase tracking-wider text-[#FAF8F5]"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:gap-x-5 xl:grid-cols-4">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
