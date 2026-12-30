// src/components/home/HeroSection.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Button from "@/components/ui/Button";
import { useStorefrontCms } from "@/lib/api/useStorefrontCms";

interface HeroSlide {
  id: string;
  eyebrow: string;
  titleLine1: string;
  titleHighlight: string;
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  /** Full-width 1920×820 banner used on tablet/desktop (md+). */
  image: string;
  /** Crisp portrait/square image shown cleanly above text on mobile (< md). */
  mobileImage: string;
  mobileObjectPos?: string;
  imageAlt: string;
}

/* Hardcoded fallback disabled — loaded strictly from backend CMS (GET /cms/storefront)
const HERO_SLIDES: HeroSlide[] = [
  {
    id: "bridal-edit",
    eyebrow: "The Bridal Edit · 2026",
    titleLine1: "Heirlooms,",
    titleHighlight: "reimagined",
    description:
      "BIS 916 hallmarked gold, IGI-certified diamonds and handcrafted Indian artistry — with transparent, live metal pricing on every piece.",
    primaryCta: { label: "Shop Bridal Sets", href: "/collection/bridal-sets" },
    secondaryCta: { label: "Explore Earrings", href: "/collection/earrings" },
    image: "/images/hero-banners/hero-1-bride.jpg",
    mobileImage: "/images/hero/bridal-hero.jpg",
    mobileObjectPos: "object-top",
    imageAlt: "Bridal Indian jewellery in 22K gold",
  },
  {
    id: "kundan-heritage",
    eyebrow: "Jaipur Jadau Craft",
    titleLine1: "Royalty,",
    titleHighlight: "handcrafted",
    description:
      "Intricate peacock motifs, uncut kundan stones and freshwater pearl drops — forged by master karigars in BIS-hallmarked 22K yellow gold.",
    primaryCta: { label: "Shop Necklaces", href: "/collection/necklaces" },
    secondaryCta: { label: "View Choker", href: "/product/kundan-peacock-choker" },
    image: "/images/hero-banners/hero-2-kundan.jpg",
    mobileImage: "/images/products/kundan-choker-1.jpg",
    imageAlt: "Handcrafted 22K gold Kundan Peacock Choker necklace",
  },
  {
    id: "diamond-solitaires",
    eyebrow: "IGI-Certified Diamonds",
    titleLine1: "Forever,",
    titleHighlight: "in brilliance",
    description:
      "Conflict-free solitaires, delicate pavé halos and timeless eternity bands crafted in 18K yellow gold, rose gold and solid Platinum 950.",
    primaryCta: { label: "Shop Rings", href: "/collection/rings" },
    secondaryCta: { label: "View Solitaire", href: "/product/solitaire-halo-ring" },
    image: "/images/hero-banners/hero-3-solitaire.jpg",
    mobileImage: "/images/products/solitaire-ring-1.jpg",
    imageAlt: "18K gold Solitaire Halo diamond ring",
  },
  {
    id: "temple-gold",
    eyebrow: "Festive Heritage · 10% Off",
    titleLine1: "Tradition,",
    titleHighlight: "refined",
    description:
      "Sculpted temple jhumkas and antique nakshi bangles adorned with deep ruby, emerald and gold bead artistry. Use code FESTIVE10.",
    primaryCta: { label: "Shop Earrings", href: "/collection/earrings" },
    secondaryCta: { label: "Explore Bangles", href: "/collection/bangles-bracelets" },
    image: "/images/hero-banners/hero-4-jhumka.jpg",
    mobileImage: "/images/products/jhumka-1.jpg",
    imageAlt: "22K gold South Indian temple jhumka earrings",
  },
  {
    id: "royal-trousseau",
    eyebrow: "The Royal Trousseau · 15% Off",
    titleLine1: "Adorned for",
    titleHighlight: "a lifetime",
    description:
      "Complete wedding ensembles uniting layered rani haars, matching jhumkas and maang tikkas — insured delivery with code WEDDING15.",
    primaryCta: { label: "Explore Bridal Sets", href: "/collection/bridal-sets" },
    secondaryCta: { label: "View Royal Set", href: "/product/royal-bridal-set" },
    image: "/images/hero-banners/hero-5-bridal.jpg",
    mobileImage: "/images/products/bridal-set-2.jpg",
    imageAlt: "Complete royal 22K gold bridal jewellery set",
  },
];
*/

const AUTO_INTERVAL_MS = 4500;

export default function HeroSection() {
  const cms = useStorefrontCms();
  const slides = useMemo<HeroSlide[]>(() => {
    const items = cms?.["hero-banners"]?.filter((i) => i.isActive !== false && i.imageUrl);
    if (!items || items.length === 0) return [];
    return items.map((item) => ({
      id: item._id,
      eyebrow: item.badge || item.subtitle || "Featured",
      titleLine1: item.title,
      titleHighlight:
        (item.metadata?.highlightWord as string) ||
        (item.metadata?.highlight as string) ||
        item.subtitle ||
        "",
      description: item.description || "",
      primaryCta: {
        label: item.ctaText || "Explore Collection",
        href: item.linkUrl || "#",
      },
      secondaryCta: {
        label:
          (item.metadata?.secondaryCtaLabel as string) ||
          (item.metadata?.secondaryCtaText as string) ||
          "View All",
        href:
          (item.metadata?.secondaryCtaLink as string) ||
          (item.metadata?.secondaryLinkUrl as string) ||
          item.linkUrl ||
          "#",
      },
      image: item.imageUrl!,
      mobileImage: (item.metadata?.mobileImageUrl as string) || item.imageUrl!,
      mobileObjectPos: item.metadata?.mobileImageUrl
        ? "object-center"
        : "object-right",
      imageAlt: item.title,
    }));
  }, [cms]);

  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const count = slides.length;
  const safeActive = count > 0 ? active % count : 0;

  const goTo = useCallback(
    (idx: number) => setActive(((idx % count) + count) % count),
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
      aria-label="Featured collections carousel"
      className="group relative w-full overflow-hidden bg-[#ede5d8]"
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
      {/* Full-width sliding track */}
      <div
        className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ transform: `translateX(-${safeActive * 100}%)` }}
      >
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className="relative min-w-full bg-[#ede5d8] text-[#141414]"
          >
            {/* MOBILE (< md): Crisp unobstructed photo on top + editorial copy cleanly below */}
            <div className="md:hidden">
              <div className="relative h-[320px] w-full overflow-hidden bg-[#e5dccd] sm:h-[380px]">
                <Image
                  src={slide.mobileImage}
                  alt={slide.imageAlt}
                  fill
                  unoptimized={slide.mobileImage.startsWith("data:")}
                  priority={index === 0}
                  decoding="async"
                  sizes="(max-width: 767px) 100vw, 1px"
                  className={`object-cover ${slide.mobileObjectPos ?? "object-center"}`}
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#ede5d8] to-transparent" />
              </div>

              <div className="px-5 pb-14 pt-3 text-center">
                <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#B89758]">
                  {slide.eyebrow}
                </p>

                {index === 0 ? (
                  <h1 className="heading-serif text-4xl font-medium leading-[1.06] sm:text-5xl">
                    {slide.titleLine1}{" "}
                    <span className="italic text-[#B89758]">{slide.titleHighlight}</span>.
                  </h1>
                ) : (
                  <h2 className="heading-serif text-4xl font-medium leading-[1.06] sm:text-5xl">
                    {slide.titleLine1}{" "}
                    <span className="italic text-[#B89758]">{slide.titleHighlight}</span>.
                  </h2>
                )}

                <p className="mx-auto mt-3 max-w-sm text-[13px] leading-relaxed text-[#141414]/70">
                  {slide.description}
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                  <Link href={slide.primaryCta.href}>
                    <Button variant="primary" size="md">
                      {slide.primaryCta.label}
                    </Button>
                  </Link>
                  <Link href={slide.secondaryCta.href}>
                    <Button variant="outline" size="md" className="bg-white/50">
                      {slide.secondaryCta.label}
                    </Button>
                  </Link>
                </div>
              </div>
            </div>

            {/* DESKTOP/TABLET (md+): Full-width wide background banner */}
            <div className="relative hidden h-[520px] w-full md:block lg:h-[600px]">
              <Image
                src={slide.image}
                alt={slide.imageAlt}
                fill
                unoptimized={slide.image.startsWith("data:")}
                priority={false}
                loading={index === 0 ? "eager" : "lazy"}
                decoding="async"
                sizes="(min-width: 768px) 100vw, 1px"
                className="object-cover object-right"
              />

              <div className="absolute inset-0 w-3/5 bg-gradient-to-r from-[#ede5d8]/95 via-[#ede5d8]/75 to-transparent" />

              <div className="container-luxury relative z-10 flex h-full items-center">
                <div className="max-w-xl py-10">
                  <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B89758]">
                    {slide.eyebrow}
                  </p>

                  {index === 0 ? (
                    <h1 className="heading-serif text-5xl font-medium leading-[1.04] lg:text-7xl">
                      {slide.titleLine1} <br />
                      <span className="italic text-[#B89758]">{slide.titleHighlight}</span>.
                    </h1>
                  ) : (
                    <h2 className="heading-serif text-5xl font-medium leading-[1.04] lg:text-7xl">
                      {slide.titleLine1} <br />
                      <span className="italic text-[#B89758]">{slide.titleHighlight}</span>.
                    </h2>
                  )}

                  <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#141414]/75">
                    {slide.description}
                  </p>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <Link href={slide.primaryCta.href}>
                      <Button variant="primary" size="lg">
                        {slide.primaryCta.label}
                      </Button>
                    </Link>
                    <Link href={slide.secondaryCta.href}>
                      <Button
                        variant="outline"
                        size="lg"
                        className="bg-white/45 backdrop-blur-[2px]"
                      >
                        {slide.secondaryCta.label}
                      </Button>
                    </Link>
                  </div>

                  <dl className="mt-8 flex gap-8 border-t border-[#141414]/15 pt-5">
                    {[
                      ["916", "BIS Hallmarked"],
                      ["IGI", "Certified Diamonds"],
                      ["3%", "Transparent GST"],
                    ].map(([k, v]) => (
                      <div key={k}>
                        <dt className="heading-serif text-2xl font-semibold">{k}</dt>
                        <dd className="mt-0.5 text-[11px] uppercase tracking-wider text-[#141414]/60">
                          {v}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Prev / Next Arrows (desktop only so they never cover mobile text) */}
      <button
        type="button"
        onClick={prev}
        aria-label="Previous hero banner"
        className="absolute left-5 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#141414]/15 bg-white/85 text-[#141414] shadow-sm backdrop-blur-sm transition-all hover:bg-white md:flex md:opacity-0 md:group-hover:opacity-100"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="m15 18-6-6 6-6" />
        </svg>
      </button>

      <button
        type="button"
        onClick={next}
        aria-label="Next hero banner"
        className="absolute right-5 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#141414]/15 bg-white/85 text-[#141414] shadow-sm backdrop-blur-sm transition-all hover:bg-white md:flex md:opacity-0 md:group-hover:opacity-100"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="m9 18 6-6-6-6" />
        </svg>
      </button>

      {/* Bottom Indicator Bar */}
      {/* <div className="pointer-events-none absolute inset-x-0 bottom-4 z-20">
        <div className="container-luxury flex items-center justify-center gap-3 md:justify-between">
          <div className="pointer-events-auto flex items-center gap-2 rounded-full border border-[#141414]/10 bg-white/80 px-3 py-1.5 backdrop-blur-sm">
            {slides.map((s, i) => {
              const isActive = i === active;
              return (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`Show hero banner ${i + 1}: ${s.eyebrow}`}
                  onClick={() => goTo(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    isActive ? "w-7 bg-[#B89758]" : "w-1.5 bg-[#141414]/25 hover:bg-[#141414]/50"
                  }`}
                />
              );
            })}
          </div>

          <span className="hidden rounded-full border border-[#141414]/10 bg-white/75 px-3 py-1 text-[11px] font-medium tracking-widest text-[#141414]/80 backdrop-blur-sm md:inline-block">
            {String(active + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
          </span>
        </div>
      </div> */}
    </section>
  );
}
