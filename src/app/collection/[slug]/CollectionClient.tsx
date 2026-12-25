// src/app/collection/[slug]/CollectionClient.tsx
"use client";

import { useEffect, useMemo, useState } from "react";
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
  products,
  activeCategory,
}: {
  products: Product[];
  activeCategory: string;
}) {
  const searchParams = useSearchParams();
  const initialOccasion = searchParams.get("occasion");
  const [filters, setFilters] = useState<FilterState>(() => ({
    ...DEFAULT_FILTERS,
    occasions: initialOccasion ? [initialOccasion] : [],
  }));
  const [sortBy, setSortBy] = useState<SortKey>("featured");
  const [remoteProducts, setRemoteProducts] = useState<Product[] | null>(null);

  // Live backend filter & sort (GET /products) with seamless fallback to local catalog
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
        const mapped = (res.products || []).map(mapApiProduct);
        setRemoteProducts(mapped.length > 0 ? mapped : null);
      })
      .catch(() => {
        if (active) setRemoteProducts(null);
      });

    return () => {
      active = false;
    };
  }, [activeCategory, filters, sortBy]);

  const localFiltered = useMemo(() => {
    const matches = products.filter((p) => {
      const priceOk = p.basePrice <= filters.maxPrice;
      const variantMatches = p.variants.some((v) => {
        const metalOk =
          filters.metals.length === 0 || filters.metals.includes(v.metal);
        const purityOk =
          filters.purities.length === 0 || filters.purities.includes(v.purity);
        return metalOk && purityOk;
      });
      const occasionOk =
        filters.occasions.length === 0 ||
        Boolean(p.occasion?.some((o) => filters.occasions.includes(o)));
      return priceOk && variantMatches && occasionOk;
    });

    if (sortBy === "price-asc") {
      return [...matches].sort((a, b) => a.basePrice - b.basePrice);
    }
    if (sortBy === "price-desc") {
      return [...matches].sort((a, b) => b.basePrice - a.basePrice);
    }
    if (sortBy === "rating") {
      return [...matches].sort((a, b) => b.rating - a.rating);
    }
    return matches;
  }, [products, filters, sortBy]);

  const filtered = remoteProducts ?? localFiltered;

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
            Showing <span className="font-medium text-[#141414]">{filtered.length}</span> of{" "}
            {products.length} pieces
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

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#141414]/20 bg-white/50 py-20 text-center">
            <p className="heading-serif text-2xl text-[#141414]/65">
              No pieces match your filters
            </p>
            <p className="mt-2 text-sm text-[#141414]/45">
              Try widening your price range or clicking Clear All.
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
