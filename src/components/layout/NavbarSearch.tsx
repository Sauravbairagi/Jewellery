// src/components/layout/NavbarSearch.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
// import { products } from "@/data/products"; // Hardcoded fallback disabled — loaded strictly from backend
import { formatINR } from "@/lib/formatters";
import { productsApi } from "@/lib/api/services";
import { mapApiProduct } from "@/lib/api/adapters";
import { estimateBasePriceFromRates, useLiveRates } from "@/lib/api/useLiveRates";
import type { Product } from "@/types/jewellery";

interface NavbarSearchProps {
  autoFocus?: boolean;
  onNavigate?: () => void;
  className?: string;
  dropdownPosition?: "bottom" | "top";
}

export default function NavbarSearch({
  autoFocus = false,
  onNavigate,
  className = "",
  dropdownPosition = "bottom",
}: NavbarSearchProps) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [remoteResults, setRemoteResults] = useState<Product[]>([]);
  const [searching, setSearching] = useState(false);
  const liveRates = useLiveRates();
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  // Debounced live backend search (GET /products?q=...)
  useEffect(() => {
    const term = query.trim();
    if (term.length < 2) {
      Promise.resolve().then(() => {
        setRemoteResults([]);
        setSearching(false);
      });
      return;
    }

    let active = true;
    const timer = setTimeout(() => {
      setSearching(true);
      productsApi
        .list({ q: term, limit: 6 })
        .then((res) => {
          if (!active) return;
          setRemoteResults((res.products || []).map(mapApiProduct));
        })
        .catch(() => {
          if (active) setRemoteResults([]);
        })
        .finally(() => {
          if (active) setSearching(false);
        });
    }, 250);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [query]);

  const results = remoteResults;
  const showDropdown = open && query.trim().length > 0;

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <div className="flex h-9 w-full items-center gap-2 rounded-full border border-[#141414]/15 bg-white/85 px-3.5 transition-colors focus-within:border-[#B89758] focus-within:bg-white">
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          className="shrink-0 text-[#141414]/50"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input
          ref={inputRef}
          autoFocus={autoFocus}
          type="text"
          value={query}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              setOpen(false);
              inputRef.current?.blur();
            }
          }}
          placeholder="Search jewellery…"
          aria-label="Search jewellery"
          className="w-full min-w-0 bg-transparent text-[13px] text-[#141414] outline-none placeholder:text-[#141414]/45"
        />
        {query && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => {
              setQuery("");
              setRemoteResults([]);
              inputRef.current?.focus();
            }}
            className="shrink-0 text-[#141414]/40 transition-colors hover:text-[#141414]"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        )}
      </div>

      {showDropdown && (
        <div
          className={`absolute right-0 z-50 w-80 max-w-[calc(100vw-2rem)] animate-[fadeIn_150ms_ease-out] overflow-hidden rounded-2xl border border-[#141414]/10 bg-white shadow-xl sm:w-96 ${
            dropdownPosition === "top"
              ? "bottom-full left-0 right-0 mb-2.5 w-full max-w-none"
              : "top-full mt-2.5"
          }`}
        >
          {query.trim().length < 2 ? (
            <p className="px-4 py-5 text-center text-xs text-[#141414]/50">
              Type at least 2 characters to search…
            </p>
          ) : searching ? (
            <p className="px-4 py-5 text-center text-xs text-[#141414]/50">
              Searching…
            </p>
          ) : results.length === 0 ? (
            <p className="px-4 py-6 text-center text-xs text-[#141414]/50">
              No pieces found for “{query.trim()}”.
            </p>
          ) : (
            <ul className="max-h-96 divide-y divide-[#141414]/6 overflow-y-auto">
              {results.map((p) => {
                const price = estimateBasePriceFromRates(p, liveRates);
                return (
                  <li key={p.id}>
                    <Link
                      href={`/product/${p.slug}`}
                      onClick={() => {
                        setOpen(false);
                        setQuery("");
                        setRemoteResults([]);
                        onNavigate?.();
                      }}
                      className="flex items-center gap-3 px-3.5 py-2.5 transition-colors hover:bg-[#FAF8F5]"
                    >
                      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-[#efe9df]">
                        {p.images[0] ? (
                          <Image
                            src={p.images[0]}
                            alt={p.name}
                            fill
                            unoptimized={p.images[0].startsWith("data:")}
                            sizes="48px"
                            className="object-cover"
                          />
                        ) : null}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-[#141414]">
                          {p.name}
                        </p>
                        <p className="truncate text-[11px] text-[#141414]/50">
                          {p.categoryLabel} · {p.subtitle}
                        </p>
                      </div>
                      <span className="shrink-0 text-xs font-semibold text-[#B89758]">
                        {price > 0 ? formatINR(price) : "—"}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
