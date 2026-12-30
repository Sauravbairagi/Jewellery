// src/lib/api/types.ts

export interface ApiResponse<T> {
  success: boolean;
  statusCode: number;
  message: string;
  data: T;
}

export interface ApiFieldError {
  field: string;
  message: string;
}

export interface ApiErrorPayload {
  success: false;
  statusCode: number;
  message: string;
  errors?: ApiFieldError[];
}

export interface ApiPagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export type ApiMetal = "gold" | "silver" | "platinum" | "rose_gold" | "white_gold" | "mixed";
export type ApiGstType = "cgst_sgst" | "igst";

export interface ApiHealthData {
  status: string;
  environment?: string;
  database?: string;
  uptime?: number;
  timestamp?: string;
}

export interface ApiUser {
  _id: string;
  id?: string;
  name: string;
  email: string;
  phone?: string;
  ringSize?: string;
  occasionDate?:
    | string
    | { birthday?: string | null; anniversary?: string | null }
    | null;
  role?: "customer" | "admin";
  isActive?: boolean;
  createdAt?: string;
}

export interface ApiAuthPayload {
  user: ApiUser;
  accessToken: string;
}

export interface ApiForgotPasswordPayload {
  /** Temporary testing fields returned until email/SMTP is connected in production. */
  resetToken?: string;
  expiresAt?: string;
}

export interface ApiAddress {
  _id: string;
  label?: string;
  fullName: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  postalCode: string;
  country?: string;
  isDefault?: boolean;
}

export interface ApiAddressInput {
  label?: string;
  fullName: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  postalCode: string;
  country?: string;
  isDefault?: boolean;
}

export interface ApiCategory {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string | { url?: string; alt?: string };
  parent?: string | null;
  isActive?: boolean;
  displayOrder?: number;
}

export interface ApiProductVariant {
  _id?: string;
  id?: string;
  sku?: string;
  metal?: ApiMetal;
  purity?: string;
  netWeightGrams?: number;
  grossWeightGrams?: number;
  makingChargePercent?: number;
  makingCharges?: {
    type: "flat" | "per_gram" | "percentage";
    value: number;
  };
  stock?: number;
  price?: number;
}

export interface ApiProduct {
  _id: string;
  sku: string;
  name: string;
  slug: string;
  description?: string;
  subtitle?: string;
  category: string | { _id: string; name?: string; slug?: string };
  metal: ApiMetal;
  purity: string;
  weights?: {
    grossWeightGrams?: number;
    netWeightGrams?: number;
    stoneWeightGrams?: number;
  };
  makingCharges?: {
    type: "flat" | "per_gram" | "percentage";
    value: number;
  };
  stones?: Array<{ name?: string; weight?: number } | string>;
  hallmark?:
    | string
    | {
        isBisHallmarked?: boolean;
        huid?: string;
        bisLicenseNumber?: string;
        assayCenter?: string;
      };
  images?: Array<string | { url?: string }>;
  variants?: ApiProductVariant[];
  stock?: number;
  status?: "draft" | "active" | "inactive" | "archived";
  isFeatured?: boolean;
  isBestSeller?: boolean;
  isBridal?: boolean;
  isNew?: boolean;
  isBisHallmarked?: boolean;
  occasion?: string[];
  bisHallmark?: string;
  rating?: number;
  reviewCount?: number;
  basePrice?: number;
  compareAtPrice?: number;
  price?: number;
  pricing?: ApiPricingBreakup;
}

export interface ApiProductListResponse {
  products: ApiProduct[];
  pagination?: ApiPagination;
}

export interface ApiRate {
  _id?: string;
  metal: ApiMetal;
  purity: string;
  ratePerGram: number;
  source?: string;
  effectiveDate?: string;
  isActive?: boolean;
  note?: string;
}

export interface ApiRateHistory {
  metal: ApiMetal;
  purity: string;
  currentRatePerGram: number;
  history: Array<{
    _id?: string;
    ratePerGram: number;
    source?: string;
    effectiveDate?: string;
    changedAt?: string;
    note?: string;
  }>;
}

export interface ApiPricingBreakup {
  currency?: string;
  quantity?: number;
  ratePerGram?: number;
  netWeightGrams?: number;
  metalValue?: number;
  makingCharges?: number | { type?: string; rateOrValue?: number; amount?: number };
  stoneValue?: number;
  subtotal?: number;
  discount?: number;
  taxableValue?: number;
  gst?:
    | number
    | {
        type?: string;
        ratePercent?: number;
        cgst?: number;
        sgst?: number;
        igst?: number;
        totalGst?: number;
      };
  cgst?: number;
  sgst?: number;
  igst?: number;
  shippingFee?: number;
  total?: number;
  finalPrice?: number;
  breakdown?: {
    metalCost?: number;
    stoneCost?: number;
    makingCharges?: { type?: string; rateOrValue?: number; amount?: number } | number;
    unitSubtotal?: number;
    subtotal?: number;
    discount?: number;
    taxableAmount?: number;
    gst?: {
      type?: string;
      ratePercent?: number;
      cgst?: number;
      sgst?: number;
      igst?: number;
      totalGst?: number;
    };
    shipping?: number;
  };
}

export interface ApiPricingResponse {
  product: ApiProduct;
  rate: ApiRate;
  pricing: ApiPricingBreakup;
}

export interface ApiCartItem {
  _id?: string;
  id?: string;
  productId?: string;
  product?: ApiProduct | string;
  variantId?: string | null;
  name?: string;
  slug?: string;
  image?: string;
  variantLabel?: string;
  quantity: number;
  unitPrice?: number;
  price?: number;
  lineTotal?: number;
}

export interface ApiCart {
  _id?: string;
  items: ApiCartItem[];
  coupon?: { code: string; discount?: number; label?: string } | null;
  subtotal?: number;
  discount?: number;
  gst?: number;
  total?: number;
  grandTotal?: number;
}

export interface ApiWishlist {
  _id?: string;
  items?: Array<ApiProduct | { product?: ApiProduct | string; productId?: string } | string>;
  products?: Array<ApiProduct | string>;
}

export interface ApiCheckoutSummary {
  cart?: ApiCart;
  address?: ApiAddress;
  pricing?: ApiPricingBreakup;
  subtotal?: number;
  discount?: number;
  shippingFee?: number;
  total?: number;
}

export interface ApiCheckoutOrderResponse {
  order: ApiOrder;
  payment?: {
    _id?: string;
    razorpayOrderId?: string;
    amount?: number;
    currency?: string;
    status?: string;
  };
  razorpay?: {
    keyId?: string;
    orderId?: string;
    amount?: number;
    currency?: string;
  };
  razorpayOrderId?: string;
  keyId?: string;
  amount?: number;
  currency?: string;
}

export interface ApiOrderItem {
  product?: ApiProduct | string;
  productId?: string;
  slug?: string;
  variantId?: string | null;
  name?: string;
  variantLabel?: string;
  image?: string;
  quantity: number;
  unitPrice?: number;
  price?: number;
  lineTotal?: number;
}

export interface ApiOrder {
  _id: string;
  orderNumber?: string;
  createdAt?: string;
  status?: string;
  paymentStatus?: string;
  items?: ApiOrderItem[];
  subtotal?: number;
  discount?: number;
  shippingFee?: number;
  gst?: number;
  total?: number;
  grandTotal?: number;
  couponCode?: string | null;
  shippingAddress?: ApiAddress | string;
  tracking?: {
    carrier?: string;
    trackingNumber?: string;
    url?: string;
    status?: string;
  };
}

export interface ApiOrderListResponse {
  orders: ApiOrder[];
  pagination?: ApiPagination;
}

export interface ApiReturnRequest {
  _id: string;
  status?: string;
  refundStatus?: string;
  reason?: string;
  createdAt?: string;
}

export interface ApiExchangeRequest {
  _id: string;
  status?: string;
  reason?: string;
  valuation?: { exchangeValue?: number };
  createdAt?: string;
}

export interface ApiReview {
  _id: string;
  product?: string;
  user?: { _id?: string; name?: string } | string;
  rating: number;
  title?: string;
  comment: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ApiReviewListResponse {
  reviews: ApiReview[];
  pagination?: ApiPagination;
}

export interface ApiAppointment {
  _id: string;
  type: string;
  preferredDate: string;
  timeSlot: string;
  storeLocation?: string;
  notes?: string;
  status?: string;
  adminNote?: string;
  createdAt?: string;
}

export interface ApiEnquiry {
  _id?: string;
  ticketNumber?: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  status?: string;
  adminResponse?: string;
  createdAt?: string;
}

export interface ApiSupportTicket {
  _id: string;
  ticketNumber?: string;
  orderId?: string;
  category?: "order" | "payment" | "product" | "return_exchange" | "general";
  subject: string;
  description: string;
  priority?: "low" | "medium" | "high";
  status?: "open" | "in_progress" | "resolved" | "closed";
  adminNote?: string;
  createdAt?: string;
}

export interface ApiCoupon {
  _id: string;
  code: string;
  description?: string;
  discountType: "percentage" | "fixed";
  discountValue: number;
  maxDiscount?: number;
  minOrderAmount?: number;
  startsAt?: string;
  expiresAt?: string;
  isActive?: boolean;
}

export interface ApiShippingCheck {
  pincode: string;
  serviceable?: boolean;
  available?: boolean;
  estimatedDays?: string | number;
  edd?: string;
  codAvailable?: boolean;
  expressAvailable?: boolean;
  shippingFee?: number;
  message?: string;
}

export type ApiCmsType =
  | "hero-banners"
  | "promo-banners"
  | "occasions"
  | "style-stories"
  | "trust-cards"
  | "announcements"
  | "social-links";

export interface ApiCmsItem {
  _id: string;
  type?: ApiCmsType;
  title: string;
  subtitle?: string;
  description?: string;
  imageUrl?: string;
  videoUrl?: string;
  linkUrl?: string;
  ctaText?: string;
  badge?: string;
  icon?: string;
  displayOrder?: number;
  isActive?: boolean;
  metadata?: Record<string, unknown>;
}

export type ApiStorefrontCms = Partial<Record<ApiCmsType, ApiCmsItem[]>>;
