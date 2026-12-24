// src/lib/formatters.ts

const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function formatINR(value: number): string {
  return inrFormatter.format(Math.round(value));
}

export function formatWeight(grams: number): string {
  if (grams >= 1000) {
    return `${(grams / 1000).toFixed(2)} kg`;
  }
  return `${grams.toFixed(grams % 1 === 0 ? 0 : 2)} g`;
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

/** 3% GST on the sum of metal value + making charges */
export function computeGst(taxableValue: number): number {
  return taxableValue * 0.03;
}

export function formatPercent(value: number): string {
  return `${value.toFixed(1)}%`;
}

export function variantLabel(metal: string, purity: string, weight: number): string {
  return `${purity} ${metal} · ${formatWeight(weight)}`;
}