// src/components/layout/TrustBar.tsx
"use client";

import { useStorefrontCms } from "@/lib/api/useStorefrontCms";

const DEFAULT_ITEMS = [
  "BIS 916 Hallmarked Gold",
  "100% Certified Diamonds",
  "Lifetime Exchange",
  "Insured Free Shipping",
];

export default function TrustBar() {
  const cms = useStorefrontCms();
  const cmsAnnouncements = cms?.announcements
    ?.filter((i) => i.isActive !== false && i.title)
    .map((i) => i.title);
  const items =
    cmsAnnouncements && cmsAnnouncements.length > 0 ? cmsAnnouncements : DEFAULT_ITEMS;

  return (
    <div className="w-full overflow-hidden bg-[#141414] text-[#FAF8F5]">
      {/* Desktop (lg+): static centered row */}
      <div className="container-luxury hidden h-9 items-center justify-center gap-10 text-[11px] font-medium uppercase tracking-[0.18em] lg:flex">
        {items.map((item, idx) => (
          <span key={`${item}-${idx}`} className="whitespace-nowrap opacity-90">
            {item}
          </span>
        ))}
      </div>

      {/* Mobile & Tablet (< lg): non-interactive seamless auto-sliding marquee */}
      <div
        aria-label="Store highlights"
        className="pointer-events-none flex h-9 select-none items-center overflow-hidden touch-none text-[10px] font-medium uppercase tracking-[0.18em] sm:text-[11px] lg:hidden"
      >
        <div className="trust-marquee-track flex w-max shrink-0 items-center">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              aria-hidden={dup === 1 ? true : undefined}
              className="flex shrink-0 items-center gap-8 pr-8 sm:gap-10 sm:pr-10"
            >
              {items.map((item, idx) => (
                <span key={`${dup}-${item}-${idx}`} className="whitespace-nowrap opacity-90">
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
