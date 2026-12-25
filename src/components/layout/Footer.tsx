// src/components/layout/Footer.tsx
import Link from "next/link";
import FooterSocialLinks from "@/components/layout/FooterSocialLinks";
import { categories } from "@/data/products";

export default function Footer() {
  return (
    <footer className="below-fold mt-24 border-t border-[#141414]/10 bg-[#141414] text-[#FAF8F5]">
      <div className="container-luxury grid gap-10 py-14 md:grid-cols-4 md:py-16">
        <div>
          <h3 className="heading-serif text-2xl font-semibold tracking-[0.12em]">AURELIA</h3>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#FAF8F5]/70">
            Heirloom Indian jewellery, crafted with certified diamonds and BIS 916
            hallmarked gold. Transparent pricing, always.
          </p>

          <FooterSocialLinks />
        </div>

        <div className="grid grid-cols-2 gap-8 md:col-span-3 md:grid-cols-3 md:gap-10">
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B89758]">
              Collections
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF8F5]/80">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link href={`/collection/${c.slug}`} className="hover:text-[#B89758]">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-8 md:contents">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B89758]">
                Support
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-[#FAF8F5]/80">
                <li>Lifetime Exchange</li>
                <li>Insured Free Shipping</li>
                <li>Hallmark & Certification</li>
                <li>
                  <Link href="/contact" className="hover:text-[#B89758]">
                    Book a Virtual Appointment
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-[#B89758]">
                    Contact: care@aurelia.in
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B89758]">
                Assurance
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-[#FAF8F5]/80">
                <li>
                  <Link href="/rates" className="hover:text-[#B89758]">
                    Live Metal Rates
                  </Link>
                </li>
                <li>BIS 916 Hallmarked</li>
                <li>IGI Certified Diamonds</li>
                <li>3% GST billed transparently</li>
                <li>15-day easy returns</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-[#FAF8F5]/10 py-5">
        <div className="container-luxury flex flex-col items-center justify-between gap-2 text-xs text-[#FAF8F5]/60 sm:flex-row">
          <span>© 2026 Aurelia Jewels Pvt. Ltd. All rights reserved.</span>
          <span>Made in India · GSTIN 27AAACA1234A1Z5</span>
        </div>
      </div>
    </footer>
  );
}