// src/lib/api/services.ts
import { apiRequest } from "@/lib/api/client";
import type {
  ApiAddress,
  ApiAddressInput,
  ApiAppointment,
  ApiAuthPayload,
  ApiCart,
  ApiCategory,
  ApiCheckoutOrderResponse,
  ApiCheckoutSummary,
  ApiCmsItem,
  ApiCmsType,
  ApiCoupon,
  ApiEnquiry,
  ApiExchangeRequest,
  ApiForgotPasswordPayload,
  ApiGstType,
  ApiHealthData,
  ApiMetal,
  ApiOrder,
  ApiOrderListResponse,
  ApiPricingResponse,
  ApiProduct,
  ApiProductListResponse,
  ApiRate,
  ApiRateHistory,
  ApiReturnRequest,
  ApiReview,
  ApiReviewListResponse,
  ApiShippingCheck,
  ApiStorefrontCms,
  ApiSupportTicket,
  ApiUser,
  ApiWishlist,
} from "@/lib/api/types";

// 1. Health
export const healthApi = {
  check: () => apiRequest<ApiHealthData>("/health"),
};

// 2–7. Authentication
export const authApi = {
  me: () => apiRequest<{ user: ApiUser }>("/auth/me", { auth: true }),
  register: (body: { name: string; email: string; phone?: string; password: string }) =>
    apiRequest<ApiAuthPayload>("/auth/register", { method: "POST", body }),
  login: (body: { email: string; password: string }) =>
    apiRequest<ApiAuthPayload>("/auth/login", { method: "POST", body }),
  refresh: () =>
    apiRequest<ApiAuthPayload>("/auth/refresh", { method: "POST", skipRefresh: true }),
  logout: (allSessions = false) =>
    apiRequest<null>("/auth/logout", {
      method: "POST",
      body: allSessions ? { allSessions: true } : {},
      skipRefresh: true,
    }),
  forgotPassword: (email: string) =>
    apiRequest<ApiForgotPasswordPayload>("/auth/forgot-password", {
      method: "POST",
      body: { email },
    }),
  resetPassword: (body: { token: string; password: string }) =>
    apiRequest<null>("/auth/reset-password", { method: "POST", body }),
};

// 8–13. Customer Profile & Addresses
export const usersApi = {
  getMe: () => apiRequest<{ user: ApiUser }>("/users/me", { auth: true }),
  updateMe: (body: {
    name?: string;
    email?: string;
    phone?: string;
    ringSize?: string;
    occasionDate?: string;
  }) =>
    apiRequest<{ user: ApiUser }>("/users/me", { method: "PATCH", body, auth: true }),
  getAddresses: () =>
    apiRequest<{ addresses: ApiAddress[] }>("/users/me/addresses", { auth: true }),
  addAddress: (body: ApiAddressInput) =>
    apiRequest<{ addresses: ApiAddress[] }>("/users/me/addresses", {
      method: "POST",
      body,
      auth: true,
    }),
  updateAddress: (addressId: string, body: Partial<ApiAddressInput>) =>
    apiRequest<{ addresses: ApiAddress[] }>(`/users/me/addresses/${addressId}`, {
      method: "PATCH",
      body,
      auth: true,
    }),
  deleteAddress: (addressId: string) =>
    apiRequest<{ addresses: ApiAddress[] }>(`/users/me/addresses/${addressId}`, {
      method: "DELETE",
      auth: true,
    }),
};

// 16–17. Public Categories
export const categoriesApi = {
  list: () => apiRequest<{ categories: ApiCategory[] }>("/categories"),
  getByIdOrSlug: (idOrSlug: string) =>
    apiRequest<{ category: ApiCategory }>(`/categories/${idOrSlug}`),
};

// 22–23. Public Products
export interface ProductQueryParams {
  page?: number;
  limit?: number;
  q?: string;
  search?: string;
  category?: string;
  metal?: ApiMetal;
  purity?: string;
  occasion?: string;
  isBisHallmarked?: boolean;
  isFeatured?: boolean;
  isBestSeller?: boolean;
  isBridal?: boolean;
  isNew?: boolean;
  inStock?: boolean;
  sort?:
    | "newest"
    | "oldest"
    | "name_asc"
    | "name_desc"
    | "weight_asc"
    | "weight_desc"
    | "price_asc"
    | "price_desc"
    | "rating";
  minWeight?: number;
  maxWeight?: number;
  minPrice?: number;
  maxPrice?: number;
}

export const productsApi = {
  list: (query?: ProductQueryParams) =>
    apiRequest<ApiProductListResponse>("/products", {
      query: query as Record<string, string | number | boolean | undefined>,
    }),
  getBySlug: (slug: string) =>
    apiRequest<{ product: ApiProduct }>(`/products/${slug}`),
  getRelated: (slug: string) =>
    apiRequest<{ products: ApiProduct[] }>(`/products/${slug}/related`),
};

// 27–28. Public Metal Rates
export const ratesApi = {
  list: (query?: { metal?: ApiMetal; purity?: string }) =>
    apiRequest<{ rates: ApiRate[] }>("/rates", { query }),
  getHistory: (metal: ApiMetal, purity: string) =>
    apiRequest<ApiRateHistory>(`/rates/${metal}/${encodeURIComponent(purity)}/history`),
};

// 30. Server-side Pricing Breakup
export const pricingApi = {
  getBreakup: (body: {
    productId?: string;
    slug?: string;
    variantId?: string;
    quantity?: number;
    shippingFee?: number;
    gstType?: ApiGstType;
    discount?: { type: "flat" | "percentage"; value: number };
  }) => apiRequest<ApiPricingResponse>("/pricing/breakup", { method: "POST", body }),
};

// 31–37. Customer Cart & Coupons
export const cartApi = {
  get: (gstType: ApiGstType = "cgst_sgst") =>
    apiRequest<{ cart: ApiCart }>("/cart", { auth: true, query: { gstType } }),
  merge: (
    items: Array<{ productId: string; variantId?: string | null; quantity?: number }>
  ) =>
    apiRequest<{ cart: ApiCart }>("/cart/merge", {
      method: "POST",
      body: { items },
      auth: true,
    }),
  addItem: (
    body: { productId: string; variantId?: string | null; quantity?: number },
    gstType: ApiGstType = "cgst_sgst"
  ) =>
    apiRequest<{ cart: ApiCart }>("/cart/items", {
      method: "POST",
      body,
      auth: true,
      query: { gstType },
    }),
  updateItem: (itemId: string, quantity: number, gstType: ApiGstType = "cgst_sgst") =>
    apiRequest<{ cart: ApiCart }>(`/cart/items/${itemId}`, {
      method: "PATCH",
      body: { quantity },
      auth: true,
      query: { gstType },
    }),
  removeItem: (itemId: string, gstType: ApiGstType = "cgst_sgst") =>
    apiRequest<{ cart: ApiCart }>(`/cart/items/${itemId}`, {
      method: "DELETE",
      auth: true,
      query: { gstType },
    }),
  clear: (gstType: ApiGstType = "cgst_sgst") =>
    apiRequest<{ cart: ApiCart }>("/cart", {
      method: "DELETE",
      auth: true,
      query: { gstType },
    }),
  applyCoupon: (code: string, gstType: ApiGstType = "cgst_sgst") =>
    apiRequest<{ cart: ApiCart }>("/cart/coupon", {
      method: "POST",
      body: { code },
      auth: true,
      query: { gstType },
    }),
  removeCoupon: (gstType: ApiGstType = "cgst_sgst") =>
    apiRequest<{ cart: ApiCart }>("/cart/coupon", {
      method: "DELETE",
      auth: true,
      query: { gstType },
    }),
};

// 38–40. Customer Wishlist
export const wishlistApi = {
  get: () => apiRequest<{ wishlist: ApiWishlist }>("/wishlist", { auth: true }),
  addItem: (productId: string) =>
    apiRequest<{ wishlist: ApiWishlist }>("/wishlist/items", {
      method: "POST",
      body: { productId },
      auth: true,
    }),
  removeItem: (productId: string) =>
    apiRequest<{ wishlist: ApiWishlist }>(`/wishlist/items/${productId}`, {
      method: "DELETE",
      auth: true,
    }),
};

// Public Coupons
export const couponsApi = {
  listActive: () => apiRequest<{ coupons: ApiCoupon[] }>("/coupons/active"),
};

// Public Shipping Serviceability
export const shippingApi = {
  check: (pincode: string) =>
    apiRequest<ApiShippingCheck>("/shipping/check", { query: { pincode } }),
};

// Public Storefront CMS
export const cmsApi = {
  getStorefront: () =>
    apiRequest<ApiStorefrontCms>("/cms/storefront"),
  getByType: (type: ApiCmsType) =>
    apiRequest<{ items?: ApiCmsItem[] } | ApiCmsItem[]>(`/cms/${type}`),
  getBanners: (placement: "hero" | "promo") =>
    apiRequest<{ banners?: ApiCmsItem[]; items?: ApiCmsItem[] }>("/banners", {
      query: { placement },
    }),
  getReels: () =>
    apiRequest<{ reels?: ApiCmsItem[]; stories?: ApiCmsItem[]; items?: ApiCmsItem[] }>("/reels"),
  getStories: () =>
    apiRequest<{ stories?: ApiCmsItem[]; reels?: ApiCmsItem[]; items?: ApiCmsItem[] }>("/stories"),
  getOccasions: () =>
    apiRequest<{ occasions?: ApiCmsItem[]; items?: ApiCmsItem[] }>("/occasions"),
  getSocialLinks: () =>
    apiRequest<{ items?: ApiCmsItem[]; socialLinks?: ApiCmsItem[] } | ApiCmsItem[]>(
      "/cms/social-links"
    ),
};

// 45–46. Checkout
export interface CheckoutBody {
  addressId?: string;
  shippingAddress?: ApiAddressInput;
  gstType?: ApiGstType;
  paymentMethod?: "razorpay" | "cod";
  deliverySpeed?: "standard" | "express";
  giftNote?: string;
  shippingFee?: number;
  idempotencyKey?: string;
}

export const checkoutApi = {
  getSummary: (body: CheckoutBody) =>
    apiRequest<ApiCheckoutSummary>("/checkout/summary", {
      method: "POST",
      body,
      auth: true,
    }),
  createOrder: (body: CheckoutBody, idempotencyKey?: string) =>
    apiRequest<ApiCheckoutOrderResponse>("/checkout/orders", {
      method: "POST",
      body,
      auth: true,
      headers: idempotencyKey ? { "Idempotency-Key": idempotencyKey } : undefined,
    }),
};

// 48–49. Payments (Razorpay verification / failure)
export const paymentsApi = {
  verify: (body: {
    razorpayOrderId: string;
    razorpayPaymentId: string;
    razorpaySignature: string;
  }) =>
    apiRequest<{ order: ApiOrder; payment: Record<string, unknown> }>("/payments/verify", {
      method: "POST",
      body,
      auth: true,
    }),
  failure: (body: {
    razorpayOrderId: string;
    status: "failed" | "cancelled";
    reason?: string;
  }) =>
    apiRequest<{ order: ApiOrder; payment: Record<string, unknown> }>("/payments/failure", {
      method: "POST",
      body,
      auth: true,
    }),
};

// 53–59. Customer Orders
export const ordersApi = {
  list: (query?: { page?: number; limit?: number; status?: string }) =>
    apiRequest<ApiOrderListResponse>("/orders", { auth: true, query }),
  getById: (id: string) =>
    apiRequest<{ order: ApiOrder }>(`/orders/${id}`, { auth: true }),
  getTracking: (id: string) =>
    apiRequest<Record<string, unknown>>(`/orders/${id}/tracking`, { auth: true }),
  getInvoice: (id: string) =>
    apiRequest<{ invoice: Record<string, unknown> }>(`/orders/${id}/invoice`, { auth: true }),
  cancel: (id: string, reason?: string) =>
    apiRequest<{ order: ApiOrder }>(`/orders/${id}/cancel`, {
      method: "POST",
      body: reason ? { reason } : {},
      auth: true,
    }),
  requestReturn: (id: string, reason: string) =>
    apiRequest<{ returnRequest: ApiReturnRequest }>(`/orders/${id}/return`, {
      method: "POST",
      body: { reason },
      auth: true,
    }),
  requestExchange: (id: string, reason: string) =>
    apiRequest<{ exchangeRequest: ApiExchangeRequest }>(`/orders/${id}/exchange`, {
      method: "POST",
      body: { reason },
      auth: true,
    }),
};

// 61–64. Product Reviews
export const reviewsApi = {
  listByProduct: (productId: string, query?: { page?: number; limit?: number }) =>
    apiRequest<ApiReviewListResponse>(`/reviews/product/${productId}`, { query }),
  create: (body: { productId: string; rating: number; title?: string; comment: string }) =>
    apiRequest<{ review: ApiReview }>("/reviews", { method: "POST", body, auth: true }),
  update: (id: string, body: { rating?: number; title?: string; comment?: string }) =>
    apiRequest<{ review: ApiReview }>(`/reviews/${id}`, {
      method: "PATCH",
      body,
      auth: true,
    }),
  remove: (id: string) =>
    apiRequest<null>(`/reviews/${id}`, { method: "DELETE", auth: true }),
};

// 66–68. Customer Appointments
export const appointmentsApi = {
  create: (body: {
    type: string;
    preferredDate: string;
    timeSlot: string;
    storeLocation?: string;
    notes?: string;
  }) =>
    apiRequest<{ appointment: ApiAppointment }>("/appointments", {
      method: "POST",
      body,
      auth: true,
    }),
  list: () =>
    apiRequest<{ appointments: ApiAppointment[] }>("/appointments", { auth: true }),
  cancel: (id: string) =>
    apiRequest<{ appointment: ApiAppointment }>(`/appointments/${id}/cancel`, {
      method: "POST",
      auth: true,
    }),
};

// 70–71. Public Enquiries
export const enquiriesApi = {
  create: (body: {
    name: string;
    email: string;
    phone?: string;
    subject: string;
    message: string;
  }) => apiRequest<{ enquiry: ApiEnquiry }>("/enquiries", { method: "POST", body }),
  track: (ticketNumber: string, email: string) =>
    apiRequest<{ enquiry: ApiEnquiry }>(`/enquiries/track/${encodeURIComponent(ticketNumber)}`, {
      query: { email },
    }),
};

// 75–77. Customer Support Tickets
export const supportApi = {
  create: (body: {
    orderId?: string;
    category?: "order" | "payment" | "product" | "return_exchange" | "general";
    subject: string;
    description: string;
    priority?: "low" | "medium" | "high";
  }) =>
    apiRequest<{ ticket: ApiSupportTicket }>("/support", {
      method: "POST",
      body,
      auth: true,
    }),
  list: () => apiRequest<{ tickets: ApiSupportTicket[] }>("/support", { auth: true }),
  getById: (id: string) =>
    apiRequest<{ ticket: ApiSupportTicket }>(`/support/${id}`, { auth: true }),
};
