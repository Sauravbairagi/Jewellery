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

  const NUMERALS = ["I", "II", "III"];

  return (
    <section className="relative overflow-hidden bg-[#141414] py-20 text-[#FAF8F5] md:py-24">
      <div className="container-luxury">
        <div className="mb-14 text-center">
          <div className="flex items-center justify-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-[#B89758]/60" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#B89758]">
              The Bridal Edit
            </p>
            <span aria-hidden="true" className="h-px w-8 bg-[#B89758]/60" />
          </div>
          <h2 className="heading-serif mt-3 text-4xl font-medium sm:text-5xl">
            For the most <span className="italic text-[#e5cfa1]">cherished</span> day
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-[#FAF8F5]/60">
            Handcrafted bridal ensembles in 22K gold with kundan, polki and
            certified diamonds — made to become heirlooms.
          </p>
        </div>

        {/* Staggered Royal Triptych with spotlight hover dimming — zero text on images */}
        <div className="group/triptych grid items-start gap-10 md:grid-cols-3 md:gap-8 lg:gap-12">
          {bridal.map((p, idx) => {
            const isCenter = idx === 1;
            return (
              <Link
                key={p.id}
                href={`/product/${p.slug}`}
                className={`group flex flex-col items-center text-center transition-opacity duration-500 group-hover/triptych:opacity-55 hover:!opacity-100 ${
                  isCenter ? "md:-mt-4" : "md:mt-12"
                }`}
              >
                {/* Numeral ornament above piece */}
                <span className="heading-serif mb-3 text-xs tracking-[0.32em] text-[#B89758]/80 transition-colors group-hover:text-[#e5cfa1]">
                  {NUMERALS[idx] || idx + 1}
                </span>

                {/* Framed image with offset gold ghost border */}
                <div className="relative w-full">
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 rounded-sm border border-[#B89758]/30 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isCenter
                        ? "translate-x-2.5 translate-y-2.5 group-hover:translate-x-3.5 group-hover:translate-y-3.5"
                        : "-translate-x-2 translate-y-2 group-hover:-translate-x-3 group-hover:translate-y-3"
                    }`}
                  />
                  <div
                    className={`relative w-full overflow-hidden rounded-sm bg-[#24211d] img-zoom ${
                      isCenter ? "aspect-[3/3.9]" : "aspect-[4/4.6]"
                    }`}
                  >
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
                  </div>
                </div>

                {/* Airy caption below image */}
                <div className="mt-7 flex w-full flex-col items-center px-2">
                  <span
                    aria-hidden="true"
                    className="mb-3 h-px w-10 bg-gradient-to-r from-transparent via-[#B89758] to-transparent transition-all duration-500 group-hover:w-20"
                  />
                  <h3 className="heading-serif text-2xl font-medium leading-snug text-[#FAF8F5] transition-colors group-hover:text-[#e5cfa1]">
                    {p.name}
                  </h3>
                  <p className="mt-1.5 text-[11px] uppercase tracking-[0.2em] text-[#FAF8F5]/50">
                    {p.subtitle}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <Link href="/collection/bridal">
            <Button variant="gold" size="lg">Explore Bridal Sets</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
