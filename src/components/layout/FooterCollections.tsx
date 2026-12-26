// src/components/layout/FooterCollections.tsx
"use client";

import Link from "next/link";
import { useLiveCategories } from "@/lib/api/useLiveCategories";

export default function FooterCollections() {
  const { categories, loading } = useLiveCategories();

  if (loading) {
    return <p className="mt-4 text-xs text-[#FAF8F5]/45">Loading collections…</p>;
  }

  if (categories.length === 0) {
    return <p className="mt-4 text-xs text-[#FAF8F5]/45">No collections yet.</p>;
  }

  return (
    <ul className="mt-4 space-y-2.5 text-sm text-[#FAF8F5]/80">
      {categories.map((c) => (
        <li key={c.slug}>
          <Link href={`/collection/${c.slug}`} className="hover:text-[#B89758]">
            {c.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
