// src/components/home/StyleReels.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { useStorefrontCms } from "@/lib/api/useStorefrontCms";

interface StyleReel {
  id: string;
  hashtag: string;
  title: string;
  href: string;
  poster: string;
  /** Optional local MP4 path (e.g. "/videos/bridal-reel.mp4"). Plays on hover when provided. */
  videoSrc?: string;
}

/* Hardcoded fallback disabled — loaded strictly from backend CMS (GET /cms/storefront)
const REELS: StyleReel[] = [
  {
    id: "reel-1",
    hashtag: "#BridalGlow",
    title: "Kundan Peacock Choker",
    href: "/product/kundan-peacock-choker",
    poster: "/images/hero/bridal-hero.jpg",
  },
  {
    id: "reel-2",
    hashtag: "#StyleInspo",
    title: "Antique Gold Bangle Pair",
    href: "/product/antique-gold-bangle-pair",
    poster: "/images/products/bangle-1.jpg",
  },
  {
    id: "reel-3",
    hashtag: "#StackItUp",
    title: "Emerald Drop Necklace",
    href: "/product/emerald-drop-necklace",
    poster: "/images/products/emerald-necklace-1.jpg",
  },
  {
    id: "reel-4",
    hashtag: "#MakeBoldMoves",
    title: "Solitaire Halo Ring",
    href: "/product/solitaire-halo-ring",
    poster: "/images/products/solitaire-ring-1.jpg",
  },
  {
    id: "reel-5",
    hashtag: "#StylingTip",
    title: "Temple Jhumka Earrings",
    href: "/product/temple-jhumka-earrings",
    poster: "/images/products/jhumka-1.jpg",
  },
  {
    id: "reel-6",
    hashtag: "#RoyalEdit",
    title: "Royal Bridal Set",
    href: "/product/royal-bridal-set",
    poster: "/images/products/bridal-set-1.jpg",
  },
  {
    id: "reel-7",
    hashtag: "#EverydayLuxe",
    title: "Lakshmi Mangalsutra",
    href: "/product/lakshmi-mangalsutra",
    poster: "/images/products/mangalsutra-1.jpg",
  },
  {
    id: "reel-8",
    hashtag: "#SparkleLine",
    title: "Rose Gold Tennis Bracelet",
    href: "/product/rose-gold-tennis-bracelet",
    poster: "/images/products/tennis-bracelet-1.jpg",
  },
];
*/

function ReelCard({ reel }: { reel: StyleReel }) {
  const [hovered, setHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const handleEnter = () => {
    setHovered(true);
    const v = videoRef.current;
    if (v) {
      v.play().catch(() => {
        // Ignore autoplay promise rejections
      });
    }
  };

  const handleLeave = () => {
    setHovered(false);
    const v = videoRef.current;
    if (v) {
      v.pause();
      v.currentTime = 0;
    }
  };

  return (
    <div className="w-[220px] shrink-0 snap-start sm:w-[240px] lg:w-[252px]">
      {/* Hashtag above card (matching reference layout) */}
      <p className="mb-2.5 px-1 text-[13px] font-medium tracking-wide text-[#141414]/60">
        {reel.hashtag}
      </p>

      <Link
        href={reel.href}
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
        className="group relative block aspect-[3/4] overflow-hidden rounded-2xl border border-[#d9c49a]/55 bg-[#efe9df] shadow-xs transition-shadow hover:shadow-md"
      >
        {reel.videoSrc ? (
          <video
            ref={videoRef}
            src={reel.videoSrc}
            poster={reel.poster}
            muted
            loop
            playsInline
            preload="none"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="relative h-full w-full overflow-hidden">
            {reel.poster ? (
              <Image
                src={reel.poster}
                alt={reel.title}
                fill
                unoptimized={reel.poster.startsWith("data:")}
                sizes="(max-width: 640px) 220px, 252px"
                className={`object-cover ${
                  hovered ? "animate-[reelPan_6s_ease-in-out_infinite_alternate]" : "transition-transform duration-500"
                }`}
              />
            ) : null}
            {hovered && (
              <div className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent animate-[reelShimmer_2.4s_ease-in-out_infinite]" />
            )}
          </div>
        )}

        {/* Top-right play indicator */}
        <div
          className={`absolute right-3 top-3 flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider backdrop-blur-sm transition-all ${
            hovered
              ? "bg-[#B89758] text-white"
              : "bg-black/35 text-white"
          }`}
        >
          {hovered ? (
            <>
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
              Playing
            </>
          ) : (
            <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </div>

        {/* Bottom gradient + title + hover progress bar */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent px-3.5 pb-4 pt-12">
          <p className="truncate text-sm font-medium text-white">{reel.title}</p>
          <p className="mt-0.5 text-[11px] text-white/75">
            {hovered ? "Tap to shop piece →" : "Hover to preview"}
          </p>
        </div>

        {/* Live playback progress bar */}
        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-white/25">
          {hovered && (
            <div className="h-full w-full origin-left bg-[#B89758] animate-[reelProgress_6s_linear_infinite]" />
          )}
        </div>
      </Link>
    </div>
  );
}

export default function StyleReels() {
  const cms = useStorefrontCms();
  const trackRef = useRef<HTMLDivElement | null>(null);

  const reels = useMemo<StyleReel[]>(() => {
    const remote = cms?.["style-stories"]?.filter((i) => i.isActive !== false);
    if (!remote || remote.length === 0) return [];
    return remote.map((i) => ({
      id: i._id,
      hashtag: i.badge || i.subtitle || "#AureliaStyle",
      title: i.title,
      href: i.linkUrl || "/collection/necklaces",
      poster: i.imageUrl || "",
      videoSrc: i.videoUrl || undefined,
    }));
  }, [cms]);

  const scrollTrack = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 520, behavior: "smooth" });
  };

  if (reels.length === 0) {
    return null;
  }

  return (
    <section className="container-luxury py-12 md:py-16" aria-label="Style stories">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B89758]">
            In Motion
          </p>
          <h2 className="heading-serif mt-2 text-4xl font-medium">Style stories</h2>
        </div>

        <div className="hidden items-center gap-2 sm:flex">
          <button
            type="button"
            onClick={() => scrollTrack(-1)}
            aria-label="Scroll stories left"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#141414]/15 bg-white text-[#141414] transition-colors hover:border-[#B89758] hover:text-[#B89758]"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => scrollTrack(1)}
            aria-label="Scroll stories right"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#141414]/15 bg-white text-[#141414] transition-colors hover:border-[#B89758] hover:text-[#B89758]"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>

      {/* Horizontal sliding row */}
      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:[scrollbar-width:auto] sm:[&::-webkit-scrollbar]:block"
      >
        {reels.map((reel) => (
          <ReelCard key={reel.id} reel={reel} />
        ))}
      </div>
    </section>
  );
}
