// src/lib/api/useLiveRates.ts
"use client";

import { useEffect, useState } from "react";
import { ratesApi } from "@/lib/api/services";
import { uiMetalToApi } from "@/lib/api/adapters";
import type { ApiPricingBreakup, ApiRate } from "@/lib/api/types";
import type { PriceBreakup, Product } from "@/types/jewellery";

let cachedRates: ApiRate[] | null = null;
let lastRatesFetchedAt = 0;
let inflightRates: Promise<ApiRate[]> | null = null;
const RATES_TTL_MS = 60_000;

export function fetchLiveRates(): Promise<ApiRate[]> {
  if (cachedRates && Date.now() - lastRatesFetchedAt < RATES_TTL_MS) {
    return Promise.resolve(cachedRates);
  }
  if (!inflightRates) {
    inflightRates = ratesApi
      .list()
      .then((res) => {
        const list = Array.isArray(res.rates) ? res.rates : [];
        cachedRates = list;
        lastRatesFetchedAt = Date.now();
        return list;
      })
      .catch(() => cachedRates ?? [])
      .finally(() => {
        inflightRates = null;
      });
  }
  return inflightRates;
}

export function useLiveRates(): ApiRate[] {
  const [rates, setRates] = useState<ApiRate[]>(cachedRates ?? []);

  useEffect(() => {
    let active = true;
    fetchLiveRates().then((list) => {
      if (active) setRates(list);
    });
    return () => {
      active = false;
    };
  }, []);

  return rates;
}

/**
 * Matches a product's primary metal + purity against live backend metal rates
 * and computes the base metal price (excluding making charges & GST).
 */
export function estimateBasePriceFromRates(
  product: Product,
  rates: ApiRate[]
): number {
  if (product.basePrice > 0) return Math.round(product.basePrice);
  const v = product.variants[0];
  if (!v) return 0;
  if (v.ratePerGram > 0) {
    return Math.round(v.netWeightGrams * v.ratePerGram);
  }
  const apiMetal = uiMetalToApi(v.metal);
  const matched =
    rates.find(
      (r) =>
        r.isActive !== false &&
        r.metal === apiMetal &&
        r.purity.toLowerCase() === v.purity.toLowerCase()
    ) ||
    rates.find(
      (r) =>
        r.isActive !== false &&
        (apiMetal === "rose_gold" || apiMetal === "white_gold"
          ? r.metal === "gold"
          : false) &&
        r.purity.toLowerCase() === v.purity.toLowerCase()
    );
  if (!matched) return 0;
  return Math.round(v.netWeightGrams * matched.ratePerGram);
}

/**
 * Normalizes both the live nested backend response (`pricing.breakdown.*`)
 * and any flat pricing response into a flat `PriceBreakup`.
 */
export function parseApiPricingBreakup(
  pricing: ApiPricingBreakup | undefined | null,
  fallback: PriceBreakup
): PriceBreakup {
  if (!pricing) return fallback;
  const bd = pricing.breakdown;
  const qty = pricing.quantity && pricing.quantity > 0 ? pricing.quantity : 1;

  // Live backend sends per-unit metalCost/stoneCost/makingCharges.amount alongside total subtotal/gst/total
  const unitMetal =
    bd?.metalCost !== undefined
      ? bd.metalCost + (bd.stoneCost ?? 0)
      : pricing.metalValue !== undefined
      ? pricing.metalValue + (pricing.stoneValue ?? 0)
      : fallback.metalValue;

  const makingRaw = bd?.makingCharges ?? pricing.makingCharges;
  const unitMaking =
    typeof makingRaw === "number"
      ? makingRaw
      : typeof makingRaw === "object" && makingRaw !== null
      ? makingRaw.amount ?? 0
      : fallback.makingCharges;

  const isPerUnitBreakdown =
    qty > 1 &&
    bd?.unitSubtotal !== undefined &&
    bd?.subtotal !== undefined &&
    Math.abs(bd.subtotal - bd.unitSubtotal * qty) < 0.01;

  const metalCost = isPerUnitBreakdown ? unitMetal * qty : unitMetal;
  const makingCharges = isPerUnitBreakdown ? unitMaking * qty : unitMaking;

  const gstRaw = bd?.gst ?? pricing.gst;
  const gst =
    typeof gstRaw === "number"
      ? gstRaw
      : typeof gstRaw === "object" && gstRaw !== null
      ? gstRaw.totalGst ??
        (gstRaw.cgst ?? 0) + (gstRaw.sgst ?? 0) + (gstRaw.igst ?? 0)
      : (pricing.cgst ?? 0) + (pricing.sgst ?? 0) + (pricing.igst ?? 0) ||
        fallback.gst;

  const finalPrice =
    pricing.finalPrice ??
    pricing.total ??
    Math.round(metalCost + makingCharges + gst);

  return {
    metalValue: Math.round(metalCost),
    makingCharges: Math.round(makingCharges),
    gst: Math.round(gst),
    finalPrice: Math.round(finalPrice),
    netWeightGrams: pricing.netWeightGrams ?? fallback.netWeightGrams,
  };
}
