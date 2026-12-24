// src/app/wishlist/page.tsx
"use client";

import Link from "next/link";
import { products } from "@/data/products";
import { useStore } from "@/lib/store";
import ProductCard from "@/components/product/ProductCard";
import Button from "@/components/ui/Button";

export default function WishlistPage() {
  const { wishlist } = useStore();
  const saved = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="container-luxury py-12">
      <header className="mb-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B89758]">
          Saved Pieces
        </p>
        <h1 className="heading-serif mt-2 text-4xl font-medium sm:text-5xl">
          Your Wishlist
        </h1>
        <p className="mt-3 max-w-lg text-sm text-[#141414]/60">
          {saved.length > 0
            ? `${saved.length} ${saved.length === 1 ? "piece" : "pieces"} saved for later.`
            : "Curate your favourite heirloom pieces here."}
        </p>
      </header>

      {saved.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#141414]/20 py-20 text-center">
          <p className="heading-serif text-2xl text-[#141414]/65">
            Your wishlist is empty
          </p>
          <p className="mt-2 text-sm text-[#141414]/45">
            Tap the heart icon on any piece to save it here.
          </p>
          <Link href="/collection/necklaces" className="mt-6 inline-block">
            <Button variant="gold" size="md">Explore Collections</Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
          {saved.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
