// src/types/jewellery.ts

export type MetalType = "Yellow Gold" | "Rose Gold" | "Platinum" | "Sterling Silver";

export type Purity = "18K" | "22K" | "24K" | "950" | "925";

export type CategorySlug =
  | "rings"
  | "necklaces"
  | "earrings"
  | "bangles-bracelets"
  | "mangalsutras"
  | "bridal-sets"
  | "pendants"
  | "chains"
  | "anklets"
  | "nose-pins"
  | "maang-tikka"
  | "mens-jewellery";

export interface MetalVariant {
  id: string;
  metal: MetalType;
  purity: Purity;
  netWeightGrams: number;
  /** Price per gram of the metal at this purity, in INR */
  ratePerGram: number;
  makingChargePercent: number;
  /** Optional fixed making charge override in INR */
  makingChargeFlat?: number;
  sku: string;
  inStock: boolean;
}

export interface PriceBreakup {
  metalValue: number;
  makingCharges: number;
  gst: number;
  finalPrice: number;
  netWeightGrams: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  category: CategorySlug;
  categoryLabel: string;
  images: string[];
  basePrice: number; // lowest variant final price, INR
  compareAtPrice?: number;
  variants: MetalVariant[];
  bisHallmark: string; // e.g. "HUID: 6XK9A2"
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

export interface CartItem {
  productId: string;
  productSlug: string;
  variantId: string;
  /** Backend cart line-item _id when synced with /api/v1/cart */
  apiItemId?: string;
  name: string;
  variantLabel: string;
  image: string;
  unitPrice: number;
  quantity: number;
}

export interface CategoryInfo {
  slug: CategorySlug;
  label: string;
  blurb: string;
  image: string;
}

export interface SavedAddress {
  id: string;
  label: string;
  recipient: string;
  phone: string;
  line1: string;
  city: string;
  state: string;
  pincode: string;
  isDefault?: boolean;
}

export interface UserProfile {
  fullName: string;
  email: string;
  phone: string;
  ringSize: string;
  occasionDate: string;
}

export interface Order {
  id: string;
  /** Backend Mongo _id when fetched from /api/v1/orders */
  apiId?: string;
  placedAt: string;
  status: "Confirmed" | "Crafting" | "Shipped" | "Delivered" | "Cancelled";
  items: CartItem[];
  subtotal: number;
  discount: number;
  total: number;
  promoCode: string | null;
  shippingAddress: string;
  trackingNumber?: string;
  trackingUrl?: string;
  carrier?: string;
}