// src/data/products.ts
import type { CategoryInfo, MetalVariant, PriceBreakup, Product } from "@/types/jewellery";
import { computeGst } from "@/lib/formatters";
import { additionalRawProducts } from "@/data/catalogAdditions";
import { extraCategories, extraRawProducts } from "@/data/extraCategories";

/**
 * Indicative metal rates per gram (INR) — mock data for a frontend prototype.
 * In production these would be fetched from a live rate feed.
 */
const RATES: Record<string, number> = {
  "22K Yellow Gold": 6840,
  "18K Yellow Gold": 5620,
  "18K Rose Gold": 5620,
  "950 Platinum": 3450,
  "925 Sterling Silver": 92,
};

function makeVariant(
  id: string,
  metal: MetalVariant["metal"],
  purity: MetalVariant["purity"],
  weight: number,
  makingPercent: number,
  sku: string,
  makingFlat?: number
): MetalVariant {
  const key = `${purity} ${metal}`;
  return {
    id,
    metal,
    purity,
    netWeightGrams: weight,
    ratePerGram: RATES[key] ?? 0,
    makingChargePercent: makingPercent,
    makingChargeFlat: makingFlat,
    sku,
    inStock: true,
  };
}

export function computePriceBreakup(variant: MetalVariant): PriceBreakup {
  const metalValue = variant.netWeightGrams * variant.ratePerGram;
  const makingCharges =
    variant.makingChargeFlat ?? (metalValue * variant.makingChargePercent) / 100;
  const taxable = metalValue + makingCharges;
  const gst = computeGst(taxable);
  return {
    metalValue: Math.round(metalValue),
    makingCharges: Math.round(makingCharges),
    gst: Math.round(gst),
    finalPrice: Math.round(taxable + gst),
    netWeightGrams: variant.netWeightGrams,
  };
}

function lowestPrice(variants: MetalVariant[]): number {
  return Math.min(...variants.map((v) => computePriceBreakup(v).finalPrice));
}

const rawProducts: Omit<Product, "basePrice">[] = [
  {
    id: "p-001",
    slug: "kundan-peacock-choker",
    name: "Kundan Peacock Choker",
    subtitle: "22K gold with uncut kundan & pearl drops",
    description:
      "An heirloom-inspired choker handcrafted in 22K yellow gold, set with uncut kundan stones and finished with freshwater pearl drops. A statement piece for weddings and festive occasions.",
    category: "necklaces",
    categoryLabel: "Necklaces",
    images: [
      "/images/products/kundan-choker-1.jpg",
      "/images/products/kundan-choker-2.jpg",
      "/images/products/kundan-choker-3.jpg",
    ],
    compareAtPrice: 985000,
    variants: [
      makeVariant("v-001-a", "Yellow Gold", "22K", 42.5, 14, "KPC-22Y-425"),
      makeVariant("v-001-b", "Rose Gold", "18K", 38.0, 12, "KPC-18R-380"),
    ],
    bisHallmark: "HUID: 6XK9A2",
    certifiedDiamonds: false,
    gemstones: ["Uncut Kundan", "Freshwater Pearls"],
    occasion: ["Wedding", "Festive"],
    rating: 4.9,
    reviewCount: 128,
    isBestSeller: true,
    isBridal: true,
    tags: ["Handcrafted", "Heirloom"],
  },
  {
    id: "p-002",
    slug: "solitaire-halo-ring",
    name: "Solitaire Halo Ring",
    subtitle: "18K gold with 0.5ct certified diamond",
    description:
      "A timeless solitaire framed by a delicate halo of pavé diamonds, set in 18K gold. Every diamond is IGI-certified and conflict-free.",
    category: "rings",
    categoryLabel: "Rings",
    images: [
      "/images/products/solitaire-ring-1.jpg",
      "/images/products/solitaire-ring-2.jpg",
    ],
    compareAtPrice: 148000,
    variants: [
      makeVariant("v-002-a", "Yellow Gold", "18K", 3.2, 18, "SHR-18Y-032"),
      makeVariant("v-002-b", "Rose Gold", "18K", 3.1, 18, "SHR-18R-031"),
      makeVariant("v-002-c", "Platinum", "950", 4.0, 16, "SHR-PT-040"),
    ],
    bisHallmark: "HUID: 3M7B1C",
    certifiedDiamonds: true,
    gemstones: ["0.5ct Solitaire", "Pavé Diamonds"],
    occasion: ["Engagement", "Anniversary"],
    rating: 4.8,
    reviewCount: 94,
    isBestSeller: true,
  },
  {
    id: "p-003",
    slug: "temple-jhumka-earrings",
    name: "Temple Jhumka Earrings",
    subtitle: "22K gold with ruby & emerald accents",
    description:
      "Traditional South Indian temple-style jhumkas in 22K gold, adorned with rubies and emeralds. Feather-light construction for all-day comfort.",
    category: "earrings",
    categoryLabel: "Earrings",
    images: [
      "/images/products/jhumka-1.jpg",
      "/images/products/jhumka-2.jpg",
      "/images/products/jhumka-3.jpg",
    ],
    variants: [
      makeVariant("v-003-a", "Yellow Gold", "22K", 18.4, 15, "TJE-22Y-184"),
      makeVariant("v-003-b", "Rose Gold", "18K", 16.0, 13, "TJE-18R-160"),
    ],
    bisHallmark: "HUID: 8Q2D5E",
    gemstones: ["Ruby", "Emerald"],
    occasion: ["Festive", "Wedding"],
    rating: 4.7,
    reviewCount: 211,
    isBestSeller: true,
  },
  {
    id: "p-004",
    slug: "lakshmi-mangalsutra",
    name: "Lakshmi Mangalsutra",
    subtitle: "22K gold with black beads & diamond pendant",
    description:
      "A modern mangalsutra featuring a Lakshmi-motif pendant in 22K gold, strung with traditional black beads and accented with a single diamond.",
    category: "mangalsutras",
    categoryLabel: "Mangalsutras",
    images: [
      "/images/products/mangalsutra-1.jpg",
      "/images/products/mangalsutra-2.jpg",
    ],
    variants: [
      makeVariant("v-004-a", "Yellow Gold", "22K", 12.8, 16, "LM-22Y-128"),
      makeVariant("v-004-b", "Rose Gold", "18K", 11.2, 14, "LM-18R-112"),
    ],
    bisHallmark: "HUID: 1R6F4G",
    certifiedDiamonds: true,
    gemstones: ["Diamond"],
    occasion: ["Daily", "Wedding"],
    rating: 4.9,
    reviewCount: 76,
    isBridal: true,
  },
  {
    id: "p-005",
    slug: "antique-gold-bangle-pair",
    name: "Antique Gold Bangle Pair",
    subtitle: "22K gold, hand-engraved nakshi work",
    description:
      "A pair of wide 22K gold bangles featuring intricate nakshi engraving inspired by royal Rajasthani motifs. Sold as a pair.",
    category: "bangles-bracelets",
    categoryLabel: "Bangles & Bracelets",
    images: [
      "/images/products/bangle-1.jpg",
      "/images/products/bangle-2.jpg",
      "/images/products/bangle-3.jpg",
    ],
    variants: [
      makeVariant("v-005-a", "Yellow Gold", "22K", 28.0, 12, "ABP-22Y-280"),
      makeVariant("v-005-b", "Rose Gold", "18K", 25.0, 11, "ABP-18R-250"),
    ],
    bisHallmark: "HUID: 5T8H7J",
    occasion: ["Festive", "Wedding"],
    rating: 4.6,
    reviewCount: 143,
    isBestSeller: true,
  },
  {
    id: "p-006",
    slug: "diamond-stud-earrings",
    name: "Diamond Stud Earrings",
    subtitle: "18K gold with 0.3ct certified diamonds",
    description:
      "Everyday luxury — classic four-prong diamond studs in 18K gold. Each pair features 0.3ct total weight of IGI-certified diamonds.",
    category: "earrings",
    categoryLabel: "Earrings",
    images: [
      "/images/products/studs-1.jpg",
      "/images/products/studs-2.jpg",
    ],
    compareAtPrice: 89000,
    variants: [
      makeVariant("v-006-a", "Yellow Gold", "18K", 2.0, 20, "DSE-18Y-020"),
      makeVariant("v-006-b", "Rose Gold", "18K", 2.0, 20, "DSE-18R-020"),
      makeVariant("v-006-c", "Platinum", "950", 2.6, 18, "DSE-PT-026"),
    ],
    bisHallmark: "HUID: 9N3K2L",
    certifiedDiamonds: true,
    gemstones: ["0.3ct Diamonds"],
    occasion: ["Daily", "Office"],
    rating: 4.8,
    reviewCount: 187,
    isBestSeller: true,
    isNew: true,
  },
  {
    id: "p-007",
    slug: "royal-bridal-set",
    name: "Royal Bridal Set",
    subtitle: "22K gold necklace, earrings & maang tikka",
    description:
      "A complete bridal ensemble: statement rani haar, matching jhumkas, and a maang tikka, all crafted in 22K gold with kundan and polki detailing.",
    category: "bridal-sets",
    categoryLabel: "Bridal Sets",
    images: [
      "/images/products/bridal-set-1.jpg",
      "/images/products/bridal-set-2.jpg",
      "/images/products/bridal-set-3.jpg",
    ],
    compareAtPrice: 2450000,
    variants: [
      makeVariant("v-007-a", "Yellow Gold", "22K", 96.0, 16, "RBS-22Y-960"),
      makeVariant("v-007-b", "Rose Gold", "18K", 88.0, 14, "RBS-18R-880"),
    ],
    bisHallmark: "HUID: 4V2C9D",
    certifiedDiamonds: true,
    gemstones: ["Kundan", "Polki", "Emeralds"],
    occasion: ["Wedding"],
    rating: 5.0,
    reviewCount: 52,
    isBridal: true,
  },
  {
    id: "p-008",
    slug: "silver-oxidised-bracelet",
    name: "Oxidised Silver Bracelet",
    subtitle: "925 sterling silver, tribal motif",
    description:
      "A bold oxidised sterling silver bracelet with tribal-inspired motifs. A versatile everyday piece that pairs effortlessly with both ethnic and modern outfits.",
    category: "bangles-bracelets",
    categoryLabel: "Bangles & Bracelets",
    images: [
      "/images/products/silver-bracelet-1.jpg",
      "/images/products/silver-bracelet-2.jpg",
    ],
    variants: [
      makeVariant("v-008-a", "Sterling Silver", "925", 38.0, 30, "OSB-925-380"),
    ],
    bisHallmark: "HUID: 2Z7M4N",
    occasion: ["Daily", "Casual"],
    rating: 4.5,
    reviewCount: 320,
    isNew: true,
  },
  {
    id: "p-009",
    slug: "emerald-drop-necklace",
    name: "Emerald Drop Necklace",
    subtitle: "18K gold with Zambian emerald & diamonds",
    description:
      "An elegant drop necklace featuring a faceted Zambian emerald framed by pavé diamonds, suspended from an 18K gold chain.",
    category: "necklaces",
    categoryLabel: "Necklaces",
    images: [
      "/images/products/emerald-necklace-1.jpg",
      "/images/products/emerald-necklace-2.jpg",
    ],
    compareAtPrice: 265000,
    variants: [
      makeVariant("v-009-a", "Yellow Gold", "18K", 6.4, 22, "EDN-18Y-064"),
      makeVariant("v-009-b", "Rose Gold", "18K", 6.2, 22, "EDN-18R-062"),
      makeVariant("v-009-c", "Platinum", "950", 7.0, 20, "EDN-PT-070"),
    ],
    bisHallmark: "HUID: 7L1P3Q",
    certifiedDiamonds: true,
    gemstones: ["Zambian Emerald", "Diamonds"],
    occasion: ["Anniversary", "Party"],
    rating: 4.8,
    reviewCount: 63,
  },
  {
    id: "p-010",
    slug: "rose-gold-tennis-bracelet",
    name: "Rose Gold Tennis Bracelet",
    subtitle: "18K rose gold with 1.2ct diamond line",
    description:
      "A modern classic — a slim tennis bracelet set with a continuous line of round brilliant diamonds in 18K rose gold.",
    category: "bangles-bracelets",
    categoryLabel: "Bangles & Bracelets",
    images: [
      "/images/products/tennis-bracelet-1.jpg",
      "/images/products/tennis-bracelet-2.jpg",
    ],
    variants: [
      makeVariant("v-010-a", "Rose Gold", "18K", 8.6, 20, "RTB-18R-086"),
      makeVariant("v-010-b", "Platinum", "950", 9.4, 18, "RTB-PT-094"),
    ],
    bisHallmark: "HUID: 3C8W5X",
    certifiedDiamonds: true,
    gemstones: ["1.2ct Diamonds"],
    occasion: ["Party", "Anniversary"],
    rating: 4.7,
    reviewCount: 41,
    isNew: true,
  },
];

export const products: Product[] = [
  ...rawProducts,
  ...additionalRawProducts,
  ...extraRawProducts,
].map((p) => ({
  ...p,
  basePrice: lowestPrice(p.variants),
}));

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category);
}

export const categories: CategoryInfo[] = [
  {
    slug: "rings",
    label: "Rings",
    blurb: "Solitaires, halos & everyday bands",
    image: "/images/categories/rings.jpg",
  },
  {
    slug: "necklaces",
    label: "Necklaces",
    blurb: "Chokers, rani haars & drop necklaces",
    image: "/images/categories/necklaces.jpg",
  },
  {
    slug: "earrings",
    label: "Earrings",
    blurb: "Jhumkas, chandbalis & diamond studs",
    image: "/images/categories/earrings.jpg",
  },
  {
    slug: "bangles-bracelets",
    label: "Bangles & Bracelets",
    blurb: "Nakshi bangles & diamond bracelets",
    image: "/images/categories/bangles.jpg",
  },
  {
    slug: "mangalsutras",
    label: "Mangalsutras",
    blurb: "Modern & traditional mangalsutras",
    image: "/images/categories/mangalsutra.jpg",
  },
  {
    slug: "bridal-sets",
    label: "Bridal Sets",
    blurb: "Complete bridal ensembles",
    image: "/images/categories/bridal.jpg",
  },
  ...extraCategories,
];

export const PROMO_CODES: Record<string, { percent: number; label: string }> = {
  FESTIVE10: { percent: 10, label: "Festive 10% off" },
  WEDDING15: { percent: 15, label: "Wedding 15% off" },
};