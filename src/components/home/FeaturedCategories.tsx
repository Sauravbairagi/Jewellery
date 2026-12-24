// src/components/home/FeaturedCategories.tsx
import Image from "next/image";
import Link from "next/link";
import { categories } from "@/data/products";

export default function FeaturedCategories() {
  return (
    <section className="container-luxury py-16">
      <div className="mb-10 flex items-end justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B89758]">
            Shop by category
          </p>
          <h2 className="heading-serif mt-2 text-4xl font-medium">Curated collections</h2>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:gap-6">
        {categories.map((c) => (
          <Link
            key={c.slug}
            href={`/collection/${c.slug}`}
            className="group relative overflow-hidden rounded-2xl bg-[#efe9df] img-zoom"
          >
            <div className="relative aspect-[4/5]">
              <Image
                src={c.image}
                alt={c.label}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 p-4 md:p-5">
                <h3 className="heading-serif text-lg font-semibold text-white md:text-2xl">
                  {c.label}
                </h3>
                <p className="mt-0.5 hidden text-xs text-white/80 sm:block">{c.blurb}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}