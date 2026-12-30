// src/components/home/TrustBadges.tsx
"use client";

import { useEffect, useMemo, useState } from "react";
import { useStorefrontCms } from "@/lib/api/useStorefrontCms";

const ICON_PATHS: Record<string, string> = {
  "shield-check":
    "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10ZM9 12l2 2 4-4",
  shield:
    "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z",
  "badge-check":
    "M12 2 14.5 4.5 18 4l1 3.5L22 10l-1.5 3 1 3.5-3 1.5-1 3.5-3.5-.5L12 23l-2.5-2-3.5.5-1-3.5L2 16.5l1-3.5L1.5 10l3-2.5L5.5 4l3.5.5L12 2Zm-3 10 2 2 4-4",
  "check-circle":
    "M22 11.08V12a10 10 0 1 1-5.93-9.14M22 4 12 14.01l-3-3",
  award:
    "M12 15a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm-3.79-.89L7 23l5-3 5 3-1.21-8.89",
  diamond: "M6 3h12l4 6-10 12L2 9l4-6Z",
  gem: "M6 3h12l4 6-10 12L2 9l4-6ZM11 3 8 9l4 12 4-12-3-6M2 9h20",
  sparkles:
    "M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3Z",
  truck:
    "M1 3h15v13H1zM16 8h4l3 3v5h-7V8ZM5.5 19a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM18.5 19a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
  package:
    "M16.5 9.4 7.5 4.21M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16ZM3.27 6.96 12 12.01l8.73-5.05M12 22.08V12",
  shipping: "M3 7h18v10H3zM3 7l9 6 9-6",
  "refresh-cw":
    "M4 12a8 8 0 0 1 14-5m2-3v6h-6M20 12a8 8 0 0 1-14 5m-2 3v-6h6",
  repeat:
    "M4 12a8 8 0 0 1 14-5m2-3v6h-6M20 12a8 8 0 0 1-14 5m-2 3v-6h6",
  "rotate-ccw": "M3 12a9 9 0 1 0 3-6.7L3 8m0 0V3m0 5h5",
  undo: "M3 12a9 9 0 1 0 3-6.7L3 8m0 0V3m0 5h5",
  receipt:
    "M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2",
  "file-text":
    "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Zm0 0v6h6M8 13h8M8 17h6",
  percent:
    "M19 5 5 19M6.5 9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM17.5 20a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
  lock: "M5 11h14v10H5zM7 11V7a5 5 0 0 1 10 0v4",
};

const DEFAULT_TRUST_ICON = ICON_PATHS["shield-check"];

function resolveTrustIcon(icon?: string, title?: string): string {
  const raw = icon?.trim() || "";
  // Valid SVG path data always starts with M/m followed by coordinates
  if (/^[Mm]\s*-?\d/.test(raw)) {
    return raw;
  }

  const normalized = raw.toLowerCase().replace(/[\s_]+/g, "-");
  if (normalized && ICON_PATHS[normalized]) {
    return ICON_PATHS[normalized];
  }

  // Fallback by title keywords so every card shows a meaningful icon
  const t = (title || "").toLowerCase();
  if (t.includes("ship") || t.includes("deliver") || t.includes("transit")) {
    return ICON_PATHS.truck;
  }
  if (t.includes("diamond") || t.includes("igi") || t.includes("gem")) {
    return ICON_PATHS.gem;
  }
  if (t.includes("gst") || t.includes("bill") || t.includes("tax") || t.includes("invoice")) {
    return ICON_PATHS.receipt;
  }
  if (t.includes("return") || t.includes("refund")) {
    return ICON_PATHS["rotate-ccw"];
  }
  if (t.includes("exchange") || t.includes("buyback")) {
    return ICON_PATHS["refresh-cw"];
  }
  if (t.includes("hallmark") || t.includes("bis") || t.includes("huid")) {
    return ICON_PATHS["shield-check"];
  }

  return DEFAULT_TRUST_ICON;
}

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
      icon: resolveTrustIcon(i.icon, i.title),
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
