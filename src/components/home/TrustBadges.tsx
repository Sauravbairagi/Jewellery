// src/components/home/TrustBadges.tsx
"use client";

import { useEffect, useMemo, useState } from "react";
import { useStorefrontCms } from "@/lib/api/useStorefrontCms";

const DEFAULT_TRUST_ICON = "M12 2 4 6v6c0 5 3.4 8.7 8 10 4.6-1.3 8-5 8-10V6l-8-4Z";

/* Hardcoded fallback disabled — loaded strictly from backend CMS (GET /cms/storefront)
const BADGES = [
  {
    title: "BIS 916 Hallmarked",
    desc: "Every gold piece independently assayed with a unique HUID.",
    icon: "M12 2 4 6v6c0 5 3.4 8.7 8 10 4.6-1.3 8-5 8-10V6l-8-4Z",
  },
  {
    title: "100% Certified Diamonds",
    desc: "IGI-certified, conflict-free diamonds with full transparency.",
    icon: "M6 3h12l4 6-10 12L2 9l4-6Z",
  },
  {
    title: "Lifetime Exchange",
    desc: "Lifetime exchange on gold at prevailing rates, no questions asked.",
    icon: "M4 12a8 8 0 0 1 14-5m2-3v6h-6M20 12a8 8 0 0 1-14 5m-2 3v-6h6",
  },
  {
    title: "Insured Free Shipping",
    desc: "Fully insured, tamper-proof delivery across India.",
    icon: "M3 7h18v10H3zM3 7l9 6 9-6",
  },
  {
    title: "15-Day Easy Returns",
    desc: "Hassle-free doorstep pickup and 100% refund assurance.",
    icon: "M3 12a9 9 0 1 0 3-6.7L3 8m0 0V3m0 5h5",
  },
  {
    title: "Transparent 3% GST",
    desc: "Live metal weight, making charges, and exact GST shown upfront.",
    icon: "M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2",
  },
];
*/

const SLIDE_INTERVAL_MS = 3200;

export default function TrustBadges() {
  const cms = useStorefrontCms();
  const badges = useMemo(() => {
    const remote = cms?.["trust-cards"]?.filter((i) => i.isActive !== false && i.title);
    if (!remote || remote.length === 0) return [];
    return remote.map((i) => ({
      title: i.title,
      desc: i.description || i.subtitle || "",
      icon: i.icon || DEFAULT_TRUST_ICON,
    }));
  }, [cms]);

  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);
  const count = badges.length;

  useEffect(() => {
    if (paused || count <= 1) return;
    const timer = setInterval(() => {
      setAnimate(true);
      setIndex((curr) => curr + 1);
    }, SLIDE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [paused, count]);

  const handleTransitionEnd = () => {
    if (index >= count) {
      setAnimate(false);
      setIndex(0);
    }
  };

  if (count === 0) {
    return null;
  }

  const items = [...badges, ...badges];

  return (
    <section
      className="container-luxury py-6 md:py-8"
      aria-label="Aurelia assurances"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="overflow-hidden [--trust-step:100%] sm:[--trust-step:50%] lg:[--trust-step:25%]">
        <div
          className={`-mx-2 flex ${
            animate
              ? "transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
              : "transition-none"
          }`}
          style={{
            transform: `translateX(calc(-${index} * var(--trust-step)))`,
          }}
          onTransitionEnd={handleTransitionEnd}
        >
          {items.map((b, i) => (
            <div
              key={`${b.title}-${i}`}
              className="w-full shrink-0 px-2 sm:w-1/2 lg:w-1/4"
            >
              <article className="flex h-full items-center gap-3.5 rounded-xl border border-[#141414]/8 bg-[#f4eee3] px-4 py-4 transition-colors hover:border-[#B89758]/40">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#B89758]/12 text-[#B89758]">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d={b.icon} />
                  </svg>
                </div>
                <div className="min-w-0">
                  <h3 className="truncate text-[13px] font-semibold text-[#141414]">
                    {b.title}
                  </h3>
                  <p className="mt-0.5 line-clamp-2 text-[11.5px] leading-snug text-[#141414]/60">
                    {b.desc}
                  </p>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
