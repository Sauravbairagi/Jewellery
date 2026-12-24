// src/components/home/FeaturedCategories.tsx
import Image from "next/image";
import Link from "next/link";
import { categories } from "@/data/products";

export default function FeaturedCategories() {
  return (
    <section className="container-luxury py-12 md:py-14">
      <div className="mb-8 text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B89758]">
          Curated Collections
        </p>
        <h2 className="heading-serif mt-1.5 text-3xl font-medium sm:text-4xl">
          Shop By Category
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
        {categories.map((c, i) => (
          <Link
            key={c.slug}
            href={`/collection/${c.slug}`}
            className="group block text-center"
          >
            <div className="relative aspect-[10/11] overflow-hidden rounded-2xl bg-[#efe9df] img-zoom">
              <Image
                src={c.image}
                alt={c.label}
                fill
                loading={i < 6 ? "eager" : "lazy"}
                decoding="async"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 17vw"
                className="object-cover"
              />
            </div>
            <h3 className="mt-3 text-sm font-medium tracking-wide text-[#141414] transition-colors group-hover:text-[#B89758] group-hover:underline group-hover:underline-offset-4">
              {c.label}
            </h3>
          </Link>
        ))}
      </div>
    </section>
  );
}
