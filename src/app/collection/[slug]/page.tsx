// src/app/collection/[slug]/page.tsx
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getProductsByCategory, categories } from "@/data/products";
import CollectionClient from "./CollectionClient";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = categories.find((c) => c.slug === slug);
  if (!category) notFound();

  const items = getProductsByCategory(category.slug);

  return (
    <div className="container-luxury py-8">
      <header className="mb-7">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B89758]">
          Collection
        </p>
        <h1 className="heading-serif mt-1.5 text-4xl font-medium sm:text-5xl">
          {category.label}
        </h1>
        <p className="mt-2 max-w-lg text-sm text-[#141414]/60">{category.blurb}</p>
      </header>

      <Suspense
        fallback={
          <div className="py-12 text-sm text-[#141414]/50">Loading collection…</div>
        }
      >
        <CollectionClient products={items} activeCategory={category.slug} />
      </Suspense>
    </div>
  );
}