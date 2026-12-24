// src/components/home/BestSellers.tsx
import Link from "next/link";
import { products } from "@/data/products";
import ProductCard from "@/components/product/ProductCard";

export default function BestSellers() {
  const best = products.filter((p) => p.isBestSeller).slice(0, 4);
  return (
    <section className="container-luxury py-16">
      <div className="mb-10 flex items-end justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B89758]">
            Most loved
          </p>
          <h2 className="heading-serif mt-2 text-4xl font-medium">Best sellers</h2>
        </div>
        <Link href="/collection/necklaces" className="text-sm font-medium text-[#B89758] hover:underline">
          View all →
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 lg:gap-x-6">
        {best.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}