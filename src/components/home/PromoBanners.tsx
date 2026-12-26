// src/components/home/PromoBanners.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Button from "@/components/ui/Button";
import { useStorefrontCms } from "@/lib/api/useStorefrontCms";

interface BannerSlide {
  id: string;
  eyebrow: string;
  title: string;
  highlight: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  promoChip?: string;
  image: string;
  mobileImage: string;
  imageAlt: string;
}

/* Hardcoded fallback disabled — loaded strictly from backend CMS (GET /cms/storefront)
const SLIDES: BannerSlide[] = [
  {
    id: "bridal-edit",
    eyebrow: "The Royal Bridal Edit",
    title: "Crafted for",
    highlight: "forever",
    subtitle:
      "Heirloom 22K gold kundan ensembles, polki rani haars, and emerald drops handcrafted by master karigars.",
    ctaLabel: "Shop Bridal Sets",
    ctaHref: "/collection/bridal-sets",
    promoChip: "Code: WEDDING15 · 15% Off",
    image: "/images/banners/bridal-banner.jpg",
    mobileImage: "/images/products/bridal-set-1.jpg",
    imageAlt: "Royal 22K gold kundan bridal jewellery set",
  },
  {
    id: "everyday-solitaires",
    eyebrow: "IGI-Certified Diamonds",
    title: "Everyday",
    highlight: "brilliance",
    subtitle:
      "Minimalist solitaire rings and continuous rose gold tennis bracelets engineered for quiet, modern luxury.",
    ctaLabel: "Explore Rings",
    ctaHref: "/collection/rings",
    promoChip: "Transparent 3% GST Billing",
    image: "/images/banners/solitaire-banner.jpg",
    mobileImage: "/images/products/solitaire-ring-1.jpg",
    imageAlt: "Diamond solitaire ring on ivory travertine",
  },
  {
    id: "festive-gold",
    eyebrow: "Festive Heritage",
    title: "Timeless",
    highlight: "gold jhumkas",
    subtitle:
      "Temple-carved 22K yellow gold earrings and nakshi bangles finished with ruby, emerald, and pearl accents.",
    ctaLabel: "Shop Earrings",
    ctaHref: "/collection/earrings",
    promoChip: "Code: FESTIVE10 · 10% Off",
    image: "/images/banners/festive-banner.jpg",
    mobileImage: "/images/products/jhumka-1.jpg",
    imageAlt: "Antique 22K gold temple jhumkas",
  },
  {
    id: "modern-mangalsutra",
    eyebrow: "New Arrivals · 2026",
    title: "Modern",
    highlight: "sacred threads",
    subtitle:
      "Lightweight 18K diamond mangalsutras and handcrafted 925 sterling silver pieces made for daily grace.",
    ctaLabel: "View Mangalsutras",
    ctaHref: "/collection/mangalsutras",
    promoChip: "BIS 916 & 925 Hallmarked",
    image: "/images/banners/mangalsutra-banner.jpg",
    mobileImage: "/images/categories/mangalsutra.jpg",
    imageAlt: "Modern gold and diamond mangalsutras styled on ivory silk",
  },
];
*/

const AUTO_INTERVAL_MS = 4000;

export default function PromoBanners() {
  const cms = useStorefrontCms();
  const slides = useMemo<BannerSlide[]>(() => {
    const items = cms?.["promo-banners"]?.filter((i) => i.isActive !== false && i.imageUrl);
    if (!items || items.length === 0) return [];
    return items.map((item) => ({
      id: item._id,
      eyebrow: item.subtitle || "Featured",
      title: item.title,
      highlight:
        (item.metadata?.highlightWord as string) ||
        (item.metadata?.highlight as string) ||
        "",
      subtitle: item.description || "",
      ctaLabel: item.ctaText || "Shop Now",
      ctaHref: item.linkUrl || "/collection/necklaces",
      promoChip: item.badge,
      image: item.imageUrl!,
      mobileImage: (item.metadata?.mobileImageUrl as string) || item.imageUrl!,
      imageAlt: item.title,
    }));
  }, [cms]);

  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const count = slides.length;
  const safeActive = count > 0 ? active % count : 0;

  const goTo = useCallback(
    (index: number) => {
      setActive(((index % count) + count) % count);
    },
    [count]
  );

  const next = useCallback(() => goTo(safeActive + 1), [safeActive, goTo]);
  const prev = useCallback(() => goTo(safeActive - 1), [safeActive, goTo]);

  useEffect(() => {
    if (paused || count <= 1) return;
    const timer = setInterval(() => {
      setActive((curr) => (curr + 1) % count);
    }, AUTO_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [paused, count]);

  const onTouchStart = (e: React.TouchEvent) => {
    setPaused(true);
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    const start = touchStartX.current;
    touchStartX.current = null;
    if (start !== null) {
      const delta = start - e.changedTouches[0].clientX;
      if (delta > 50) next();
      else if (delta < -50) prev();
    }
    setPaused(false);
  };

  if (count === 0) {
    return null;
  }

  return (
    <section
      className="container-luxury py-6 md:py-10"
      aria-label="Featured promotions"
    >
      <div
        className="group relative overflow-hidden rounded-[1.75rem] border border-[#141414]/8 bg-[#ece5d8] shadow-sm sm:rounded-[2rem]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        onTouchCancel={() => setPaused(false)}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") next();
          if (e.key === "ArrowLeft") prev();
        }}
      >
        {/* Sliding track */}
        <div
          className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: `translateX(-${safeActive * 100}%)` }}
        >
          {slides.map((slide) => (
            <div
              key={slide.id}
              className="relative min-w-full bg-[#ece5d8] text-[#141414]"
            >
              {/* MOBILE (< md): Clean photo top + crisp copy bottom */}
              <div className="md:hidden">
                <div className="relative h-[220px] w-full overflow-hidden bg-[#e5dccd]">
                  <Image
                    src={slide.mobileImage}
                    alt={slide.imageAlt}
                    fill
                    unoptimized={slide.mobileImage.startsWith("data:")}
                    loading="lazy"
                    decoding="async"
                    sizes="(max-width: 767px) 100vw, 1px"
                    className="object-cover"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#ece5d8] to-transparent" />
                </div>

                <div className="px-5 pb-12 pt-3 text-center">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#B89758]">
                    {slide.eyebrow}
                  </p>
                  {slide.promoChip && (
                    <span className="mt-1.5 inline-block rounded-full border border-[#B89758]/40 bg-white/80 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#8a6d33]">
                      {slide.promoChip}
                    </span>
                  )}
                  <h2 className="heading-serif mt-2.5 text-3xl font-medium leading-[1.08]">
                    {slide.title}{" "}
                    <span className="italic text-[#B89758]">{slide.highlight}</span>
                  </h2>
                  <p className="mx-auto mt-2.5 max-w-sm text-[13px] leading-relaxed text-[#141414]/70">
                    {slide.subtitle}
                  </p>
                  <div className="mt-5">
                    <Link href={slide.ctaHref}>
                      <Button variant="primary" size="md">
                        {slide.ctaLabel} →
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>

              {/* DESKTOP (md+): Full-width wide campaign banner */}
              <div className="relative hidden h-[420px] w-full md:block lg:h-[440px]">
                <Image
                  src={slide.image}
                  alt={slide.imageAlt}
                  fill
                  unoptimized={slide.image.startsWith("data:")}
                  loading="lazy"
                  decoding="async"
                  sizes="(min-width: 768px) min(100vw, 1280px), 1px"
                  className="object-cover object-right"
                />

                <div className="absolute inset-0 w-1/2 bg-gradient-to-r from-[#ece5d8]/95 via-[#ece5d8]/70 to-transparent" />

                <div className="relative z-10 flex h-full max-w-xl flex-col justify-center px-14 lg:px-16">
                  <div className="mb-3 flex flex-wrap items-center gap-2.5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B89758]">
                      {slide.eyebrow}
                    </p>
                    {slide.promoChip && (
                      <span className="rounded-full border border-[#B89758]/40 bg-white/80 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#8a6d33]">
                        {slide.promoChip}
                      </span>
                    )}
                  </div>

                  <h2 className="heading-serif text-5xl font-medium leading-[1.06] lg:text-6xl">
                    {slide.title}{" "}
                    <span className="italic text-[#B89758]">{slide.highlight}</span>
                  </h2>

                  <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#141414]/75">
                    {slide.subtitle}
                  </p>

                  <div className="mt-7">
                    <Link href={slide.ctaHref}>
                      <Button variant="primary" size="md">
                        {slide.ctaLabel} →
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Left / Right Controls (desktop only) */}
        <button
          type="button"
          onClick={prev}
          aria-label="Previous banner"
          className="absolute left-4 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#141414]/15 bg-white/85 text-[#141414] shadow-sm backdrop-blur-sm transition-all hover:bg-white md:flex md:opacity-0 md:group-hover:opacity-100"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>

        <button
          type="button"
          onClick={next}
          aria-label="Next banner"
          className="absolute right-4 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#141414]/15 bg-white/85 text-[#141414] shadow-sm backdrop-blur-sm transition-all hover:bg-white md:flex md:opacity-0 md:group-hover:opacity-100"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>

        {/* Bottom indicator pills */}
        <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full border border-[#141414]/10 bg-white/80 px-3 py-1.5 backdrop-blur-sm">
          {slides.map((s, i) => {
            const isActive = i === safeActive;
            return (
              <button
                key={s.id}
                type="button"
                aria-label={`Show banner ${i + 1}: ${s.eyebrow}`}
                onClick={() => goTo(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  isActive ? "w-7 bg-[#B89758]" : "w-1.5 bg-[#141414]/25 hover:bg-[#141414]/50"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
