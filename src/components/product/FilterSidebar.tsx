// src/components/product/FilterSidebar.tsx
"use client";

import Link from "next/link";
import { useState } from "react";
// import { categories } from "@/data/products"; // Hardcoded fallback disabled — loaded strictly from backend
import { useLiveCategories } from "@/lib/api/useLiveCategories";

const METALS = ["Yellow Gold", "Rose Gold", "Platinum", "Sterling Silver"];
const PURITIES = ["22K", "18K", "950", "925"];
const OCCASIONS = ["Wedding", "Festive", "Daily", "Office", "Engagement", "Party", "Anniversary"];

export const DEFAULT_FILTERS: FilterState = {
  metals: [],
  purities: [],
  occasions: [],
  maxPrice: 2500000,
};

export interface FilterState {
  metals: string[];
  purities: string[];
  occasions: string[];
  maxPrice: number;
}

export default function FilterSidebar({
  value,
  onChange,
  activeCategory,
}: {
  value: FilterState;
  onChange: (v: FilterState) => void;
  activeCategory?: string;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { categories } = useLiveCategories();

  const toggle = (key: "metals" | "purities" | "occasions", item: string) => {
    const list = value[key];
    const next = list.includes(item) ? list.filter((x) => x !== item) : [...list, item];
    onChange({ ...value, [key]: next });
  };

  const hasFilters =
    value.metals.length > 0 ||
    value.purities.length > 0 ||
    value.occasions.length > 0 ||
    value.maxPrice < 2500000;

  const clearAll = () => onChange({ ...DEFAULT_FILTERS });

  const body = (
    <div className="rounded-2xl border border-[#141414]/10 bg-white p-5 shadow-xs">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#141414]/8 pb-3.5">
        <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#141414]">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#B89758"
            strokeWidth="1.8"
            strokeLinecap="round"
          >
            <path d="M4 6h16M7 12h10M10 18h4" />
          </svg>
          Filters
        </span>
        <button
          type="button"
          onClick={clearAll}
          disabled={!hasFilters}
          className="text-[11px] font-semibold uppercase tracking-wider text-[#B89758] transition-opacity hover:opacity-75 disabled:cursor-default disabled:opacity-35"
        >
          Clear All
        </button>
      </div>

      {/* Purity pills */}
      <div className="border-b border-[#141414]/8 py-4">
        <h4 className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#141414]/75">
          Purity
        </h4>
        <div className="grid grid-cols-4 gap-1.5">
          {PURITIES.map((p) => {
            const active = value.purities.includes(p);
            return (
              <button
                key={p}
                type="button"
                onClick={() => toggle("purities", p)}
                className={`rounded-lg border py-1.5 text-center text-xs font-medium transition-colors ${
                  active
                    ? "border-[#141414] bg-[#141414] text-[#FAF8F5]"
                    : "border-[#141414]/15 text-[#141414]/75 hover:border-[#B89758]"
                }`}
              >
                {p}
              </button>
            );
          })}
        </div>
      </div>

      {/* Max Price */}
      <div className="border-b border-[#141414]/8 py-4">
        <div className="mb-2 flex items-center justify-between">
          <h4 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#141414]/75">
            Max Price
          </h4>
          <span className="text-xs font-semibold text-[#B89758]">
            ₹{value.maxPrice.toLocaleString("en-IN")}
          </span>
        </div>
        <input
          type="range"
          min={5000}
          max={2500000}
          step={5000}
          value={value.maxPrice}
          onChange={(e) => onChange({ ...value, maxPrice: Number(e.target.value) })}
          className="w-full accent-[#B89758]"
        />
      </div>

      {/* Accordion: Metal */}
      <details className="group border-b border-[#141414]/8 py-3" open>
        <summary className="flex cursor-pointer list-none items-center justify-between py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#141414]/75">
          <span>Metal</span>
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            className="transition-transform group-open:rotate-180"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </summary>
        <ul className="mt-2.5 space-y-2 pb-1">
          {METALS.map((m) => (
            <li key={m}>
              <label className="flex cursor-pointer items-center gap-2.5 text-[13px]">
                <input
                  type="checkbox"
                  checked={value.metals.includes(m)}
                  onChange={() => toggle("metals", m)}
                  className="h-3.5 w-3.5 rounded border-[#141414]/30 accent-[#B89758]"
                />
                <span className="text-[#141414]/80">{m}</span>
              </label>
            </li>
          ))}
        </ul>
      </details>

      {/* Accordion: Category switcher */}
      <details className="group border-b border-[#141414]/8 py-3">
        <summary className="flex cursor-pointer list-none items-center justify-between py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#141414]/75">
          <span>Collection</span>
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            className="transition-transform group-open:rotate-180"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </summary>
        <ul className="mt-2 space-y-1 pb-1">
          {categories.map((c) => {
            const active = activeCategory === c.slug;
            return (
              <li key={c.slug}>
                <Link
                  href={`/collection/${c.slug}`}
                  className={`block rounded-lg px-2.5 py-1.5 text-[13px] transition-colors ${
                    active
                      ? "bg-[#FAF8F5] font-semibold text-[#B89758]"
                      : "text-[#141414]/75 hover:bg-[#FAF8F5] hover:text-[#141414]"
                  }`}
                >
                  {c.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </details>

      {/* Accordion: Occasion */}
      <details className="group pt-3">
        <summary className="flex cursor-pointer list-none items-center justify-between py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#141414]/75">
          <span>Occasion</span>
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            className="transition-transform group-open:rotate-180"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </summary>
        <ul className="mt-2.5 space-y-2 pb-1">
          {OCCASIONS.map((o) => (
            <li key={o}>
              <label className="flex cursor-pointer items-center gap-2.5 text-[13px]">
                <input
                  type="checkbox"
                  checked={value.occasions.includes(o)}
                  onChange={() => toggle("occasions", o)}
                  className="h-3.5 w-3.5 rounded border-[#141414]/30 accent-[#B89758]"
                />
                <span className="text-[#141414]/80">{o}</span>
              </label>
            </li>
          ))}
        </ul>
      </details>
    </div>
  );

  return (
    <>
      {/* Mobile toggle */}
      <div className="mb-4 flex items-center justify-between lg:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen((o) => !o)}
          className="inline-flex items-center gap-2 rounded-full border border-[#141414]/20 bg-white px-4 py-2 text-sm font-medium"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#B89758" strokeWidth="1.8">
            <path d="M4 6h16M7 12h10M10 18h4" />
          </svg>
          Filters
          {hasFilters && (
            <span className="h-2 w-2 rounded-full bg-[#B89758]" />
          )}
        </button>
      </div>

      {/* Desktop sticky sidebar (stays fixed while only products scroll) */}
      <aside className="hidden w-64 shrink-0 lg:sticky lg:top-[84px] lg:block lg:self-start lg:max-h-[calc(100vh-100px)] lg:overflow-y-auto">
        {body}
      </aside>

      {/* Mobile collapsible panel */}
      {mobileOpen && <div className="mb-6 lg:hidden">{body}</div>}
    </>
  );
}
