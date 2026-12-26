// src/components/home/ShopByOccasion.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";
import { useStorefrontCms } from "@/lib/api/useStorefrontCms";

/* Hardcoded fallback disabled — loaded strictly from backend CMS (GET /cms/storefront)
const OCCASIONS = [
  {
    name: "Wedding",
    subtitle: "Bridal heirlooms",
    href: "/collection/bridal-sets?occasion=Wedding",
    image: "/images/hero/bridal-hero.jpg",
  },
  {
    name: "Festive",
    subtitle: "Gold & kundan",
    href: "/collection/earrings?occasion=Festive",
    image: "/images/products/jhumka-1.jpg",
  },
  {
    name: "Engagement",
    subtitle: "Solitaires & halos",
    href: "/collection/rings?occasion=Engagement",
    image: "/images/products/solitaire-ring-1.jpg",
  },
  {
    name: "Daily Wear",
    subtitle: "Minimalist luxury",
    href: "/collection/mangalsutras?occasion=Daily",
    image: "/images/categories/mangalsutra.jpg",
  },
  {
    name: "Office",
    subtitle: "Subtle sparkle",
    href: "/collection/pendants?occasion=Office",
    image: "/images/products/tennis-bracelet-1.jpg",
  },
  {
    name: "Party",
    subtitle: "Statement drops",
    href: "/collection/necklaces?occasion=Party",
    image: "/images/products/emerald-necklace-1.jpg",
  },
];
*/

export default function ShopByOccasion() {
  const cms = useStorefrontCms();
  const items = useMemo(() => {
    const remote = cms?.occasions?.filter((i) => i.isActive !== false && i.imageUrl);
    if (!remote || remote.length === 0) return [];
    return remote.map((i) => ({
      name: i.title,
      subtitle: i.subtitle || i.description || "",
      href: i.linkUrl || `/collection/bridal?occasion=${encodeURIComponent(i.title)}`,
      image: i.imageUrl!,
    }));
  }, [cms]);

  if (items.length === 0) {
    return null;
  }

  return (
    <section className="container-luxury py-12 md:py-14" aria-label="Shop by occasion">
      <div className="mb-8 flex flex-col items-center text-center sm:flex-row sm:items-end sm:justify-between sm:text-left">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B89758]">
            Styled For Every Moment
          </p>
          <h2 className="heading-serif mt-1.5 text-3xl font-medium sm:text-4xl">
            Shop by Occasion
          </h2>
        </div>
        <Link
          href="/collection/bridal"
          className="mt-2 text-sm font-medium text-[#B89758] hover:underline sm:mt-0"
        >
          Explore all →
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
        {items.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className="group relative overflow-hidden rounded-2xl border border-[#141414]/8 bg-[#efe9df] img-zoom"
          >
            <div className="relative aspect-[4/5]">
              <Image
                src={item.image}
                alt={`${item.name} jewellery`}
                fill
                unoptimized={item.image.startsWith("data:")}
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <h3 className="heading-serif text-xl font-medium text-white sm:text-2xl lg:text-3xl">
                  {item.name}
                </h3>
                <p className="mt-1 text-xs text-[#e5cfa1]">{item.subtitle}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
