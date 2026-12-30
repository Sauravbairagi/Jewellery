// src/app/collection/[slug]/CollectionClient.tsx
"use client";

import { useEffect, useRef, useState } from "react";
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

const SORT_OPTIONS: Array<{ value: SortKey; label: string }> = [
  { value: "featured", label: "Sort: Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];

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
  const [sortOpen, setSortOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement>(null);
  const [remoteProducts, setRemoteProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!sortOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (sortRef.current && !sortRef.current.contains(e.target as Node)) {
        setSortOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSortOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [sortOpen]);

  const activeSortLabel =
    SORT_OPTIONS.find((o) => o.value === sortBy)?.label ?? "Sort: Featured";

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

          <div ref={sortRef} className="relative">
            <button
              type="button"
              aria-label="Sort products"
              aria-haspopup="listbox"
              aria-expanded={sortOpen}
              onClick={() => setSortOpen((open) => !open)}
              className={`flex h-9 items-center gap-2 whitespace-nowrap rounded-full border bg-white px-4 text-xs font-medium text-[#141414] transition-colors ${
                sortOpen
                  ? "border-[#B89758] ring-2 ring-[#B89758]/15"
                  : "border-[#141414]/15 hover:border-[#B89758]/60"
              }`}
            >
              <span>{activeSortLabel}</span>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`text-[#141414]/60 transition-transform duration-200 ${
                  sortOpen ? "rotate-180 text-[#B89758]" : ""
                }`}
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>

            {sortOpen && (
              <ul
                role="listbox"
                aria-label="Sort options"
                className="absolute right-0 z-30 mt-2 w-48 max-w-[calc(100vw-2rem)] origin-top-right animate-[fadeIn_160ms_ease-out] rounded-2xl border border-[#141414]/10 bg-white p-1.5 shadow-[0_12px_32px_rgba(20,20,20,0.12)]"
              >
                {SORT_OPTIONS.map((option) => {
                  const selected = option.value === sortBy;
                  return (
                    <li key={option.value} role="option" aria-selected={selected}>
                      <button
                        type="button"
                        onClick={() => {
                          setSortBy(option.value);
                          setSortOpen(false);
                        }}
                        className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs transition-colors ${
                          selected
                            ? "bg-[#FAF8F5] font-semibold text-[#141414]"
                            : "font-medium text-[#141414]/70 hover:bg-[#FAF8F5]/70 hover:text-[#141414]"
                        }`}
                      >
                        <span>{option.label}</span>
                        {selected && (
                          <svg
                            width="13"
                            height="13"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#B89758"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M20 6 9 17l-5-5" />
                          </svg>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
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
