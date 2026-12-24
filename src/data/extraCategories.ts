// src/data/extraCategories.ts
import type { CategoryInfo, CategorySlug, MetalType, MetalVariant, Product, Purity } from "@/types/jewellery";

const RATES: Record<string, number> = {
  "22K Yellow Gold": 6840,
  "18K Yellow Gold": 5620,
  "18K Rose Gold": 5620,
  "950 Platinum": 3450,
  "925 Sterling Silver": 92,
};

type VariantTuple = [MetalType, Purity, number, number];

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
  let n = (index + 97) * 6551;
  for (let i = 0; i < 6; i++) {
    code += chars[n % chars.length];
    n = Math.floor(n / 3) + (i + 7) * 149;
  }
  return `HUID: ${code}`;
}

function purityCode(metal: MetalType, purity: Purity): string {
  if (metal === "Yellow Gold") return `${purity}Y`;
  if (metal === "Rose Gold") return `${purity}R`;
  if (metal === "Platinum") return "PT";
  return "SS";
}

function buildCategoryProducts(
  category: CategorySlug,
  categoryLabel: string,
  startNum: number,
  imagesPool: string[][],
  names: string[],
  subtitlePool: string[],
  occasionPool: string[],
  gemstonePool: string[][]
): Omit<Product, "basePrice">[] {
  // 15 balanced variant templates spanning <15k, 15k-50k, 50k-1.5L, 1.5L-5L, and >5L
  const variantTiers: VariantTuple[][] = [
    [["Sterling Silver", "925", 24, 28]],
    [["Sterling Silver", "925", 48, 30]],
    [["Sterling Silver", "925", 82, 30]],
    [["Platinum", "950", 2.8, 17], ["Rose Gold", "18K", 2.4, 17]],
    [["Rose Gold", "18K", 3.2, 16], ["Yellow Gold", "18K", 3.4, 16]],
    [["Platinum", "950", 5.8, 17], ["Rose Gold", "18K", 5.0, 17]],
    [["Yellow Gold", "22K", 4.8, 14], ["Rose Gold", "18K", 4.4, 14]],
    [["Yellow Gold", "18K", 9.6, 18], ["Rose Gold", "18K", 9.2, 18]],
    [["Yellow Gold", "22K", 12.5, 14], ["Rose Gold", "18K", 11.4, 14]],
    [["Platinum", "950", 24.0, 17], ["Rose Gold", "18K", 21.0, 17]],
    [["Yellow Gold", "22K", 28.0, 14], ["Rose Gold", "18K", 25.0, 14]],
    [["Yellow Gold", "22K", 44.0, 15], ["Rose Gold", "18K", 40.0, 14]],
    [["Yellow Gold", "18K", 62.0, 17], ["Platinum", "950", 68.0, 17]],
    [["Yellow Gold", "22K", 86.0, 15], ["Rose Gold", "18K", 80.0, 14]],
    [["Yellow Gold", "22K", 104.0, 16], ["Yellow Gold", "18K", 96.0, 15]],
  ];

  return names.map((name, i) => {
    const num = startNum + i;
    const id = `p-${String(num).padStart(3, "0")}`;
    const slug = slugifyName(name);
    const specs = variantTiers[i % variantTiers.length];
    const variants: MetalVariant[] = specs.map(([metal, purity, weight, making], vi) => {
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

    const lowest = Math.min(
      ...specs.map(([metal, purity, weight, making]) => {
        const rate = RATES[`${purity} ${metal}`] ?? 0;
        const metalValue = weight * rate;
        return Math.round((metalValue + (metalValue * making) / 100) * 1.03);
      })
    );

    const hasDiamonds = specs.some(([m]) => m === "Platinum" || m === "Rose Gold");

    return {
      id,
      slug,
      name,
      subtitle: subtitlePool[i % subtitlePool.length],
      description: `Handcrafted ${name.toLowerCase()} from Aurelia's ${categoryLabel.toLowerCase()} archive, finished with BIS-hallmarked purity, fine artisan detailing, and transparent live pricing.`,
      category,
      categoryLabel,
      images: imagesPool[i % imagesPool.length],
      compareAtPrice: i % 4 === 0 ? Math.round((lowest * 1.14) / 100) * 100 : undefined,
      variants,
      bisHallmark: makeHuid(num),
      certifiedDiamonds: hasDiamonds,
      gemstones: gemstonePool[i % gemstonePool.length],
      occasion: [occasionPool[i % occasionPool.length], occasionPool[(i + 2) % occasionPool.length]],
      rating: Number((4.5 + ((i * 3) % 6) * 0.1).toFixed(1)),
      reviewCount: 18 + ((i * 19 + num) % 140),
      isNew: i % 5 === 0,
      isBestSeller: i === 4 || i === 8,
      isBridal: category === "maang-tikka" || i >= 12,
    };
  });
}

export const extraCategories: CategoryInfo[] = [
  {
    slug: "pendants",
    label: "Pendants",
    blurb: "Solitaire drops, lockets & daily charms",
    image: "/images/products/emerald-necklace-1.jpg",
  },
  {
    slug: "chains",
    label: "Chains",
    blurb: "Sleek 22K gold & everyday box chains",
    image: "/images/products/tennis-bracelet-2.jpg",
  },
  {
    slug: "anklets",
    label: "Anklets & Payals",
    blurb: "Silver ghungroo & bridal gold payals",
    image: "/images/products/silver-bracelet-1.jpg",
  },
  {
    slug: "nose-pins",
    label: "Nose Pins",
    blurb: "Diamond studs & traditional naths",
    image: "/images/products/solitaire-ring-2.jpg",
  },
  {
    slug: "maang-tikka",
    label: "Maang Tikkas",
    blurb: "Kundan tikkas, matha pattis & passas",
    image: "/images/products/bridal-set-3.jpg",
  },
  {
    slug: "mens-jewellery",
    label: "Men's Jewellery",
    blurb: "Kadas, signet rings & heritage chains",
    image: "/images/products/bangle-3.jpg",
  },
];

export const extraRawProducts: Omit<Product, "basePrice">[] = [
  ...buildCategoryProducts(
    "pendants",
    "Pendants",
    91,
    [
      ["/images/products/emerald-necklace-1.jpg", "/images/products/emerald-necklace-2.jpg"],
      ["/images/products/mangalsutra-2.jpg", "/images/products/emerald-necklace-1.jpg"],
    ],
    [
      "Silver Lotus Drop Pendant",
      "Oxidised Evil-Eye Charm Pendant",
      "Pearl Teardrop Silver Pendant",
      "Platinum Solitaire Bezel Pendant",
      "Rose Gold Heart Locket Pendant",
      "Diamond Halo Oval Pendant",
      "Lakshmi Coin 22K Pendant",
      "Ruby Floral Gold Pendant",
      "Emerald Pear Drop Pendant",
      "Platinum Infinity Diamond Pendant",
      "Peacock Kundan Medallion Pendant",
      "Antique Temple Coin Pendant",
      "Marquise Diamond Star Pendant",
      "Nizam Emerald Statement Pendant",
      "Royal Polki Heirloom Pendant",
    ],
    [
      "Hand-set pendant for effortless layering",
      "Hallmarked purity with diamond accent",
      "Everyday fine pendant with smooth bail",
    ],
    ["Daily", "Office", "Festive", "Anniversary", "Party"],
    [["Emerald", "Diamonds"], ["Freshwater Pearl"], ["Diamond"], ["Ruby"]]
  ),
  ...buildCategoryProducts(
    "chains",
    "Chains",
    106,
    [
      ["/images/products/tennis-bracelet-2.jpg", "/images/products/tennis-bracelet-1.jpg"],
      ["/images/categories/mangalsutra.jpg", "/images/products/tennis-bracelet-2.jpg"],
    ],
    [
      "Silver Minimalist Snake Chain",
      "Silver Oxidised Curb Link Chain",
      "Sterling Box Weave Everyday Chain",
      "Platinum Slim Cable Link Chain",
      "Rose Gold Whisper Paperclip Chain",
      "Platinum Diamond-Cut Rope Chain",
      "22K Gold Traditional Mugappu Chain",
      "18K Gold Layered Herringbone Chain",
      "Antique Gold Ball Station Chain",
      "Platinum Satin Box Chain",
      "22K Heritage Franco Link Chain",
      "Heavy Gold Venetian Box Chain",
      "Diamond Station Riviera Chain",
      "Royal 22K Thali Gold Chain",
      "Imperial Gold Mariner Link Chain",
    ],
    [
      "Fluidly articulated links for daily wear",
      "Mirror-polished clasp with hallmark tag",
      "Classic silhouette built for pendants",
    ],
    ["Daily", "Office", "Festive", "Casual", "Wedding"],
    [[], ["Diamond Accents"], ["Minimalist Metal"], []]
  ),
  ...buildCategoryProducts(
    "anklets",
    "Anklets & Payals",
    121,
    [
      ["/images/products/silver-bracelet-1.jpg", "/images/products/silver-bracelet-2.jpg"],
      ["/images/products/bangle-2.jpg", "/images/products/silver-bracelet-1.jpg"],
    ],
    [
      "Silver Delicate Ghungroo Payal",
      "Oxidised Banjara Silver Anklet",
      "Silver Pearl Drop Bridal Payal",
      "Platinum Minimalist Charm Anklet",
      "Rose Gold Infinity Bead Anklet",
      "Platinum Link Station Anklet",
      "22K Gold Dainty Ghungroo Payal",
      "18K Gold Floral Charm Anklet",
      "Antique Nakshi Gold Payal Pair",
      "Platinum Sleek Tennis Anklet",
      "Rajasthani Kundan Gold Payal",
      "Heavy Temple Bridal Payal Pair",
      "Diamond Line Couture Anklet",
      "Royal Meenakari Gold Payal Pair",
      "Maharani Heirloom Bridal Payal",
    ],
    [
      "Flexible clasp with soft musical ghungroos",
      "Crafted for all-day festive comfort",
      "Sold as a matched left-right pair",
    ],
    ["Festive", "Wedding", "Daily", "Casual", "Party"],
    [["Silver Beads"], ["Freshwater Pearls"], ["Ruby"], ["Diamonds"]]
  ),
  ...buildCategoryProducts(
    "nose-pins",
    "Nose Pins",
    136,
    [
      ["/images/products/solitaire-ring-2.jpg", "/images/products/studs-2.jpg"],
      ["/images/products/studs-2.jpg", "/images/products/solitaire-ring-2.jpg"],
    ],
    [
      "Silver Floral Bali Nose Ring",
      "Oxidised Tribal Clip-On Nath",
      "Silver Pearl Stud Nose Pin",
      "Platinum Tiny Solitaire Nose Pin",
      "Rose Gold Screw-Back Diamond Pin",
      "Platinum Marquise Leaf Nose Pin",
      "22K Gold Classic Floral Pin",
      "18K Gold Emerald Accent Pin",
      "Maharashtrian Pearl Brahmani Nath",
      "Platinum Halo Sparkle Nose Stud",
      "Kundan Bridal Pearl Chain Nath",
      "Antique Gold Peacock Bridal Nath",
      "Couture Diamond Cluster Nath",
      "Royal Jaipur Polki Bridal Nath",
      "Sovereign Heirloom Bridal Nath",
    ],
    [
      "Feather-light comfort-fit post & closure",
      "Certified sparkle in minimalist silhouette",
      "Traditional screw-back bridal styling",
    ],
    ["Daily", "Wedding", "Festive", "Office", "Party"],
    [["Diamond"], ["Freshwater Pearl"], ["Emerald"], ["Kundan"]]
  ),
  ...buildCategoryProducts(
    "maang-tikka",
    "Maang Tikkas",
    151,
    [
      ["/images/products/bridal-set-3.jpg", "/images/products/kundan-choker-2.jpg"],
      ["/images/products/studs-1.jpg", "/images/products/bridal-set-3.jpg"],
    ],
    [
      "Silver Boho Floral Maang Tikka",
      "Silver Oxidised Coin Tikka",
      "Silver Pearl Crescent Borla",
      "Platinum Minimalist Drop Tikka",
      "Rose Gold Dainty Diamond Tikka",
      "Platinum Floral Halo Tikka",
      "22K Gold Temple Lotus Tikka",
      "18K Gold Emerald Drop Tikka",
      "Rajasthani Pearl Edged Borla",
      "Platinum Bridal Pavé Tikka",
      "Kundan Peacock Bridal Tikka",
      "Hyderabadi Polki Side Passa",
      "Diamond Crescent Bridal Tikka",
      "Royal Matha Patti Bridal Suite",
      "Imperial Polki Heritage Tikka",
    ],
    [
      "Secure hair-hook chain with pearl edging",
      "Artisan kundan & polki bridal craft",
      "Feather-balanced for long wedding wear",
    ],
    ["Wedding", "Festive", "Party", "Engagement"],
    [["Kundan", "Pearls"], ["Emerald"], ["Polki"], ["Diamonds"]]
  ),
  ...buildCategoryProducts(
    "mens-jewellery",
    "Men's Jewellery",
    166,
    [
      ["/images/products/bangle-3.jpg", "/images/products/silver-bracelet-1.jpg"],
      ["/images/products/solitaire-ring-1.jpg", "/images/products/bangle-1.jpg"],
    ],
    [
      "Men's Silver Oxidised Kada",
      "Men's Sterling Curb Bracelet",
      "Men's Textured Silver Signet Ring",
      "Men's Platinum Brushed Band",
      "Men's 18K Rose Gold Tie Band",
      "Men's Platinum Satin Link Chain",
      "Men's 22K Gold Classic Kada",
      "Men's 18K Diamond Studded Ring",
      "Men's Heritage Gold Signet Ring",
      "Men's Platinum Heavy Box Kada",
      "Men's Royal 22K Lion Kada",
      "Men's Antique Gold Chain Suite",
      "Men's Diamond Channel Band",
      "Men's Maharaja Heavy Gold Kada",
      "Men's Sovereign Gold Link Chain",
    ],
    [
      "Solid hallmarked profile with satin polish",
      "Architectural comfort-fit men's luxury",
      "Bold heirloom craft built for longevity",
    ],
    ["Daily", "Office", "Wedding", "Festive", "Party"],
    [[], ["Diamond"], ["Minimalist Metal"], ["Ruby"]]
  ),
];
