// src/lib/api/adapters.ts
import type {
  ApiAddress,
  ApiCart,
  ApiMetal,
  ApiOrder,
  ApiWishlist,
} from "@/lib/api/types";
import type { CartItem, MetalType, Order, SavedAddress } from "@/types/jewellery";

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
