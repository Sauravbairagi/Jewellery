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
    <div className="bg-[#141414] text-[#FAF8F5]">
      <div className="container-luxury flex h-9 items-center justify-center gap-6 overflow-hidden text-[10px] font-medium uppercase tracking-[0.18em] sm:gap-10 sm:text-[11px]">
        {items.map((item) => (
          <span key={item} className="whitespace-nowrap opacity-90">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
