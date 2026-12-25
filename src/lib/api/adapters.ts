// src/lib/api/adapters.ts
import type {
  ApiAddress,
  ApiCart,
  ApiCategory,
  ApiMetal,
  ApiOrder,
  ApiProduct,
  ApiWishlist,
} from "@/lib/api/types";
import type {
  CartItem,
  CategoryInfo,
  CategorySlug,
  MetalType,
  Order,
  Product,
  Purity,
  SavedAddress,
} from "@/types/jewellery";

export function apiMetalToUi(metal: ApiMetal): MetalType {
  switch (metal) {
    case "rose_gold":
      return "Rose Gold";
    case "platinum":
      return "Platinum";
    case "silver":
      return "Sterling Silver";
    case "gold":
    case "white_gold":
    case "mixed":
    default:
      return "Yellow Gold";
  }
}

export function uiMetalToApi(metal: string): ApiMetal {
  const m = metal.toLowerCase();
  if (m.includes("rose")) return "rose_gold";
  if (m.includes("platinum")) return "platinum";
  if (m.includes("silver")) return "silver";
  return "gold";
}

export function mapApiAddress(addr: ApiAddress): SavedAddress {
  return {
    id: addr._id,
    label: addr.label || "Home",
    recipient: addr.fullName,
    phone: addr.phone,
    line1: addr.line2 ? `${addr.line1}, ${addr.line2}` : addr.line1,
    city: addr.city,
    state: addr.state,
    pincode: addr.postalCode,
    isDefault: addr.isDefault,
  };
}

export function mapApiCartItems(cart: ApiCart): CartItem[] {
  if (!Array.isArray(cart?.items)) return [];
  return cart.items.map((item) => {
    const prod = typeof item.product === "object" && item.product ? item.product : null;
    const firstImg = prod?.images?.[0];
    const imageUrl =
      item.image ||
      (typeof firstImg === "string" ? firstImg : firstImg?.url) ||
      "/images/products/kundan-choker-1.jpg";
    const productId = item.productId || prod?._id || (typeof item.product === "string" ? item.product : "");
    const variantId = item.variantId || item._id || item.id || productId;
    return {
      productId,
      productSlug: item.slug || prod?.slug || "",
      variantId: String(variantId),
      apiItemId: item._id || item.id,
      name: item.name || prod?.name || "Aurelia Piece",
      variantLabel: item.variantLabel || (prod ? `${prod.purity} ${apiMetalToUi(prod.metal)}` : ""),
      image: imageUrl,
      unitPrice: item.unitPrice ?? item.price ?? 0,
      quantity: item.quantity,
    };
  });
}

export function mapApiWishlistIds(wishlist: ApiWishlist): string[] {
  const raw = wishlist?.items ?? wishlist?.products ?? [];
  return raw
    .map((entry) => {
      if (typeof entry === "string") return entry;
      if ("product" in entry && entry.product) {
        return typeof entry.product === "string" ? entry.product : entry.product._id;
      }
      if ("productId" in entry && entry.productId) return entry.productId;
      return (entry as { _id?: string })._id ?? "";
    })
    .filter(Boolean);
}

function normalizeOrderStatus(status?: string): Order["status"] {
  const s = (status || "").toLowerCase();
  if (s === "delivered") return "Delivered";
  if (s === "shipped") return "Shipped";
  if (s === "processing") return "Crafting";
  if (s === "cancelled" || s === "failed" || s === "expired") return "Cancelled";
  return "Confirmed";
}

export function mapApiOrder(order: ApiOrder): Order {
  const addr = order.shippingAddress;
  const formattedAddr =
    typeof addr === "string"
      ? addr
      : addr
      ? `${addr.fullName}, ${addr.line1}, ${addr.city}, ${addr.state} – ${addr.postalCode}`
      : "Confirmed shipping address";

  return {
    id: order.orderNumber || order._id,
    apiId: order._id,
    placedAt: order.createdAt || new Date().toISOString(),
    status: normalizeOrderStatus(order.status),
    items: (order.items || []).map((item, idx) => {
      const prod = typeof item.product === "object" && item.product ? item.product : null;
      const img =
        item.image ||
        (typeof prod?.images?.[0] === "string"
          ? prod.images[0]
          : (prod?.images?.[0] as { url?: string } | undefined)?.url) ||
        "/images/products/kundan-choker-1.jpg";
      return {
        productId: item.productId || prod?._id || `item-${idx}`,
        productSlug: item.slug || prod?.slug || "",
        variantId: item.variantId || `${order._id}-${idx}`,
        name: item.name || prod?.name || "Aurelia Jewellery",
        variantLabel: item.variantLabel || "",
        image: img,
        unitPrice: item.unitPrice ?? item.price ?? 0,
        quantity: item.quantity,
      };
    }),
    subtotal: order.subtotal ?? 0,
    discount: order.discount ?? 0,
    total: order.grandTotal ?? order.total ?? 0,
    promoCode: order.couponCode ?? null,
    shippingAddress: formattedAddr,
    trackingNumber: order.tracking?.trackingNumber,
    trackingUrl: order.tracking?.url,
    carrier: order.tracking?.carrier,
  };
}

export function mapApiCategory(cat: ApiCategory): CategoryInfo {
  const imageUrl =
    typeof cat.image === "string"
      ? cat.image
      : cat.image?.url || "/images/categories/necklaces.jpg";
  return {
    slug: cat.slug as CategorySlug,
    label: cat.name,
    blurb: cat.description || "",
    image: imageUrl,
  };
}

export function mapApiProduct(p: ApiProduct): Product {
  const catObj = typeof p.category === "object" && p.category ? p.category : null;
  const categorySlug = (catObj?.slug || "necklaces") as CategorySlug;
  const categoryLabel = catObj?.name || "Collection";
  const images = (p.images || [])
    .map((img) => (typeof img === "string" ? img : img?.url || ""))
    .filter(Boolean);
  const fallbackImages = images.length > 0 ? images : ["/images/products/kundan-choker-1.jpg"];

  const mappedVariants =
    Array.isArray(p.variants) && p.variants.length > 0
      ? p.variants.map((v, idx) => ({
          id: v._id || v.id || `${p._id}-v-${idx}`,
          metal: apiMetalToUi(v.metal || p.metal),
          purity: (v.purity || p.purity || "22K") as Purity,
          netWeightGrams: v.netWeightGrams ?? p.weights?.netWeightGrams ?? 0,
          ratePerGram: 0,
          makingChargePercent: v.makingChargePercent ?? v.makingCharges?.value ?? 0,
          sku: v.sku || p.sku,
          inStock: v.stock !== undefined ? v.stock > 0 : (p.stock ?? 1) > 0,
        }))
      : [
          {
            id: p._id,
            metal: apiMetalToUi(p.metal),
            purity: (p.purity || "22K") as Purity,
            netWeightGrams: p.weights?.netWeightGrams ?? 0,
            ratePerGram: 0,
            makingChargePercent: p.makingCharges?.value ?? 0,
            sku: p.sku,
            inStock: (p.stock ?? 1) > 0,
          },
        ];

  const basePrice = Math.round(
    p.basePrice ?? p.pricing?.finalPrice ?? p.pricing?.total ?? p.price ?? 0
  );

  const gemstones = (p.stones || [])
    .map((s) => (typeof s === "string" ? s : s?.name || ""))
    .filter(Boolean);

  return {
    id: p._id,
    slug: p.slug,
    name: p.name,
    subtitle: p.subtitle || `${p.purity} ${apiMetalToUi(p.metal)}`,
    description: p.description || "",
    category: categorySlug,
    categoryLabel,
    images: fallbackImages,
    basePrice,
    compareAtPrice: p.compareAtPrice,
    variants: mappedVariants,
    bisHallmark: p.bisHallmark || p.hallmark || "BIS 916 Hallmarked",
    certifiedDiamonds: Boolean(gemstones.some((g) => g.toLowerCase().includes("diamond"))),
    gemstones: gemstones.length > 0 ? gemstones : undefined,
    occasion: p.occasion,
    rating: p.rating ?? 4.8,
    reviewCount: p.reviewCount ?? 0,
    isBestSeller: p.isBestSeller,
    isBridal: p.isBridal,
    isNew: p.isNew,
  };
}
