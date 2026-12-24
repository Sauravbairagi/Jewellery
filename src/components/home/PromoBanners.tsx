// src/components/home/PromoBanners.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import Button from "@/components/ui/Button";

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
  imageAlt: string;
  theme: "dark" | "light";
}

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
    imageAlt: "Royal 22K gold kundan bridal jewellery set on dark velvet",
    theme: "dark",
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
    imageAlt: "Diamond solitaire ring and rose gold tennis bracelet on ivory travertine",
    theme: "light",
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
    imageAlt: "Antique 22K gold temple jhumkas and engraved bangles",
    theme: "dark",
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
    imageAlt: "Modern gold and diamond mangalsutras styled on ivory silk",
    theme: "light",
  },
];

const AUTO_INTERVAL_MS = 4500;

export default function PromoBanners() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const count = SLIDES.length;

  const goTo = useCallback(
    (index: number) => {
      setActive(((index % count) + count) % count);
    },
    [count]
  );

  const next = useCallback(() => goTo(active + 1), [active, goTo]);
  const prev = useCallback(() => goTo(active - 1), [active, goTo]);

  useEffect(() => {
    if (paused) return;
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

  return (
    <section
      className="container-luxury py-6 md:py-10"
      aria-label="Featured promotions"
    >
      <div
        className="group relative overflow-hidden rounded-[1.75rem] border border-[#141414]/8 shadow-sm sm:rounded-[2rem]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") next();
          if (e.key === "ArrowLeft") prev();
        }}
      >
        {/* Sliding track */}
        <div
          className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: `translateX(-${active * 100}%)` }}
        >
          {SLIDES.map((slide, i) => {
            const isDark = slide.theme === "dark";
            return (
              <div
                key={slide.id}
                className={`relative min-w-full ${
                  isDark ? "bg-[#141414] text-[#FAF8F5]" : "bg-[#f3ede2] text-[#141414]"
                }`}
              >
                <div className="relative h-[360px] w-full sm:h-[380px] md:h-[420px] lg:h-[440px]">
                  <Image
                    src={slide.image}
                    alt={slide.imageAlt}
                    fill
                    priority={i === 0}
                    sizes="(max-width: 1280px) 100vw, 1280px"
                    className="object-cover object-right"
                  />

                  {/* Gentle mobile scrim; desktop art already fades smoothly on the left */}
                  <div
                    className={`absolute inset-0 md:w-1/2 ${
                      isDark
                        ? "bg-gradient-to-r from-[#141414]/90 via-[#141414]/55 to-transparent"
                        : "bg-gradient-to-r from-[#ece5d8]/92 via-[#ece5d8]/60 to-transparent"
                    }`}
                  />

                  {/* Banner Copy */}
                  <div className="relative z-10 flex h-full max-w-xl flex-col justify-center px-6 py-10 sm:px-10 md:px-14 lg:px-16">
                    <div className="mb-3 flex flex-wrap items-center gap-2.5">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#B89758] sm:text-[11px]">
                        {slide.eyebrow}
                      </p>
                      {slide.promoChip && (
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold tracking-wider ${
                            isDark
                              ? "border-[#B89758]/50 bg-[#B89758]/15 text-[#e5cfa1]"
                              : "border-[#B89758]/40 bg-white/80 text-[#8a6d33]"
                          }`}
                        >
                          {slide.promoChip}
                        </span>
                      )}
                    </div>

                    <h2 className="heading-serif text-4xl font-medium leading-[1.06] sm:text-5xl lg:text-6xl">
                      {slide.title}{" "}
                      <span className="italic text-[#B89758]">{slide.highlight}</span>
                    </h2>

                    <p
                      className={`mt-4 max-w-md text-[13px] leading-relaxed sm:text-[15px] ${
                        isDark ? "text-[#FAF8F5]/75" : "text-[#141414]/70"
                      }`}
                    >
                      {slide.subtitle}
                    </p>

                    <div className="mt-7">
                      <Link href={slide.ctaHref}>
                        <Button
                          variant={isDark ? "gold" : "primary"}
                          size="md"
                        >
                          {slide.ctaLabel} →
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Left / Right Controls */}
        <button
          type="button"
          onClick={prev}
          aria-label="Previous banner"
          className="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/25 text-white backdrop-blur-sm transition-all hover:bg-black/45 sm:left-4 md:opacity-0 md:group-hover:opacity-100"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>

        <button
          type="button"
          onClick={next}
          aria-label="Next banner"
          className="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/25 text-white backdrop-blur-sm transition-all hover:bg-black/45 sm:right-4 md:opacity-0 md:group-hover:opacity-100"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>

        {/* Bottom indicator pills */}
        <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full bg-black/20 px-3 py-1.5 backdrop-blur-sm">
          {SLIDES.map((s, i) => {
            const isActive = i === active;
            return (
              <button
                key={s.id}
                type="button"
                aria-label={`Show banner ${i + 1}: ${s.eyebrow}`}
                onClick={() => goTo(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  isActive ? "w-7 bg-[#B89758]" : "w-1.5 bg-white/60 hover:bg-white"
                }`}
              />
            );
          })}
        </div>

        {/* Slide counter chip (desktop corner) */}
        {/* <div className="pointer-events-none absolute bottom-4 right-5 z-20 hidden rounded-full bg-black/25 px-3 py-1 text-[11px] font-medium tracking-widest text-white/90 backdrop-blur-sm sm:block">
          {String(active + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
        </div> */}
      </div>
    </section>
  );
}
