// src/components/home/HeroSection.tsx
import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#FAF8F5]">
      <div className="container-luxury grid items-center gap-10 pt-6 pb-12 md:grid-cols-2 md:pt-8 md:pb-16">
        <div className="relative z-10">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B89758]">
            The Bridal Edit · 2025
          </p>
          <h1 className="heading-serif text-5xl font-medium leading-[1.05] text-[#141414] sm:text-6xl lg:text-7xl">
            Heirlooms, <br />
            <span className="italic text-[#B89758]">reimagined</span>.
          </h1>
          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-[#141414]/65">
            BIS 916 hallmarked gold, IGI-certified diamonds and handcrafted
            Indian artistry — with transparent, live metal pricing on every piece.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/collection/bridal-sets">
              <Button variant="primary" size="lg">Shop Bridal Sets</Button>
            </Link>
            <Link href="/collection/earrings">
              <Button variant="outline" size="lg">Explore Earrings</Button>
            </Link>
          </div>

          <dl className="mt-10 flex gap-8 border-t border-[#141414]/10 pt-6">
            {[
              ["916", "BIS Hallmarked"],
              ["IGI", "Certified Diamonds"],
              ["3%", "Transparent GST"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="heading-serif text-2xl font-semibold text-[#141414]">{k}</dt>
                <dd className="mt-0.5 text-[11px] uppercase tracking-wider text-[#141414]/50">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative">
          <div className="relative aspect-square overflow-hidden rounded-[2rem] bg-[#efe9df] img-zoom">
            <Image
              src="/images/hero/bridal-hero.jpg"
              alt="Bridal Indian jewellery in 22K gold"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-top"
            />
          </div>
          <div className="absolute -bottom-4 -left-4 hidden rounded-2xl bg-white px-5 py-4 shadow-xl sm:block">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-[#B89758]">
              Starting at
            </p>
            <p className="heading-serif text-2xl font-semibold text-[#141414]">₹4,760</p>
            <p className="text-[11px] text-[#141414]/50">925 Silver · 3.8g</p>
          </div>
        </div>
      </div>
    </section>
  );
}