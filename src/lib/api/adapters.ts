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

export function mapApiCartItems(
  cart: ApiCart,
  prevItems: CartItem[] = []
): CartItem[] {
  if (!Array.isArray(cart?.items)) return [];
  const prevByProduct = new Map<string, CartItem>();
  for (const p of prevItems) {
    if (p.productId) prevByProduct.set(p.productId, p);
  }

  return cart.items.map((item) => {
    const prod = typeof item.product === "object" && item.product ? item.product : null;
    const productId =
      item.productId || prod?._id || (typeof item.product === "string" ? item.product : "");
    const variantId = item.variantId || productId;
    const prevMatch = prevByProduct.get(productId);

    const itemAny = item as unknown as {
      images?: Array<string | { url?: string }>;
      thumbnail?: string;
      productImage?: string;
      pricing?: { breakdown?: { metalCost?: number; stoneCost?: number } };
    };
    const firstProdImg = prod?.images?.[0];
    const firstItemImg = itemAny.images?.[0];
    const serverImg =
      item.image ||
      itemAny.productImage ||
      itemAny.thumbnail ||
      (typeof firstProdImg === "string" ? firstProdImg : firstProdImg?.url) ||
      (typeof firstItemImg === "string" ? firstItemImg : firstItemImg?.url) ||
      "";
    const prevRealImg =
      prevMatch?.image && prevMatch.image !== "/images/products/kundan-choker-1.jpg"
        ? prevMatch.image
        : "";
    const imageUrl = serverImg || prevRealImg || "";

    // Keep base price (metal + stone) on Cart so Card/Product/Cart all show base price
    // and Checkout adds Making Charges + 3% GST transparently.
    const serverBasePrice =
      itemAny.pricing?.breakdown?.metalCost !== undefined
        ? Math.round(
            (itemAny.pricing.breakdown.metalCost ?? 0) +
              (itemAny.pricing.breakdown.stoneCost ?? 0)
          )
        : 0;
    const unitPrice =
      serverBasePrice > 0
        ? serverBasePrice
        : prevMatch && prevMatch.unitPrice > 0
        ? prevMatch.unitPrice
        : item.unitPrice ?? item.price ?? 0;

    return {
      productId,
      productSlug: item.slug || prod?.slug || prevMatch?.productSlug || "",
      variantId: String(variantId),
      apiItemId: item._id || item.id,
      name: item.name || prod?.name || prevMatch?.name || "Aurelia Piece",
      variantLabel:
        item.variantLabel ||
        (prod ? `${prod.purity} ${apiMetalToUi(prod.metal)}` : "") ||
        prevMatch?.variantLabel ||
        "",
      image: imageUrl,
      unitPrice,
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

  const items = (order.items || []).map((item, idx) => {
    const prod = typeof item.product === "object" && item.product ? item.product : null;
    const img =
      item.image ||
      (typeof prod?.images?.[0] === "string"
        ? prod.images[0]
        : (prod?.images?.[0] as { url?: string } | undefined)?.url) ||
      "";
    const unitPrice = item.unitPrice ?? item.price ?? 0;
    return {
      productId: item.productId || prod?._id || `item-${idx}`,
      productSlug: item.slug || prod?.slug || "",
      variantId: item.variantId || `${order._id}-${idx}`,
      name: item.name || prod?.name || "Aurelia Jewellery",
      variantLabel: item.variantLabel || "",
      image: img,
      unitPrice,
      quantity: item.quantity,
    };
  });

  const computedItemsSubtotal = items.reduce(
    (sum, i) => sum + i.unitPrice * i.quantity,
    0
  );
  const pricingObj = (order as unknown as { pricing?: { subtotal?: number; total?: number; discount?: number } }).pricing;
  const subtotal = order.subtotal ?? pricingObj?.subtotal ?? computedItemsSubtotal;
  const discount = order.discount ?? pricingObj?.discount ?? 0;
  const total =
    order.grandTotal ??
    order.total ??
    pricingObj?.total ??
    Math.max(0, subtotal - discount + (order.gst ?? 0) + (order.shippingFee ?? 0));

  return {
    id: order.orderNumber || order._id,
    apiId: order._id,
    placedAt: order.createdAt || new Date().toISOString(),
    status: normalizeOrderStatus(order.status),
    items,
    subtotal,
    discount,
    total,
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
      : cat.image?.url || ""; // No hardcoded image fallback — loaded strictly from backend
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

  const hallmarkLabel =
    p.bisHallmark ||
    (typeof p.hallmark === "string"
      ? p.hallmark
      : p.hallmark?.huid?.trim()
      ? `HUID: ${p.hallmark.huid.trim()}`
      : p.hallmark?.isBisHallmarked || p.isBisHallmarked
      ? "BIS 916 Hallmarked"
      : "Certified Aurelia Craft");

  return {
    id: p._id,
    slug: p.slug,
    name: p.name,
    subtitle: p.subtitle || `${p.purity} ${apiMetalToUi(p.metal)}`,
    description: p.description || "",
    category: categorySlug,
    categoryLabel,
    images,
    basePrice,
    compareAtPrice: p.compareAtPrice,
    variants: mappedVariants,
    bisHallmark: hallmarkLabel,
    certifiedDiamonds: Boolean(gemstones.some((g) => g.toLowerCase().includes("diamond"))),
    gemstones: gemstones.length > 0 ? gemstones : undefined,
    occasion: p.occasion,
    rating: p.rating ?? 0,
    reviewCount: p.reviewCount ?? 0,
    isBestSeller: p.isBestSeller,
    isBridal: p.isBridal,
    isNew: p.isNew,
  };
}
