// src/components/product/PuritySelector.tsx
"use client";

import type { MetalVariant } from "@/types/jewellery";
import { formatWeight } from "@/lib/formatters";

interface Props {
  variants: MetalVariant[];
  selectedId: string;
  onSelect: (id: string) => void;
}

export default function PuritySelector({ variants, selectedId, onSelect }: Props) {
  return (
    <div>
      <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#141414]/60">
        Choose metal & purity
      </p>
      <div className="flex flex-wrap gap-2.5">
        {variants.map((v) => {
          const active = v.id === selectedId;
          return (
            <button
              key={v.id}
              onClick={() => onSelect(v.id)}
              className={`rounded-xl border px-4 py-2.5 text-left transition-all ${
                active
                  ? "border-[#B89758] bg-[#B89758]/8"
                  : "border-[#141414]/15 hover:border-[#141414]/40"
              }`}
            >
              <span className="block text-sm font-semibold text-[#141414]">
                {v.purity} {v.metal}
              </span>
              <span className="mt-0.5 block text-[11px] text-[#141414]/50">
                {formatWeight(v.netWeightGrams)}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}