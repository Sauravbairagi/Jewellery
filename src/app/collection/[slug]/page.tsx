// src/app/collection/[slug]/page.tsx
import { Suspense } from "react";
// import { getProductsByCategory, categories } from "@/data/products"; // Hardcoded fallback disabled — loaded strictly from backend
import CollectionClient from "./CollectionClient";

async function CollectionContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const label = slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  return (
    <>
      <header className="mb-7">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B89758]">
          Collection
        </p>
        <h1 className="heading-serif mt-1.5 text-4xl font-medium sm:text-5xl">
          {label}
        </h1>
        <p className="mt-2 max-w-lg text-sm text-[#141414]/60">
          Discover curated BIS-hallmarked jewellery pieces.
        </p>
      </header>

      <CollectionClient activeCategory={slug} />
    </>
  );
}

export default function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="container-luxury py-8">
      <Suspense
        fallback={
          <div className="py-12 text-sm text-[#141414]/50">Loading collection…</div>
        }
      >
        <CollectionContent params={params} />
      </Suspense>
    </div>
  );
}
