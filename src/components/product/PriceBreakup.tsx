// src/components/product/PriceBreakup.tsx
import Link from "next/link";
import type { PriceBreakup } from "@/types/jewellery";
import { formatINR, formatWeight } from "@/lib/formatters";

export default function PriceBreakupAccordion({
  breakup,
  variantLabel,
}: {
  breakup: PriceBreakup;
  variantLabel: string;
}) {
  return (
    <details className="group rounded-xl border border-[#141414]/12 bg-white/60 open:shadow-sm" open>
      <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3.5">
        <span className="text-sm font-semibold text-[#141414]">
          Transparent Price Breakup
        </span>
        <svg
          className="transition-transform group-open:rotate-180"
          width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </summary>

      <dl className="space-y-2 border-t border-[#141414]/8 px-4 py-4 text-sm">
        <div className="flex justify-between">
          <dt className="text-[#141414]/60">Variant</dt>
          <dd className="font-medium text-[#141414]">{variantLabel}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-[#141414]/60">Net weight</dt>
          <dd className="text-[#141414]">{formatWeight(breakup.netWeightGrams)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-[#141414]/60">Base price (metal / stones)</dt>
          <dd className="font-medium text-[#141414]">{formatINR(breakup.metalValue)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-[#141414]/60">Making charges (at checkout)</dt>
          <dd className="text-[#141414]">+{formatINR(breakup.makingCharges)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-[#141414]/60">GST (3%, at checkout)</dt>
          <dd className="text-[#141414]">+{formatINR(breakup.gst)}</dd>
        </div>
        <div className="flex justify-between border-t border-[#141414]/10 pt-3 text-base font-semibold">
          <dt>Total at Checkout</dt>
          <dd className="text-[#B89758]">{formatINR(breakup.finalPrice)}</dd>
        </div>
        <div className="pt-1 text-right">
          <Link href="/rates" className="text-[11px] font-medium text-[#B89758] hover:underline">
            View live metal rates →
          </Link>
        </div>
      </dl>
    </details>
  );
}