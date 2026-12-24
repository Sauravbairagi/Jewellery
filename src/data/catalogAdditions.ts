// src/data/catalogAdditions.ts
import type { CategorySlug, MetalType, MetalVariant, Product, Purity } from "@/types/jewellery";

const RATES: Record<string, number> = {
  "22K Yellow Gold": 6840,
  "18K Yellow Gold": 5620,
  "18K Rose Gold": 5620,
  "950 Platinum": 3450,
  "925 Sterling Silver": 92,
};

type VariantSpec = [MetalType, Purity, number, number]; // [metal, purity, weightGrams, makingPercent]

interface SeedItem {
  name: string;
  subtitle: string;
  description: string;
  category: CategorySlug;
  categoryLabel: string;
  images: string[];
  variants: VariantSpec[];
  compareAtMultiplier?: number;
  certifiedDiamonds?: boolean;
  gemstones?: string[];
  occasion?: string[];
  rating: number;
  reviewCount: number;
  isBestSeller?: boolean;
  isBridal?: boolean;
  isNew?: boolean;
  tags?: string[];
}

function slugifyName(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function makeHuid(index: number): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  let n = (index + 17) * 7919;
  for (let i = 0; i < 6; i++) {
    code += chars[n % chars.length];
    n = Math.floor(n / 3) + (i + 5) * 131;
  }
  return `HUID: ${code}`;
}

function purityCode(metal: MetalType, purity: Purity): string {
  if (metal === "Yellow Gold") return `${purity}Y`;
  if (metal === "Rose Gold") return `${purity}R`;
  if (metal === "Platinum") return "PT";
  return "SS";
}

function computeApproxLowest(variants: VariantSpec[]): number {
  return Math.min(
    ...variants.map(([metal, purity, weight, making]) => {
      const rate = RATES[`${purity} ${metal}`] ?? 0;
      const metalValue = weight * rate;
      const makingCharges = (metalValue * making) / 100;
      return Math.round((metalValue + makingCharges) * 1.03);
    })
  );
}

const IMG = {
  ring: ["/images/products/solitaire-ring-1.jpg", "/images/products/solitaire-ring-2.jpg"],
  ringAlt: ["/images/categories/rings.jpg", "/images/products/solitaire-ring-2.jpg"],
  choker: [
    "/images/products/kundan-choker-1.jpg",
    "/images/products/kundan-choker-2.jpg",
    "/images/products/kundan-choker-3.jpg",
  ],
  emerald: [
    "/images/products/emerald-necklace-1.jpg",
    "/images/products/emerald-necklace-2.jpg",
  ],
  jhumka: [
    "/images/products/jhumka-1.jpg",
    "/images/products/jhumka-2.jpg",
    "/images/products/jhumka-3.jpg",
  ],
  studs: ["/images/products/studs-1.jpg", "/images/products/studs-2.jpg"],
  mangalsutra: [
    "/images/products/mangalsutra-1.jpg",
    "/images/products/mangalsutra-2.jpg",
  ],
  mangalsutraCat: [
    "/images/categories/mangalsutra.jpg",
    "/images/products/mangalsutra-2.jpg",
  ],
  bangle: [
    "/images/products/bangle-1.jpg",
    "/images/products/bangle-2.jpg",
    "/images/products/bangle-3.jpg",
  ],
  silver: [
    "/images/products/silver-bracelet-1.jpg",
    "/images/products/silver-bracelet-2.jpg",
  ],
  tennis: [
    "/images/products/tennis-bracelet-1.jpg",
    "/images/products/tennis-bracelet-2.jpg",
  ],
  bridal: [
    "/images/products/bridal-set-1.jpg",
    "/images/products/bridal-set-2.jpg",
    "/images/products/bridal-set-3.jpg",
  ],
  bridalAlt: [
    "/images/categories/bridal.jpg",
    "/images/products/bridal-set-1.jpg",
    "/images/products/bridal-set-3.jpg",
  ],
};

// 80 curated products across all 6 categories (total with original 10 = 90 products, 15 per category).
// Every price band (<15k, 15k-50k, 50k-1.5L, 1.5L-5L, >5L), every metal, and every purity gets >= 15 products.
const seeds: SeedItem[] = [
  // =========================================================================
  // RINGS (+14 => 15 total)
  // =========================================================================
  {
    name: "Silver Lotus Cocktail Ring",
    subtitle: "925 sterling silver with antique floral relief",
    description:
      "A sculptural sterling silver lotus ring finished with subtle oxidised detailing for everyday ethnic elegance.",
    category: "rings",
    categoryLabel: "Rings",
    images: IMG.ring,
    variants: [["Sterling Silver", "925", 18, 28]],
    gemstones: ["Cubic Zirconia"],
    occasion: ["Daily", "Casual"],
    rating: 4.6,
    reviewCount: 84,
    isNew: true,
  },
  {
    name: "Oxidised Mirror Statement Ring",
    subtitle: "925 sterling silver, handcrafted artisan band",
    description:
      "An adjustable heirloom-inspired silver ring set with a luminous mirror inlay and beaded border.",
    category: "rings",
    categoryLabel: "Rings",
    images: IMG.ringAlt,
    variants: [["Sterling Silver", "925", 22, 30]],
    occasion: ["Festive", "Casual"],
    rating: 4.5,
    reviewCount: 61,
  },
  {
    name: "Minimalist Platinum Couple Band",
    subtitle: "Platinum 950 comfort-fit brushed band",
    description:
      "A sleek comfort-fit band milled in solid Platinum 950 with a refined satin finish built for a lifetime of wear.",
    category: "rings",
    categoryLabel: "Rings",
    images: IMG.ring,
    variants: [
      ["Platinum", "950", 3.1, 16],
      ["Rose Gold", "18K", 2.8, 16],
    ],
    occasion: ["Daily", "Anniversary"],
    rating: 4.8,
    reviewCount: 112,
  },
  {
    name: "Classic 18K Stacking Ring",
    subtitle: "18K rose gold delicate beaded band",
    description:
      "Feather-light milgrain gold band designed to stack seamlessly beside solitaires or shine on its own.",
    category: "rings",
    categoryLabel: "Rings",
    images: IMG.ringAlt,
    variants: [
      ["Rose Gold", "18K", 1.8, 15],
      ["Yellow Gold", "18K", 1.9, 15],
    ],
    occasion: ["Daily", "Office"],
    rating: 4.7,
    reviewCount: 73,
    isNew: true,
  },
  {
    name: "Emerald Cut Solitaire Ring",
    subtitle: "18K yellow gold with emerald-cut diamond",
    description:
      "Architectural step-cut center diamond cradled in a slender cathedral setting crafted in hallmarked 18K gold.",
    category: "rings",
    categoryLabel: "Rings",
    images: IMG.ring,
    variants: [
      ["Yellow Gold", "18K", 3.8, 18],
      ["Rose Gold", "18K", 3.7, 18],
      ["Platinum", "950", 4.6, 16],
    ],
    compareAtMultiplier: 1.18,
    certifiedDiamonds: true,
    gemstones: ["Emerald-Cut Diamond"],
    occasion: ["Engagement", "Anniversary"],
    rating: 4.9,
    reviewCount: 68,
    isBestSeller: true,
  },
  {
    name: "Celestial Pave Eternity Band",
    subtitle: "Platinum 950 full-circle diamond band",
    description:
      "A gleaming ring of micro-pavé round brilliant diamonds encircling a tapered Platinum 950 silhouette.",
    category: "rings",
    categoryLabel: "Rings",
    images: IMG.ringAlt,
    variants: [
      ["Platinum", "950", 5.8, 17],
      ["Rose Gold", "18K", 4.9, 17],
    ],
    certifiedDiamonds: true,
    gemstones: ["Pavé Diamonds"],
    occasion: ["Anniversary", "Engagement"],
    rating: 4.8,
    reviewCount: 54,
  },
  {
    name: "Navratna Heritage Signet Ring",
    subtitle: "22K yellow gold with nine auspicious gems",
    description:
      "Traditional Indian navratna ring crafted in 22K gold, uniting nine hand-selected gemstones in an heirloom bezel.",
    category: "rings",
    categoryLabel: "Rings",
    images: IMG.ring,
    variants: [
      ["Yellow Gold", "22K", 5.4, 14],
      ["Rose Gold", "18K", 4.8, 15],
    ],
    gemstones: ["Ruby", "Emerald", "Pearl", "Coral"],
    occasion: ["Festive", "Daily"],
    rating: 4.7,
    reviewCount: 95,
  },
  {
    name: "Marquise Floral Diamond Ring",
    subtitle: "18K rose gold cluster bloom ring",
    description:
      "Marquise-cut IGI-certified diamonds arranged in a delicate lotus cluster over blush 18K rose gold.",
    category: "rings",
    categoryLabel: "Rings",
    images: IMG.ringAlt,
    variants: [
      ["Rose Gold", "18K", 8.8, 19],
      ["Yellow Gold", "18K", 9.1, 19],
    ],
    certifiedDiamonds: true,
    gemstones: ["Marquise Diamonds"],
    occasion: ["Party", "Anniversary"],
    rating: 4.8,
    reviewCount: 47,
  },
  {
    name: "Royal Kundan Bridal Ring",
    subtitle: "22K yellow gold oversized polki cocktail ring",
    description:
      "An opulent statement ring featuring hand-set uncut polki diamonds bordered with miniature kundan petals.",
    category: "rings",
    categoryLabel: "Rings",
    images: IMG.ring,
    variants: [
      ["Yellow Gold", "22K", 12.6, 15],
      ["Rose Gold", "18K", 11.4, 14],
    ],
    gemstones: ["Polki", "Uncut Kundan"],
    occasion: ["Wedding", "Festive"],
    rating: 4.9,
    reviewCount: 38,
    isBridal: true,
  },
  {
    name: "Sapphire Halo Platinum Ring",
    subtitle: "Platinum 950 with Ceylon blue sapphire",
    description:
      "A velvety royal blue sapphire framed by sparkling round diamonds on a sculpted Platinum 950 gallery.",
    category: "rings",
    categoryLabel: "Rings",
    images: IMG.ringAlt,
    variants: [
      ["Platinum", "950", 16.5, 18],
      ["Yellow Gold", "18K", 14.2, 18],
    ],
    certifiedDiamonds: true,
    gemstones: ["Blue Sapphire", "Diamonds"],
    occasion: ["Engagement", "Party"],
    rating: 4.9,
    reviewCount: 42,
  },
  {
    name: "Maharani Polki Cocktail Ring",
    subtitle: "22K gold antique jadau statement ring",
    description:
      "Crafted by master Jaipur artisans using traditional jadau foil setting and fine enamel reverse detailing.",
    category: "rings",
    categoryLabel: "Rings",
    images: IMG.ring,
    variants: [
      ["Yellow Gold", "22K", 26.0, 15],
      ["Rose Gold", "18K", 23.5, 14],
    ],
    compareAtMultiplier: 1.15,
    gemstones: ["Polki", "Meenakari"],
    occasion: ["Wedding", "Party"],
    rating: 4.8,
    reviewCount: 29,
    isBridal: true,
  },
  {
    name: "Imperial Three-Stone Diamond Ring",
    subtitle: "18K rose gold with 1.8ct diamond trio",
    description:
      "Symbolizing past, present, and future, this luminous trilogy ring unites three matched IGI-certified diamonds.",
    category: "rings",
    categoryLabel: "Rings",
    images: IMG.ringAlt,
    variants: [
      ["Rose Gold", "18K", 32.0, 18],
      ["Platinum", "950", 35.0, 17],
    ],
    certifiedDiamonds: true,
    gemstones: ["1.8ct Diamonds"],
    occasion: ["Engagement", "Anniversary"],
    rating: 5.0,
    reviewCount: 24,
  },
  {
    name: "Nizam Heirloom Emerald Ring",
    subtitle: "22K yellow gold with carved Zambian emerald",
    description:
      "A museum-worthy cocktail ring crowned by a vivid Zambian emerald encircled in antique rose-cut diamonds.",
    category: "rings",
    categoryLabel: "Rings",
    images: IMG.ring,
    variants: [
      ["Yellow Gold", "22K", 68.0, 16],
      ["Rose Gold", "18K", 62.0, 15],
    ],
    compareAtMultiplier: 1.14,
    certifiedDiamonds: true,
    gemstones: ["Zambian Emerald", "Rose-Cut Diamonds"],
    occasion: ["Wedding", "Party"],
    rating: 5.0,
    reviewCount: 16,
    isBridal: true,
  },
  {
    name: "Sovereign Solitaire Vault Ring",
    subtitle: "18K yellow gold with 3ct heirloom solitaire",
    description:
      "Our signature collector-grade solitaire ring featuring an extraordinary center diamond set in hand-forged gold.",
    category: "rings",
    categoryLabel: "Rings",
    images: IMG.ringAlt,
    variants: [
      ["Yellow Gold", "18K", 82.0, 17],
      ["Platinum", "950", 90.0, 16],
    ],
    certifiedDiamonds: true,
    gemstones: ["3ct Solitaire Diamond"],
    occasion: ["Engagement", "Wedding"],
    rating: 5.0,
    reviewCount: 11,
  },

  // =========================================================================
  // NECKLACES (+13 => 15 total)
  // =========================================================================
  {
    name: "Silver Coin Hasli Pendant",
    subtitle: "925 sterling silver tribal coin necklace",
    description:
      "A charming handcrafted sterling silver hasli pendant strung on a delicate box chain for effortless bohemian elegance.",
    category: "necklaces",
    categoryLabel: "Necklaces",
    images: IMG.choker,
    variants: [["Sterling Silver", "925", 45, 30]],
    occasion: ["Daily", "Casual"],
    rating: 4.5,
    reviewCount: 129,
  },
  {
    name: "Oxidised Temple Coin Necklace",
    subtitle: "925 sterling silver antique finish",
    description:
      "Traditional South Indian coin necklace rendered in oxidised 925 silver with articulated links that drape gracefully.",
    category: "necklaces",
    categoryLabel: "Necklaces",
    images: IMG.emerald,
    variants: [["Sterling Silver", "925", 72, 28]],
    occasion: ["Festive", "Casual"],
    rating: 4.6,
    reviewCount: 98,
    isNew: true,
  },
  {
    name: "Petite Pearl & Silver Chain",
    subtitle: "925 sterling silver with freshwater pearl",
    description:
      "A luminous single freshwater pearl suspended from a fine rhodium-finished sterling silver chain.",
    category: "necklaces",
    categoryLabel: "Necklaces",
    images: IMG.choker,
    variants: [["Sterling Silver", "925", 28, 25]],
    gemstones: ["Freshwater Pearl"],
    occasion: ["Office", "Daily"],
    rating: 4.7,
    reviewCount: 142,
  },
  {
    name: "Delicate Infinity Gold Pendant",
    subtitle: "18K rose gold everyday pendant necklace",
    description:
      "An understated infinity motif crafted in polished 18K rose gold with a whisper-fine cable chain.",
    category: "necklaces",
    categoryLabel: "Necklaces",
    images: IMG.emerald,
    variants: [
      ["Rose Gold", "18K", 4.2, 16],
      ["Yellow Gold", "18K", 4.4, 16],
    ],
    occasion: ["Daily", "Office"],
    rating: 4.8,
    reviewCount: 83,
  },
  {
    name: "Silver Bridal Choker Haar",
    subtitle: "925 sterling silver heavy heirloom collar",
    description:
      "A dramatic oxidised sterling silver collar richly embellished with intricate floral repoussé artistry.",
    category: "necklaces",
    categoryLabel: "Necklaces",
    images: IMG.choker,
    variants: [["Sterling Silver", "925", 165, 32]],
    occasion: ["Festive", "Party"],
    rating: 4.6,
    reviewCount: 44,
  },
  {
    name: "Platinum Solitaire Drop Chain",
    subtitle: "Platinum 950 with bezel diamond drop",
    description:
      "A refined Platinum 950 chain anchored by a floating bezel-set diamond engineered for perpetual sparkle.",
    category: "necklaces",
    categoryLabel: "Necklaces",
    images: IMG.emerald,
    variants: [
      ["Platinum", "950", 16.0, 18],
      ["Rose Gold", "18K", 12.2, 18],
    ],
    certifiedDiamonds: true,
    gemstones: ["Solitaire Diamond"],
    occasion: ["Office", "Anniversary"],
    rating: 4.8,
    reviewCount: 51,
  },
  {
    name: "Ruby Lotus 22K Chain Necklace",
    subtitle: "22K yellow gold with carved ruby drop",
    description:
      "A graceful temple-inspired lotus necklace highlighted by a deep Burmese-hue ruby and micro pearl clusters.",
    category: "necklaces",
    categoryLabel: "Necklaces",
    images: IMG.choker,
    variants: [
      ["Yellow Gold", "22K", 13.5, 14],
      ["Rose Gold", "18K", 12.0, 13],
    ],
    gemstones: ["Ruby", "Pearls"],
    occasion: ["Festive", "Wedding"],
    rating: 4.8,
    reviewCount: 67,
  },
  {
    name: "Kasu Mala Heritage Necklace",
    subtitle: "22K yellow gold overlapping Lakshmi coins",
    description:
      "An iconic South Indian kasu mala handcrafted from overlapping gold coins for luminous movement and timeless grace.",
    category: "necklaces",
    categoryLabel: "Necklaces",
    images: IMG.choker,
    variants: [
      ["Yellow Gold", "22K", 32.0, 13],
      ["Rose Gold", "18K", 29.0, 12],
    ],
    compareAtMultiplier: 1.12,
    occasion: ["Wedding", "Festive"],
    rating: 4.9,
    reviewCount: 89,
    isBestSeller: true,
  },
  {
    name: "Meenakari Polki Collar Necklace",
    subtitle: "22K gold with emerald enamel reverse",
    description:
      "Richly enamelled Jaipur collar necklace set with sparkling uncut polki and suspended emerald bead drops.",
    category: "necklaces",
    categoryLabel: "Necklaces",
    images: IMG.emerald,
    variants: [
      ["Yellow Gold", "22K", 46.0, 15],
      ["Rose Gold", "18K", 42.0, 14],
    ],
    gemstones: ["Polki", "Emerald Beads", "Meenakari"],
    occasion: ["Wedding", "Festive"],
    rating: 4.9,
    reviewCount: 58,
    isBridal: true,
  },
  {
    name: "Platinum Diamond Riviera Necklace",
    subtitle: "Platinum 950 graduated diamond tennis line",
    description:
      "A breathtaking continuous collar of graduated round brilliant diamonds articulated for fluid drape on Platinum 950.",
    category: "necklaces",
    categoryLabel: "Necklaces",
    images: IMG.emerald,
    variants: [
      ["Platinum", "950", 62.0, 18],
      ["Rose Gold", "18K", 54.0, 18],
    ],
    certifiedDiamonds: true,
    gemstones: ["Graduated Diamonds"],
    occasion: ["Party", "Wedding"],
    rating: 4.9,
    reviewCount: 33,
  },
  {
    name: "Royal Rani Haar Gold Necklace",
    subtitle: "22K yellow gold multi-strand heirloom haar",
    description:
      "A stately layered rani haar with intricate kundan stations and emerald drops handcrafted over 180 artisan hours.",
    category: "necklaces",
    categoryLabel: "Necklaces",
    images: IMG.choker,
    variants: [
      ["Yellow Gold", "22K", 86.0, 15],
      ["Rose Gold", "18K", 78.0, 14],
    ],
    compareAtMultiplier: 1.15,
    gemstones: ["Kundan", "Emerald", "Pearls"],
    occasion: ["Wedding"],
    rating: 5.0,
    reviewCount: 41,
    isBridal: true,
  },
  {
    name: "Maharani Diamond Bib Necklace",
    subtitle: "18K yellow gold with cascading polki tiers",
    description:
      "Dramatic heirloom bib necklace uniting uncut polki diamonds with shimmering teardrop emerald fringe.",
    category: "necklaces",
    categoryLabel: "Necklaces",
    images: IMG.emerald,
    variants: [
      ["Yellow Gold", "18K", 98.0, 17],
      ["Rose Gold", "18K", 94.0, 17],
    ],
    certifiedDiamonds: true,
    gemstones: ["Polki Diamonds", "Emeralds"],
    occasion: ["Wedding"],
    rating: 5.0,
    reviewCount: 22,
    isBridal: true,
  },
  {
    name: "Heritage Guttapusalu Gold Haar",
    subtitle: "22K yellow gold cascading pearl fringe",
    description:
      "Traditional coastal Andhra masterpiece draped in layered bunches of Basra-style pearls over sculpted 22K gold.",
    category: "necklaces",
    categoryLabel: "Necklaces",
    images: IMG.choker,
    variants: [
      ["Yellow Gold", "22K", 112.0, 16],
      ["Yellow Gold", "18K", 104.0, 15],
    ],
    gemstones: ["Freshwater Pearls", "Ruby"],
    occasion: ["Wedding", "Festive"],
    rating: 4.9,
    reviewCount: 19,
  },

  // =========================================================================
  // EARRINGS (+13 => 15 total)
  // =========================================================================
  {
    name: "Silver Ghungroo Jhumka Earrings",
    subtitle: "925 sterling silver with tiny dancing bells",
    description:
      "Playful oxidised sterling silver jhumkas finished with dainty musical ghungroo drops for effortless festive flair.",
    category: "earrings",
    categoryLabel: "Earrings",
    images: IMG.jhumka,
    variants: [["Sterling Silver", "925", 34, 30]],
    occasion: ["Festive", "Casual"],
    rating: 4.6,
    reviewCount: 176,
    isBestSeller: true,
  },
  {
    name: "Silver Minimalist Pearl Drops",
    subtitle: "925 sterling silver with teardrop pearls",
    description:
      "Feather-light everyday drop earrings pairing rhodium-plated sterling silver hooks with lustrous cultured pearls.",
    category: "earrings",
    categoryLabel: "Earrings",
    images: IMG.studs,
    variants: [["Sterling Silver", "925", 16, 28]],
    gemstones: ["Cultured Pearls"],
    occasion: ["Office", "Daily"],
    rating: 4.7,
    reviewCount: 132,
  },
  {
    name: "Tribal Oxidised Chandbali Hoops",
    subtitle: "925 sterling silver crescent motifs",
    description:
      "Bold crescent chandbalis hand-engraved with traditional Kutch filigree textures in antique 925 silver.",
    category: "earrings",
    categoryLabel: "Earrings",
    images: IMG.jhumka,
    variants: [["Sterling Silver", "925", 46, 32]],
    occasion: ["Festive", "Party"],
    rating: 4.5,
    reviewCount: 87,
  },
  {
    name: "Classic 18K Gold Huggie Hoops",
    subtitle: "18K rose gold sleek hinged hoops",
    description:
      "Polished everyday huggie hoops crafted in solid 18K gold with seamless click-lock closures.",
    category: "earrings",
    categoryLabel: "Earrings",
    images: IMG.studs,
    variants: [
      ["Rose Gold", "18K", 4.1, 15],
      ["Yellow Gold", "18K", 4.3, 15],
    ],
    occasion: ["Daily", "Office"],
    rating: 4.8,
    reviewCount: 91,
    isNew: true,
  },
  {
    name: "Platinum Halo Stud Earrings",
    subtitle: "Platinum 950 with pavé diamond halos",
    description:
      "Luminous round center stones wrapped in delicate micro-pavé diamond halos over solid Platinum 950 posts.",
    category: "earrings",
    categoryLabel: "Earrings",
    images: IMG.studs,
    variants: [
      ["Platinum", "950", 6.2, 18],
      ["Rose Gold", "18K", 5.2, 18],
    ],
    certifiedDiamonds: true,
    gemstones: ["Pavé Diamonds"],
    occasion: ["Party", "Anniversary"],
    rating: 4.9,
    reviewCount: 64,
  },
  {
    name: "Antique Peacock Jhumka Drops",
    subtitle: "22K yellow gold miniature peacock bells",
    description:
      "Delicate daily-festive jhumkas carved with miniature twin peacocks and fine ruby accents in 22K gold.",
    category: "earrings",
    categoryLabel: "Earrings",
    images: IMG.jhumka,
    variants: [
      ["Yellow Gold", "22K", 5.5, 14],
      ["Rose Gold", "18K", 4.9, 14],
    ],
    gemstones: ["Ruby"],
    occasion: ["Festive", "Daily"],
    rating: 4.7,
    reviewCount: 78,
  },
  {
    name: "Emerald Kundan Chandbali Earrings",
    subtitle: "22K yellow gold crescent drop earrings",
    description:
      "Graceful crescent chandbalis set with uncut kundan petals and finished with swaying Zambian emerald bead drops.",
    category: "earrings",
    categoryLabel: "Earrings",
    images: IMG.jhumka,
    variants: [
      ["Yellow Gold", "22K", 12.8, 15],
      ["Rose Gold", "18K", 11.5, 14],
    ],
    gemstones: ["Kundan", "Emerald"],
    occasion: ["Wedding", "Festive"],
    rating: 4.8,
    reviewCount: 109,
    isBestSeller: true,
  },
  {
    name: "Platinum Teardrop Chandelier Earrings",
    subtitle: "Platinum 950 with pear diamond drops",
    description:
      "Sleek cascading chandeliers crafted in Platinum 950 with articulated pear-cut diamonds that catch every light.",
    category: "earrings",
    categoryLabel: "Earrings",
    images: IMG.studs,
    variants: [
      ["Platinum", "950", 22.0, 17],
      ["Rose Gold", "18K", 19.0, 18],
    ],
    certifiedDiamonds: true,
    gemstones: ["Pear Diamonds"],
    occasion: ["Party", "Wedding"],
    rating: 4.9,
    reviewCount: 37,
  },
  {
    name: "Nakshatra Bridal Jhumka Pair",
    subtitle: "22K gold layered temple domes with pearls",
    description:
      "Statement double-tier temple jhumkas crowned with antique gold floral studs and cascading pearl fringe.",
    category: "earrings",
    categoryLabel: "Earrings",
    images: IMG.jhumka,
    variants: [
      ["Yellow Gold", "22K", 28.5, 14],
      ["Rose Gold", "18K", 25.0, 13],
    ],
    compareAtMultiplier: 1.12,
    gemstones: ["Freshwater Pearls", "Ruby"],
    occasion: ["Wedding", "Festive"],
    rating: 4.9,
    reviewCount: 62,
    isBridal: true,
  },
  {
    name: "Jaipur Polki Chandelier Earrings",
    subtitle: "22K gold uncut polki with meenakari back",
    description:
      "Heirloom chandelier earrings illuminated by flat-cut polki diamonds and hand-painted enamel reverses.",
    category: "earrings",
    categoryLabel: "Earrings",
    images: IMG.jhumka,
    variants: [
      ["Yellow Gold", "22K", 36.0, 15],
      ["Rose Gold", "18K", 32.0, 14],
    ],
    gemstones: ["Polki", "Meenakari"],
    occasion: ["Wedding"],
    rating: 4.9,
    reviewCount: 45,
    isBridal: true,
  },
  {
    name: "Royal Diamond Cascading Drops",
    subtitle: "18K rose gold couture bridal earrings",
    description:
      "Red-carpet-worthy diamond drops suspending twin shimmering marquise medallions from 18K rose gold studs.",
    category: "earrings",
    categoryLabel: "Earrings",
    images: IMG.studs,
    variants: [
      ["Rose Gold", "18K", 78.0, 18],
      ["Platinum", "950", 86.0, 17],
    ],
    certifiedDiamonds: true,
    gemstones: ["Marquise Diamonds"],
    occasion: ["Wedding", "Party"],
    rating: 5.0,
    reviewCount: 18,
  },
  {
    name: "Maharani Kanphool Bridal Earrings",
    subtitle: "22K gold full-ear heritage kundan drops",
    description:
      "Regal Rajasthani kanphool earrings with detachable pearl ear-chains crafted in richly textured 22K yellow gold.",
    category: "earrings",
    categoryLabel: "Earrings",
    images: IMG.jhumka,
    variants: [
      ["Yellow Gold", "22K", 84.0, 15],
      ["Rose Gold", "18K", 78.0, 14],
    ],
    gemstones: ["Kundan", "Pearls"],
    occasion: ["Wedding"],
    rating: 5.0,
    reviewCount: 23,
    isBridal: true,
  },
  {
    name: "Imperial Emerald Bridal Jhumkas",
    subtitle: "22K yellow gold with carved emerald bells",
    description:
      "Collector-grade heirloom jhumkas hand-set with deep Zambian emeralds and luminous rose-cut diamonds.",
    category: "earrings",
    categoryLabel: "Earrings",
    images: IMG.jhumka,
    variants: [
      ["Yellow Gold", "22K", 94.0, 16],
      ["Yellow Gold", "18K", 88.0, 15],
    ],
    certifiedDiamonds: true,
    gemstones: ["Zambian Emerald", "Rose-Cut Diamonds"],
    occasion: ["Wedding"],
    rating: 5.0,
    reviewCount: 14,
    isBridal: true,
  },

  // =========================================================================
  // BANGLES & BRACELETS (+12 => 15 total)
  // =========================================================================
  {
    name: "Silver Twist Minimalist Bangle",
    subtitle: "925 sterling silver polished sleek cuff",
    description:
      "A gracefully twisted solid sterling silver open cuff made for everyday stacking alongside watches and gold kadas.",
    category: "bangles-bracelets",
    categoryLabel: "Bangles & Bracelets",
    images: IMG.silver,
    variants: [["Sterling Silver", "925", 26, 26]],
    occasion: ["Daily", "Office"],
    rating: 4.6,
    reviewCount: 164,
  },
  {
    name: "Jaipur Silver Floral Kada",
    subtitle: "925 sterling silver wide carved cuff",
    description:
      "An artisan-hammered sterling silver kada embossed with heritage lotus vine patterns and aged patina finish.",
    category: "bangles-bracelets",
    categoryLabel: "Bangles & Bracelets",
    images: IMG.silver,
    variants: [["Sterling Silver", "925", 64, 30]],
    occasion: ["Festive", "Casual"],
    rating: 4.7,
    reviewCount: 112,
    isNew: true,
  },
  {
    name: "Antique Silver Ghungroo Bracelet",
    subtitle: "925 sterling silver charm chain bracelet",
    description:
      "Hand-strung sterling silver links finished with delicate ghungroo beads for subtle musical movement.",
    category: "bangles-bracelets",
    categoryLabel: "Bangles & Bracelets",
    images: IMG.silver,
    variants: [["Sterling Silver", "925", 42, 30]],
    occasion: ["Casual", "Festive"],
    rating: 4.5,
    reviewCount: 93,
  },
  {
    name: "Dainty Gold Evil-Eye Bracelet",
    subtitle: "18K rose gold delicate chain bracelet",
    description:
      "A refined everyday bracelet crafted in 18K gold featuring a tiny enameled protective charm.",
    category: "bangles-bracelets",
    categoryLabel: "Bangles & Bracelets",
    images: IMG.tennis,
    variants: [
      ["Rose Gold", "18K", 4.6, 16],
      ["Yellow Gold", "18K", 4.8, 16],
    ],
    occasion: ["Daily", "Office"],
    rating: 4.8,
    reviewCount: 147,
  },
  {
    name: "Silver Bridal Payal Kada Set",
    subtitle: "925 sterling silver pair of sculpted kadas",
    description:
      "A substantial pair of oxidised sterling silver heirloom kadas adorned with traditional screw clasps.",
    category: "bangles-bracelets",
    categoryLabel: "Bangles & Bracelets",
    images: IMG.silver,
    variants: [["Sterling Silver", "925", 175, 32]],
    occasion: ["Festive", "Wedding"],
    rating: 4.6,
    reviewCount: 38,
  },
  {
    name: "Platinum Sleek Bar Bracelet",
    subtitle: "Platinum 950 modern hinged oval cuff",
    description:
      "Architectural minimalism crafted in solid Platinum 950 with a mirror-polished surface and concealed clasp.",
    category: "bangles-bracelets",
    categoryLabel: "Bangles & Bracelets",
    images: IMG.tennis,
    variants: [
      ["Platinum", "950", 17.5, 16],
      ["Rose Gold", "18K", 14.0, 16],
    ],
    occasion: ["Office", "Party"],
    rating: 4.8,
    reviewCount: 41,
  },
  {
    name: "Ruby Filigree Single Kada",
    subtitle: "22K yellow gold openable temple kada",
    description:
      "A finely detailed 22K gold kada accented with pigeon-blood rubies and traditional granulation work.",
    category: "bangles-bracelets",
    categoryLabel: "Bangles & Bracelets",
    images: IMG.bangle,
    variants: [
      ["Yellow Gold", "22K", 15.2, 14],
      ["Rose Gold", "18K", 13.8, 13],
    ],
    gemstones: ["Ruby"],
    occasion: ["Festive", "Wedding"],
    rating: 4.8,
    reviewCount: 74,
  },
  {
    name: "Emerald Pavé Bangle Cuff",
    subtitle: "18K yellow gold with Zambian emerald tips",
    description:
      "Open diamond-dusted bangle cuff tipped with pear-shaped Zambian emeralds for effortless cocktail glamour.",
    category: "bangles-bracelets",
    categoryLabel: "Bangles & Bracelets",
    images: IMG.bangle,
    variants: [
      ["Yellow Gold", "18K", 30.0, 18],
      ["Rose Gold", "18K", 28.5, 18],
    ],
    certifiedDiamonds: true,
    gemstones: ["Zambian Emerald", "Diamonds"],
    occasion: ["Party", "Anniversary"],
    rating: 4.9,
    reviewCount: 53,
  },
  {
    name: "Kundan Polki Bridal Kada Pair",
    subtitle: "22K yellow gold heirloom hinged kadas",
    description:
      "Matched pair of regal bridal kadas embedded with uncut polki stones and delicate emerald borders.",
    category: "bangles-bracelets",
    categoryLabel: "Bangles & Bracelets",
    images: IMG.bangle,
    variants: [
      ["Yellow Gold", "22K", 48.0, 14],
      ["Rose Gold", "18K", 43.0, 13],
    ],
    compareAtMultiplier: 1.14,
    gemstones: ["Kundan", "Polki", "Emerald"],
    occasion: ["Wedding"],
    rating: 4.9,
    reviewCount: 68,
    isBridal: true,
  },
  {
    name: "Platinum Heritage Tennis Cuff",
    subtitle: "Platinum 950 with 2.5ct continuous diamonds",
    description:
      "A dazzling row of matched round brilliant diamonds set seamlessly into a rigid Platinum 950 gallery.",
    category: "bangles-bracelets",
    categoryLabel: "Bangles & Bracelets",
    images: IMG.tennis,
    variants: [
      ["Platinum", "950", 66.0, 18],
      ["Rose Gold", "18K", 58.0, 18],
    ],
    certifiedDiamonds: true,
    gemstones: ["2.5ct Diamonds"],
    occasion: ["Wedding", "Party"],
    rating: 5.0,
    reviewCount: 27,
  },
  {
    name: "Royal Temple Chooda Bangle Set",
    subtitle: "22K yellow gold set of four carved bangles",
    description:
      "A sumptuous bridal set of four sculpted 22K gold bangles uniting peacock motifs with fine antique granulation.",
    category: "bangles-bracelets",
    categoryLabel: "Bangles & Bracelets",
    images: IMG.bangle,
    variants: [
      ["Yellow Gold", "22K", 84.0, 14],
      ["Rose Gold", "18K", 78.0, 13],
    ],
    occasion: ["Wedding"],
    rating: 5.0,
    reviewCount: 31,
    isBridal: true,
  },
  {
    name: "Maharani Diamond Kada Suite",
    subtitle: "18K rose gold wide bridal diamond pair",
    description:
      "Pair of wide lattice-work kadas encrusted with over 4ct of IGI-certified diamonds for luminous bridal sparkle.",
    category: "bangles-bracelets",
    categoryLabel: "Bangles & Bracelets",
    images: IMG.bangle,
    variants: [
      ["Rose Gold", "18K", 96.0, 18],
      ["Yellow Gold", "18K", 98.0, 18],
    ],
    certifiedDiamonds: true,
    gemstones: ["4ct Diamonds"],
    occasion: ["Wedding"],
    rating: 5.0,
    reviewCount: 15,
    isBridal: true,
  },

  // =========================================================================
  // MANGALSUTRAS (+14 => 15 total)
  // =========================================================================
  {
    name: "Silver Modern Bar Mangalsutra",
    subtitle: "925 sterling silver with black onyx beads",
    description:
      "A minimalist contemporary mangalsutra rendered in rhodium-finished 925 silver with sleek black bead accents.",
    category: "mangalsutras",
    categoryLabel: "Mangalsutras",
    images: IMG.mangalsutraCat,
    variants: [["Sterling Silver", "925", 22, 28]],
    occasion: ["Daily", "Office"],
    rating: 4.5,
    reviewCount: 104,
    isNew: true,
  },
  {
    name: "Silver Vati Everyday Mangalsutra",
    subtitle: "925 sterling silver twin cup pendant",
    description:
      "Traditional twin vati silhouette reimagined in lightweight oxidised sterling silver with fine black beads.",
    category: "mangalsutras",
    categoryLabel: "Mangalsutras",
    images: IMG.mangalsutra,
    variants: [["Sterling Silver", "925", 38, 30]],
    occasion: ["Daily", "Casual"],
    rating: 4.6,
    reviewCount: 72,
  },
  {
    name: "Platinum Solitaire Dot Mangalsutra",
    subtitle: "Platinum 950 minimalist daily chain",
    description:
      "An understated everyday mangalsutra combining black spinel beads with a single gleaming Platinum 950 diamond charm.",
    category: "mangalsutras",
    categoryLabel: "Mangalsutras",
    images: IMG.mangalsutraCat,
    variants: [
      ["Platinum", "950", 3.2, 17],
      ["Rose Gold", "18K", 2.9, 17],
    ],
    certifiedDiamonds: true,
    gemstones: ["Diamond"],
    occasion: ["Office", "Daily"],
    rating: 4.8,
    reviewCount: 86,
  },
  {
    name: "Rose Gold Heart Charm Mangalsutra",
    subtitle: "18K rose gold delicate short chain",
    description:
      "A romantic contemporary mangalsutra designed to sit gracefully at the collarbone for daily modern wear.",
    category: "mangalsutras",
    categoryLabel: "Mangalsutras",
    images: IMG.mangalsutra,
    variants: [
      ["Rose Gold", "18K", 4.3, 16],
      ["Yellow Gold", "18K", 4.5, 16],
    ],
    occasion: ["Daily", "Office"],
    rating: 4.8,
    reviewCount: 118,
    isBestSeller: true,
  },
  {
    name: "Diamond Bar 18K Mangalsutra",
    subtitle: "18K yellow gold pavé horizontal bar",
    description:
      "A sleek bar of seven sparkling certified diamonds framed between twin strands of fine black beads.",
    category: "mangalsutras",
    categoryLabel: "Mangalsutras",
    images: IMG.mangalsutraCat,
    variants: [
      ["Yellow Gold", "18K", 6.2, 18],
      ["Rose Gold", "18K", 6.0, 18],
      ["Platinum", "950", 7.1, 17],
    ],
    certifiedDiamonds: true,
    gemstones: ["Pavé Diamonds"],
    occasion: ["Office", "Anniversary"],
    rating: 4.9,
    reviewCount: 94,
    isBestSeller: true,
  },
  {
    name: "Classic Maharashtrian Vati Chain",
    subtitle: "22K yellow gold twin dome mangalsutra",
    description:
      "Authentic handcrafted twin vati cups finished in matte antique 22K gold along a double-strand black bead chain.",
    category: "mangalsutras",
    categoryLabel: "Mangalsutras",
    images: IMG.mangalsutraCat,
    variants: [
      ["Yellow Gold", "22K", 5.2, 14],
      ["Rose Gold", "18K", 4.7, 14],
    ],
    occasion: ["Daily", "Wedding"],
    rating: 4.7,
    reviewCount: 136,
  },
  {
    name: "Peacock Solitaire Mangalsutra",
    subtitle: "22K yellow gold ornate filigree pendant",
    description:
      "Sculpted twin peacock pendant dotted with a sparkling center diamond on an articulated black bead chain.",
    category: "mangalsutras",
    categoryLabel: "Mangalsutras",
    images: IMG.mangalsutra,
    variants: [
      ["Yellow Gold", "22K", 14.5, 15],
      ["Rose Gold", "18K", 13.0, 14],
    ],
    certifiedDiamonds: true,
    gemstones: ["Diamond"],
    occasion: ["Festive", "Wedding"],
    rating: 4.8,
    reviewCount: 63,
  },
  {
    name: "Platinum Double-Drop Mangalsutra",
    subtitle: "Platinum 950 with twin bezel diamonds",
    description:
      "Modern heirloom silhouette balancing cool Platinum 950 geometry with traditional auspicious black beads.",
    category: "mangalsutras",
    categoryLabel: "Mangalsutras",
    images: IMG.mangalsutraCat,
    variants: [
      ["Platinum", "950", 20.5, 17],
      ["Rose Gold", "18K", 17.5, 17],
    ],
    certifiedDiamonds: true,
    gemstones: ["Diamonds"],
    occasion: ["Office", "Anniversary"],
    rating: 4.8,
    reviewCount: 41,
  },
  {
    name: "Antique Lotus Long Mangalsutra",
    subtitle: "22K yellow gold 26-inch festive chain",
    description:
      "Full-length traditional mangalsutra finished with a richly carved lotus goddess centerpiece and ruby bud drop.",
    category: "mangalsutras",
    categoryLabel: "Mangalsutras",
    images: IMG.mangalsutra,
    variants: [
      ["Yellow Gold", "22K", 26.5, 14],
      ["Rose Gold", "18K", 24.0, 13],
    ],
    gemstones: ["Ruby", "Diamond"],
    occasion: ["Wedding", "Festive"],
    rating: 4.9,
    reviewCount: 59,
    isBridal: true,
  },
  {
    name: "South Sea Pearl Mangalsutra",
    subtitle: "18K yellow gold with diamond & pearl drop",
    description:
      "An elegant fusion mangalsutra pairing black onyx beads with a luminous South Sea pearl and diamond collar.",
    category: "mangalsutras",
    categoryLabel: "Mangalsutras",
    images: IMG.mangalsutraCat,
    variants: [
      ["Yellow Gold", "18K", 34.0, 17],
      ["Rose Gold", "18K", 32.5, 17],
    ],
    certifiedDiamonds: true,
    gemstones: ["South Sea Pearl", "Diamonds"],
    occasion: ["Anniversary", "Wedding"],
    rating: 4.9,
    reviewCount: 37,
  },
  {
    name: "Royal Kundan Bridal Mangalsutra",
    subtitle: "22K gold kundan pendant with pearl drops",
    description:
      "Grand wedding-day mangalsutra showcasing an elaborate uncut kundan medallion along rich triple-strand beads.",
    category: "mangalsutras",
    categoryLabel: "Mangalsutras",
    images: IMG.mangalsutra,
    variants: [
      ["Yellow Gold", "22K", 54.0, 15],
      ["Rose Gold", "18K", 49.0, 14],
    ],
    compareAtMultiplier: 1.12,
    gemstones: ["Kundan", "Pearls"],
    occasion: ["Wedding"],
    rating: 5.0,
    reviewCount: 28,
    isBridal: true,
  },
  {
    name: "Diamond Halo Tanmaniya Suite",
    subtitle: "18K rose gold heirloom diamond pendant",
    description:
      "Couture tanmaniya mangalsutra crowned with a bold floral diamond medallion suspended from gold-capped beads.",
    category: "mangalsutras",
    categoryLabel: "Mangalsutras",
    images: IMG.mangalsutraCat,
    variants: [
      ["Rose Gold", "18K", 80.0, 18],
      ["Yellow Gold", "18K", 82.0, 18],
    ],
    certifiedDiamonds: true,
    gemstones: ["1.5ct Diamonds"],
    occasion: ["Wedding"],
    rating: 5.0,
    reviewCount: 19,
    isBridal: true,
  },
  {
    name: "Heritage Kasu Bead Mangalsutra",
    subtitle: "22K yellow gold coin-framed bridal chain",
    description:
      "Hand-strung alternating 22K gold coins and black beads converging at an ornate temple Lakshmi medallion.",
    category: "mangalsutras",
    categoryLabel: "Mangalsutras",
    images: IMG.mangalsutra,
    variants: [
      ["Yellow Gold", "22K", 86.0, 14],
      ["Yellow Gold", "18K", 80.0, 14],
    ],
    gemstones: ["Ruby", "Emerald"],
    occasion: ["Wedding"],
    rating: 4.9,
    reviewCount: 21,
    isBridal: true,
  },
  {
    name: "Platinum Imperial Mangalsutra",
    subtitle: "Platinum 950 with cascading diamond tassel",
    description:
      "A rare collector mangalsutra crafted entirely in solid Platinum 950 with articulated diamond drop tassels.",
    category: "mangalsutras",
    categoryLabel: "Mangalsutras",
    images: IMG.mangalsutraCat,
    variants: [
      ["Platinum", "950", 128.0, 17],
      ["Rose Gold", "18K", 112.0, 17],
    ],
    certifiedDiamonds: true,
    gemstones: ["2ct Diamonds"],
    occasion: ["Wedding"],
    rating: 5.0,
    reviewCount: 9,
  },

  // =========================================================================
  // BRIDAL SETS (+14 => 15 total)
  // =========================================================================
  {
    name: "Silver Boho Bridal Choker Set",
    subtitle: "925 sterling silver necklace & jhumkas",
    description:
      "An artisanal oxidised sterling silver bridal trio designed for sangeet, mehendi, and destination celebrations.",
    category: "bridal-sets",
    categoryLabel: "Bridal Sets",
    images: IMG.bridalAlt,
    variants: [["Sterling Silver", "925", 95, 32]],
    occasion: ["Festive", "Wedding"],
    rating: 4.6,
    reviewCount: 64,
    isNew: true,
  },
  {
    name: "Silver Mehendi Maang Tikka Set",
    subtitle: "925 sterling silver choker, earrings & tikka",
    description:
      "Hand-carved floral silver ensemble paired with matching bell jhumkas and a dainty pearl-edged maang tikka.",
    category: "bridal-sets",
    categoryLabel: "Bridal Sets",
    images: IMG.bridal,
    variants: [["Sterling Silver", "925", 108, 30]],
    gemstones: ["Freshwater Pearls"],
    occasion: ["Festive", "Wedding"],
    rating: 4.7,
    reviewCount: 52,
  },
  {
    name: "Silver Kundan Fusion Bridal Set",
    subtitle: "925 sterling silver with antique gold wash",
    description:
      "Luminous festive bridal ensemble in pure sterling silver crafted with intricate heritage paisley detailing.",
    category: "bridal-sets",
    categoryLabel: "Bridal Sets",
    images: IMG.bridalAlt,
    variants: [["Sterling Silver", "925", 82, 28]],
    occasion: ["Festive", "Party"],
    rating: 4.5,
    reviewCount: 41,
  },
  {
    name: "Silver Royal Coin Ensemble",
    subtitle: "925 sterling silver layered bridal haar set",
    description:
      "Inspired by vintage heirloom coin jewellery, this bold 925 silver set pairs effortlessly with rich silk sarees.",
    category: "bridal-sets",
    categoryLabel: "Bridal Sets",
    images: IMG.bridal,
    variants: [["Sterling Silver", "925", 190, 32]],
    occasion: ["Festive", "Wedding"],
    rating: 4.7,
    reviewCount: 33,
  },
  {
    name: "Platinum Reception Demi-Set",
    subtitle: "Platinum 950 pendant chain & stud earrings",
    description:
      "A sleek contemporary reception set pairing a graduated diamond pendant with matching Platinum 950 studs.",
    category: "bridal-sets",
    categoryLabel: "Bridal Sets",
    images: IMG.bridalAlt,
    variants: [
      ["Platinum", "950", 9.6, 17],
      ["Rose Gold", "18K", 8.2, 17],
    ],
    certifiedDiamonds: true,
    gemstones: ["Diamonds"],
    occasion: ["Wedding", "Party"],
    rating: 4.8,
    reviewCount: 28,
  },
  {
    name: "Rose Gold Cocktail Bridal Set",
    subtitle: "18K rose gold delicate necklace & drops",
    description:
      "An ethereal minimalist ensemble tailored for modern brides seeking understated warmth and sparkle.",
    category: "bridal-sets",
    categoryLabel: "Bridal Sets",
    images: IMG.bridal,
    variants: [
      ["Rose Gold", "18K", 6.8, 17],
      ["Yellow Gold", "18K", 7.0, 17],
    ],
    certifiedDiamonds: true,
    gemstones: ["Pavé Diamonds"],
    occasion: ["Wedding", "Anniversary"],
    rating: 4.8,
    reviewCount: 36,
  },
  {
    name: "Mehendi Gold Floral Duo Set",
    subtitle: "22K yellow gold light necklace & earrings",
    description:
      "A joyful, feather-light 22K gold bridal set adorned with dainty pearl drops crafted for daytime wedding rituals.",
    category: "bridal-sets",
    categoryLabel: "Bridal Sets",
    images: IMG.bridalAlt,
    variants: [
      ["Yellow Gold", "22K", 16.5, 14],
      ["Rose Gold", "18K", 15.0, 13],
    ],
    gemstones: ["Freshwater Pearls"],
    occasion: ["Wedding", "Festive"],
    rating: 4.8,
    reviewCount: 49,
  },
  {
    name: "Platinum Diamond Reception Suite",
    subtitle: "Platinum 950 collar & chandelier drops",
    description:
      "Refined evening bridal suite combining crisp geometric diamond links across a collar necklace and drop earrings.",
    category: "bridal-sets",
    categoryLabel: "Bridal Sets",
    images: IMG.bridal,
    variants: [
      ["Platinum", "950", 26.0, 18],
      ["Rose Gold", "18K", 22.5, 18],
    ],
    certifiedDiamonds: true,
    gemstones: ["Diamonds"],
    occasion: ["Wedding", "Party"],
    rating: 4.9,
    reviewCount: 24,
  },
  {
    name: "Pearl & Kundan Choker Suite",
    subtitle: "22K gold bridal choker, jhumkas & tikka",
    description:
      "Soft ivory pearl strings frame an intricate kundan centerpiece, paired with matching bridal jhumkas and maang tikka.",
    category: "bridal-sets",
    categoryLabel: "Bridal Sets",
    images: IMG.bridalAlt,
    variants: [
      ["Yellow Gold", "22K", 52.0, 14],
      ["Rose Gold", "18K", 48.0, 13],
    ],
    compareAtMultiplier: 1.15,
    gemstones: ["Kundan", "Freshwater Pearls"],
    occasion: ["Wedding"],
    rating: 4.9,
    reviewCount: 61,
    isBridal: true,
  },
  {
    name: "Temple South Indian Bridal Set",
    subtitle: "22K gold haram, choker & Lakshmi jhumkas",
    description:
      "A complete traditional Muhurtham ensemble handcrafted with deep antique temple relief and ruby cabochons.",
    category: "bridal-sets",
    categoryLabel: "Bridal Sets",
    images: IMG.bridal,
    variants: [
      ["Yellow Gold", "22K", 86.0, 14],
      ["Yellow Gold", "18K", 80.0, 13],
    ],
    gemstones: ["Ruby", "Emerald"],
    occasion: ["Wedding"],
    rating: 5.0,
    reviewCount: 47,
    isBridal: true,
  },
  {
    name: "Jaipur Heritage Polki Suite",
    subtitle: "22K gold complete bridal ensemble",
    description:
      "Showstopping Rajasthani bridal suite with layered polki collar, statement chandbalis, passa, and maang tikka.",
    category: "bridal-sets",
    categoryLabel: "Bridal Sets",
    images: IMG.bridalAlt,
    variants: [
      ["Yellow Gold", "22K", 98.0, 16],
      ["Rose Gold", "18K", 90.0, 15],
    ],
    compareAtMultiplier: 1.18,
    certifiedDiamonds: true,
    gemstones: ["Polki", "Emerald", "Meenakari"],
    occasion: ["Wedding"],
    rating: 5.0,
    reviewCount: 39,
    isBridal: true,
  },
  {
    name: "Nizam Emerald Royal Bridal Set",
    subtitle: "22K yellow gold emerald & kundan trousseau",
    description:
      "A regal seven-piece bridal trousseau highlighted by vivid green Zambian emerald drops and hand-foiled kundan.",
    category: "bridal-sets",
    categoryLabel: "Bridal Sets",
    images: IMG.bridal,
    variants: [
      ["Yellow Gold", "22K", 118.0, 16],
      ["Rose Gold", "18K", 108.0, 15],
    ],
    certifiedDiamonds: true,
    gemstones: ["Zambian Emerald", "Kundan", "Pearls"],
    occasion: ["Wedding"],
    rating: 5.0,
    reviewCount: 27,
    isBridal: true,
  },
  {
    name: "Maharani Diamond Trousseau Set",
    subtitle: "18K rose gold full bridal diamond suite",
    description:
      "Over 8ct of IGI-certified diamonds woven into a supple collar, cascading earrings, bracelet, and maang tikka.",
    category: "bridal-sets",
    categoryLabel: "Bridal Sets",
    images: IMG.bridalAlt,
    variants: [
      ["Rose Gold", "18K", 110.0, 18],
      ["Platinum", "950", 132.0, 17],
    ],
    certifiedDiamonds: true,
    gemstones: ["8ct Diamonds"],
    occasion: ["Wedding"],
    rating: 5.0,
    reviewCount: 14,
    isBridal: true,
  },
  {
    name: "Sovereign Heritage Bridal Vault",
    subtitle: "22K yellow gold collector heirloom suite",
    description:
      "Our grandest bespoke bridal ensemble: choker, rani haar, matha patti, nose ring, and statement jhumkas in 22K gold.",
    category: "bridal-sets",
    categoryLabel: "Bridal Sets",
    images: IMG.bridal,
    variants: [
      ["Yellow Gold", "22K", 148.0, 16],
      ["Yellow Gold", "18K", 138.0, 15],
    ],
    compareAtMultiplier: 1.15,
    certifiedDiamonds: true,
    gemstones: ["Polki", "Kundan", "Emeralds", "Pearls"],
    occasion: ["Wedding"],
    rating: 5.0,
    reviewCount: 12,
    isBridal: true,
  },
];

export const additionalRawProducts: Omit<Product, "basePrice">[] = seeds.map((s, idx) => {
  const num = idx + 11; // starts at p-011 after the original 10 products
  const id = `p-${String(num).padStart(3, "0")}`;
  const slug = slugifyName(s.name);
  const variants: MetalVariant[] = s.variants.map(([metal, purity, weight, making], vi) => {
    const suffix = String.fromCharCode(97 + vi);
    const skuPrefix = slug
      .split("-")
      .slice(0, 3)
      .map((w) => w[0]?.toUpperCase() ?? "")
      .join("");
    return {
      id: `v-${String(num).padStart(3, "0")}-${suffix}`,
      metal,
      purity,
      netWeightGrams: weight,
      ratePerGram: RATES[`${purity} ${metal}`] ?? 0,
      makingChargePercent: making,
      sku: `${skuPrefix}-${num}-${purityCode(metal, purity)}-${Math.round(weight * 10)}`,
      inStock: true,
    };
  });

  const approxLow = computeApproxLowest(s.variants);

  return {
    id,
    slug,
    name: s.name,
    subtitle: s.subtitle,
    description: s.description,
    category: s.category,
    categoryLabel: s.categoryLabel,
    images: s.images,
    compareAtPrice: s.compareAtMultiplier
      ? Math.round((approxLow * s.compareAtMultiplier) / 100) * 100
      : undefined,
    variants,
    bisHallmark: makeHuid(num),
    certifiedDiamonds: s.certifiedDiamonds,
    gemstones: s.gemstones,
    occasion: s.occasion,
    rating: s.rating,
    reviewCount: s.reviewCount,
    isBestSeller: s.isBestSeller,
    isBridal: s.isBridal,
    isNew: s.isNew,
    tags: s.tags,
  };
});
