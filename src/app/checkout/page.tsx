// src/app/checkout/page.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
// import { computePriceBreakup, products as catalogProducts } from "@/data/products"; // Hardcoded fallback disabled — pricing comes from backend
import {
  cartApi,
  checkoutApi,
  couponsApi,
  paymentsApi,
  pricingApi,
  shippingApi,
} from "@/lib/api/services";
import { parseApiPricingBreakup } from "@/lib/api/useLiveRates";
import { ApiError } from "@/lib/api/client";
import { isMongoId, realVariantId, useStore } from "@/lib/store";
import { formatINR } from "@/lib/formatters";
import type { ApiCoupon, ApiShippingCheck } from "@/lib/api/types";
import type { Order, PriceBreakup } from "@/types/jewellery";

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void;
      on: (event: string, cb: (res: { error?: { description?: string } }) => void) => void;
    };
  }
}

function loadRazorpayScript(): Promise<boolean> {
  if (typeof window === "undefined") return Promise.resolve(false);
  if (window.Razorpay) return Promise.resolve(true);
  return new Promise((resolve) => {
    const existing = document.getElementById("razorpay-checkout-js");
    if (existing) {
      existing.addEventListener("load", () => resolve(true));
      existing.addEventListener("error", () => resolve(false));
      return;
    }
    const script = document.createElement("script");
    script.id = "razorpay-checkout-js";
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

type PaymentMethod = "upi" | "card" | "netbanking" | "cod";

export default function CheckoutPage() {
  const {
    cart,
    cartCount,
    subtotal,
    discount,
    total,
    promo,
    promoLabel,
    applyPromo,
    removePromo,
    profile,
    addresses,
    isAuthenticated,
    authChecked,
    refreshAccountData,
  } = useStore();

  // Contact fields (prefilled from profile when available)
  const [fullName, setFullName] = useState(profile.fullName);
  const [email, setEmail] = useState(profile.email);
  const [phone, setPhone] = useState(profile.phone);

  // Address selection
  const defaultAddr = addresses.find((a) => a.isDefault) ?? addresses[0];
  const [selectedAddressId, setSelectedAddressId] = useState<string>(
    defaultAddr?.id ?? "new"
  );
  const [addrLabel, setAddrLabel] = useState("Home");
  const [line1, setLine1] = useState("");
  const [city, setCity] = useState("");
  const [stateName, setStateName] = useState("");
  const [pincode, setPincode] = useState("");
  const [saveToProfile, setSaveToProfile] = useState(true);

  // Delivery & Payment
  const [deliverySpeed, setDeliverySpeed] = useState<"standard" | "express">("standard");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cod");
  const [upiId, setUpiId] = useState("");
  const [giftNote, setGiftNote] = useState("");

  // Promo & Shipping check
  const [promoCode, setPromoCode] = useState("");
  const [promoError, setPromoError] = useState("");
  const [activeCoupons, setActiveCoupons] = useState<ApiCoupon[]>([]);
  const [shippingCheck, setShippingCheck] = useState<ApiShippingCheck | null>(null);
  const [shippingCheckMsg, setShippingCheckMsg] = useState("");
  // Live per-item pricing breakup so Checkout ALWAYS displays Base Price + Making Charges + GST
  const [itemBreakups, setItemBreakups] = useState<Record<string, PriceBreakup>>({});

  useEffect(() => {
    const mongoItems = cart.filter((c) => isMongoId(c.productId));
    if (mongoItems.length === 0) return;
    let active = true;
    Promise.allSettled(
      mongoItems.map((c) =>
        pricingApi
          .getBreakup({
            productId: c.productId,
            variantId: realVariantId(c.variantId, c.productId),
            quantity: c.quantity,
            gstType: "cgst_sgst",
          })
          .then(({ pricing }) => ({
            key: c.variantId,
            breakup: parseApiPricingBreakup(pricing, {
              metalValue: c.unitPrice * c.quantity,
              makingCharges: 0,
              gst: 0,
              finalPrice: c.unitPrice * c.quantity,
              netWeightGrams: 0,
            }),
          }))
      )
    ).then((results) => {
      if (!active) return;
      const map: Record<string, PriceBreakup> = {};
      results.forEach((r) => {
        if (r.status === "fulfilled") {
          map[r.value.key] = r.value.breakup;
        }
      });
      if (Object.keys(map).length > 0) {
        setItemBreakups((prev) => ({ ...prev, ...map }));
      }
    });
    return () => {
      active = false;
    };
  }, [cart]);

  const checkoutTotals = useMemo(() => {
    let baseTotal = 0;
    let makingTotal = 0;
    let gstTotal = 0;
    const perItem: Record<
      string,
      { base: number; making: number; gst: number; total: number }
    > = {};

    for (const item of cart) {
      if (isMongoId(item.productId)) {
        const bd = itemBreakups[item.variantId];
        if (bd) {
          baseTotal += bd.metalValue;
          makingTotal += bd.makingCharges;
          gstTotal += bd.gst;
          perItem[item.variantId] = {
            base: bd.metalValue,
            making: bd.makingCharges,
            gst: bd.gst,
            total: bd.finalPrice,
          };
          continue;
        }
      }

      // Use item fallback until live backend pricing breakup resolves
      const fallbackLine = item.unitPrice * item.quantity;
      baseTotal += fallbackLine;
      perItem[item.variantId] = {
        base: fallbackLine,
        making: 0,
        gst: 0,
        total: fallbackLine,
      };
    }

    return { baseTotal, makingTotal, gstTotal, perItem };
  }, [cart, itemBreakups]);

  useEffect(() => {
    let active = true;
    couponsApi
      .listActive()
      .then((res) => {
        if (active && Array.isArray(res.coupons)) setActiveCoupons(res.coupons);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (selectedAddressId !== "new") return;
    if (pincode.length !== 6) {
      Promise.resolve().then(() => {
        setShippingCheck(null);
        setShippingCheckMsg("");
      });
      return;
    }
    let active = true;
    shippingApi
      .check(pincode)
      .then((res) => {
        if (!active) return;
        setShippingCheck(res);
        setShippingCheckMsg(
          res.message ||
            (res.serviceable === false || res.available === false
              ? "Delivery is not yet available for this pincode."
              : `Deliverable in ${res.estimatedDays || res.edd || "3–5 business days"}.`)
        );
      })
      .catch(() => {
        if (active) {
          setShippingCheck(null);
          setShippingCheckMsg("");
        }
      });
    return () => {
      active = false;
    };
  }, [pincode, selectedAddressId]);

  // Validation & Confirmation
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);
  const [confirmedPaymentLabel, setConfirmedPaymentLabel] = useState("");

  const preTaxSubtotal =
    checkoutTotals.baseTotal + checkoutTotals.makingTotal;
  const effectiveBaseSubtotal =
    preTaxSubtotal > 0 ? preTaxSubtotal : subtotal;
  const checkoutDiscount =
    discount > 0 && subtotal > 0
      ? Math.round((effectiveBaseSubtotal * discount) / subtotal)
      : discount;
  const shippingFee =
    deliverySpeed === "express" && total < 50000 ? 499 : 0;
  const grandTotal = Math.max(
    0,
    effectiveBaseSubtotal - checkoutDiscount + checkoutTotals.gstTotal + shippingFee
  );

  const onApplyPromo = async () => {
    if (!promoCode.trim()) return;
    if (!(await applyPromo(promoCode))) {
      setPromoError("Invalid or expired coupon code.");
    } else {
      setPromoError("");
      setPromoCode("");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (!isAuthenticated) {
      setFormError("Please sign in to place your order. Your cart items will stay saved.");
      return;
    }

    const useSaved = selectedAddressId !== "new";
    const chosenSaved = useSaved
      ? addresses.find((a) => a.id === selectedAddressId)
      : undefined;

    if (!chosenSaved) {
      if (!fullName.trim() || !phone.trim()) {
        setFormError("Please enter your full name and phone number.");
        return;
      }
      if (phone.replace(/\D/g, "").length !== 10) {
        setFormError("Please enter a valid 10-digit mobile number.");
        return;
      }
      if (!line1.trim() || !city.trim() || !stateName.trim() || !pincode.trim()) {
        setFormError("Please complete all required delivery address fields.");
        return;
      }
      if (pincode.trim().length < 6) {
        setFormError("Please enter a valid 6-digit pincode.");
        return;
      }
    }

    if (paymentMethod !== "cod") {
      setFormError(
        "Online payments (UPI, Card, Net Banking) are temporarily unavailable. Please select Pay on Delivery."
      );
      return;
    }

    const paymentLabels: Record<PaymentMethod, string> = {
      upi: "UPI",
      card: "Credit / Debit Card",
      netbanking: "Net Banking",
      cod: "Pay on Delivery",
    };

    const hasBackendCart =
      isAuthenticated && cart.every((c) => isMongoId(c.productId));

    setSubmitting(true);
    try {
      // Live backend Checkout flow (supports both Razorpay and COD!) when signed in with MongoDB products
      if (hasBackendCart) {
        const checkoutPayload =
          chosenSaved && isMongoId(chosenSaved.id)
            ? {
                addressId: chosenSaved.id,
                gstType: "cgst_sgst" as const,
                paymentMethod: paymentMethod === "cod" ? ("cod" as const) : ("razorpay" as const),
                deliverySpeed,
                giftNote: giftNote.trim() || undefined,
                shippingFee,
              }
            : {
                shippingAddress: {
                  label: addrLabel,
                  fullName: fullName.trim(),
                  phone: phone.trim(),
                  line1: line1.trim(),
                  city: city.trim(),
                  state: stateName.trim(),
                  postalCode: pincode.trim(),
                  country: "India",
                },
                gstType: "cgst_sgst" as const,
                paymentMethod: paymentMethod === "cod" ? ("cod" as const) : ("razorpay" as const),
                deliverySpeed,
                giftNote: giftNote.trim() || undefined,
                shippingFee,
              };

        // Ensure local MongoDB cart items exist on the server cart before creating order
        if (cart.some((c) => !c.apiItemId)) {
          await cartApi
            .merge(
              cart.map((c) => ({
                productId: c.productId,
                variantId: realVariantId(c.variantId, c.productId) ?? null,
                quantity: c.quantity,
              }))
            )
            .catch(() => null);
        }

        await checkoutApi.getSummary(checkoutPayload).catch(() => null);
        const created = await checkoutApi.createOrder(
          checkoutPayload,
          `idem-${Date.now()}`
        );

        // If COD, backend confirms order without opening Razorpay modal
        if (paymentMethod === "cod") {
          await refreshAccountData();
          setConfirmedPaymentLabel(paymentLabels.cod);
          setConfirmedOrder({
            id: created.order.orderNumber || created.order._id,
            apiId: created.order._id,
            placedAt: created.order.createdAt || new Date().toISOString(),
            status: "Confirmed",
            items: cart,
            subtotal,
            discount,
            total: grandTotal,
            promoCode: promo,
            shippingAddress: chosenSaved
              ? `${chosenSaved.recipient}, ${chosenSaved.line1}, ${chosenSaved.city}, ${chosenSaved.state} – ${chosenSaved.pincode}`
              : `${fullName.trim()}, ${line1.trim()}, ${city.trim()}, ${stateName.trim()} – ${pincode.trim()}`,
          });
          window.scrollTo({ top: 0, behavior: "smooth" });
          return;
        }

        const rzpOrderId =
          created.razorpay?.orderId ||
          created.razorpayOrderId ||
          created.payment?.razorpayOrderId;
        const rzpKey =
          created.razorpay?.keyId ||
          created.keyId ||
          process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
        const rzpAmount = created.razorpay?.amount || created.amount || grandTotal * 100;

        if (rzpOrderId && rzpKey) {
          const loaded = await loadRazorpayScript();
          if (!loaded || !window.Razorpay) {
            throw new Error("Razorpay checkout could not load. Please retry.");
          }

          await new Promise<void>((resolve, reject) => {
            const rzp = new window.Razorpay!({
              key: rzpKey,
              amount: rzpAmount,
              currency: created.razorpay?.currency || created.currency || "INR",
              name: "Aurelia Jewellery",
              description: "BIS 916 Hallmarked Fine Jewellery",
              order_id: rzpOrderId,
              prefill: {
                name: chosenSaved?.recipient || fullName.trim(),
                email: email.trim(),
                contact: chosenSaved?.phone || phone.trim(),
              },
              theme: { color: "#B89758" },
              handler: async (resp: {
                razorpay_order_id: string;
                razorpay_payment_id: string;
                razorpay_signature: string;
              }) => {
                try {
                  await paymentsApi.verify({
                    razorpayOrderId: resp.razorpay_order_id,
                    razorpayPaymentId: resp.razorpay_payment_id,
                    razorpaySignature: resp.razorpay_signature,
                  });
                  await refreshAccountData();
                  resolve();
                } catch (verifyErr) {
                  reject(verifyErr);
                }
              },
              modal: {
                ondismiss: async () => {
                  await paymentsApi
                    .failure({
                      razorpayOrderId: rzpOrderId,
                      status: "cancelled",
                      reason: "Payment cancelled by customer",
                    })
                    .catch(() => {});
                  reject(new Error("Payment cancelled."));
                },
              },
            });

            rzp.on("payment.failed", (failRes) => {
              void paymentsApi
                .failure({
                  razorpayOrderId: rzpOrderId,
                  status: "failed",
                  reason: failRes.error?.description || "Payment failed during checkout",
                })
                .catch(() => {});
              reject(new Error(failRes.error?.description || "Payment failed."));
            });
            rzp.open();
          });

          setConfirmedPaymentLabel(paymentLabels[paymentMethod]);
          setConfirmedOrder({
            id: created.order.orderNumber || created.order._id,
            apiId: created.order._id,
            placedAt: created.order.createdAt || new Date().toISOString(),
            status: "Confirmed",
            items: cart,
            subtotal,
            discount,
            total: grandTotal,
            promoCode: promo,
            shippingAddress: chosenSaved
              ? `${chosenSaved.recipient}, ${chosenSaved.line1}, ${chosenSaved.city}, ${chosenSaved.state} – ${chosenSaved.pincode}`
              : `${fullName.trim()}, ${line1.trim()}, ${city.trim()}, ${stateName.trim()} – ${pincode.trim()}`,
          });
          window.scrollTo({ top: 0, behavior: "smooth" });
          return;
        }

        // Backend order was created for Razorpay, but Razorpay keys/orderId are missing
        await refreshAccountData();
        setFormError(
          `Order ${created.order.orderNumber || created.order._id} was created, but online payment (Razorpay) is not configured yet. Please set Razorpay keys on backend & NEXT_PUBLIC_RAZORPAY_KEY_ID in .env.local.`
        );
        return;
      }

      // Authenticated user with non-MongoDB items should not place a fake local order
      setFormError(
        "Some items in your bag are not synced with the server. Please refresh your bag and try again."
      );
    } catch (err) {
      setFormError(
        err instanceof ApiError
          ? err.message
          : err instanceof Error
          ? err.message
          : "Checkout failed. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmedOrder) {
    return (
      <div className="container-luxury py-16">
        <div className="mx-auto max-w-2xl rounded-3xl border border-[#B89758]/30 bg-white p-8 text-center shadow-sm sm:p-10">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#B89758]/15 text-[#B89758]">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </div>
          <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B89758]">
            Order Confirmed
          </p>
          <h1 className="heading-serif mt-2 text-4xl font-medium text-[#141414]">
            Thank you for your order
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm text-[#141414]/60">
            Order <span className="font-semibold text-[#141414]">{confirmedOrder.id}</span> has been
            placed and saved to your Profile. Your jewellery will be BIS-verified and packed in
            tamper-evident insured packaging.
          </p>

          <div className="mt-7 rounded-2xl bg-[#FAF8F5] p-5 text-left text-sm">
            <div className="grid gap-3 border-b border-[#141414]/8 pb-4 sm:grid-cols-2">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#141414]/45">
                  Payment Method
                </p>
                <p className="mt-0.5 font-medium text-[#141414]">{confirmedPaymentLabel}</p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#141414]/45">
                  Total Paid
                </p>
                <p className="mt-0.5 font-semibold text-[#B89758]">
                  {formatINR(confirmedOrder.total)}
                </p>
              </div>
            </div>

            <div className="mt-4">
              <p className="text-[11px] uppercase tracking-wider text-[#141414]/45">
                Shipping Address
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#141414]/75">
                {confirmedOrder.shippingAddress}
              </p>
            </div>

            <ul className="mt-4 space-y-2.5 border-t border-[#141414]/8 pt-4">
              {confirmedOrder.items.map((item) => (
                <li key={item.variantId} className="flex items-center justify-between gap-3 text-xs">
                  <span className="truncate text-[#141414]/80">
                    {item.name} × {item.quantity}
                  </span>
                  <span className="shrink-0 font-medium text-[#141414]">
                    {formatINR(item.unitPrice * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link href="/profile?tab=orders">
              <Button variant="primary" size="md">View Order in Profile</Button>
            </Link>
            <Link href="/">
              <Button variant="outline" size="md">Continue Shopping</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="container-luxury py-16">
        <div className="mx-auto max-w-lg rounded-3xl border border-dashed border-[#141414]/20 bg-white/60 py-20 px-6 text-center">
          <p className="heading-serif text-3xl text-[#141414]/75">
            Your bag is empty
          </p>
          <p className="mt-2 text-sm text-[#141414]/50">
            Add heirloom pieces to your bag before proceeding to checkout.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/collection/bridal">
              <Button variant="primary" size="md">Explore Bridal Sets</Button>
            </Link>
            <Link href="/cart">
              <Button variant="outline" size="md">Back to Bag</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-luxury py-10 md:py-12">
      {/* Breadcrumb */}
      <nav className="mb-6 text-xs text-[#141414]/45">
        <Link href="/" className="hover:text-[#B89758]">Home</Link>
        <span className="mx-2">/</span>
        <Link href="/cart" className="hover:text-[#B89758]">Shopping Bag</Link>
        <span className="mx-2">/</span>
        <span className="text-[#141414]/70">Checkout</span>
      </nav>

      {/* Header */}
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B89758]">
            Insured & Encrypted
          </p>
          <h1 className="heading-serif mt-1.5 text-4xl font-medium sm:text-5xl">
            Checkout
          </h1>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full border border-[#141414]/10 bg-white px-4 py-2 text-xs text-[#141414]/70">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#B89758" strokeWidth="1.8">
            <rect x="4" y="11" width="16" height="10" rx="2" />
            <path d="M8 11V7a4 4 0 0 1 8 0v4" />
          </svg>
          100% Insured Delivery
        </span>
      </header>

      {authChecked && !isAuthenticated && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#B89758]/40 bg-[#B89758]/10 px-5 py-4">
          <div>
            <p className="text-sm font-semibold text-[#141414]">
              Sign in required to place your order
            </p>
            <p className="mt-0.5 text-xs text-[#141414]/65">
              Your cart items are safely saved and will remain unchanged after you sign in.
            </p>
          </div>
          <Link href="/auth?next=/checkout">
            <Button type="button" variant="primary" size="sm">
              Sign In / Register
            </Button>
          </Link>
        </div>
      )}

      <form onSubmit={handleSubmit} className="grid gap-10 lg:grid-cols-12">
        {/* Left: Checkout Steps */}
        <div className="min-w-0 space-y-6 lg:col-span-7 xl:col-span-8">
          {/* Step 1: Contact Details */}
          <section className="rounded-3xl border border-[#141414]/10 bg-white p-6">
            <h2 className="heading-serif flex items-center gap-3 text-2xl font-medium text-[#141414]">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#141414] text-xs font-sans font-semibold text-[#FAF8F5]">
                1
              </span>
              Contact Details
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#141414]/60">
                  Full Name *
                </label>
                <input
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Ananya Sharma"
                  className="h-11 w-full rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-4 text-sm outline-none focus:border-[#B89758]"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#141414]/60">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ananya@example.com"
                  className="h-11 w-full rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-4 text-sm outline-none focus:border-[#B89758]"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#141414]/60">
                  Mobile Number *
                </label>
                <input
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  title="Enter a 10-digit mobile number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                  placeholder="9876543210"
                  className="h-11 w-full rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-4 text-sm outline-none focus:border-[#B89758]"
                />
              </div>
            </div>
          </section>

          {/* Step 2: Delivery Address */}
          <section className="rounded-3xl border border-[#141414]/10 bg-white p-6">
            <h2 className="heading-serif flex items-center gap-3 text-2xl font-medium text-[#141414]">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#141414] text-xs font-sans font-semibold text-[#FAF8F5]">
                2
              </span>
              Delivery Address
            </h2>

            {addresses.length > 0 && (
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {addresses.map((addr) => {
                  const active = selectedAddressId === addr.id;
                  return (
                    <button
                      type="button"
                      key={addr.id}
                      onClick={() => setSelectedAddressId(addr.id)}
                      className={`rounded-2xl border p-4 text-left transition-colors ${
                        active
                          ? "border-[#B89758] bg-[#FAF8F5]"
                          : "border-[#141414]/12 hover:border-[#141414]/35"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-[#141414]">{addr.label}</span>
                        {addr.isDefault && <Badge tone="gold">Default</Badge>}
                      </div>
                      <p className="mt-2 text-sm font-medium text-[#141414]">{addr.recipient}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#141414]/60">
                        {addr.line1}, {addr.city}, {addr.state} – {addr.pincode}
                      </p>
                      <p className="mt-1 text-[11px] text-[#141414]/45">{addr.phone}</p>
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => setSelectedAddressId("new")}
                  className={`flex min-h-[112px] items-center justify-center rounded-2xl border border-dashed p-4 text-sm font-medium transition-colors ${
                    selectedAddressId === "new"
                      ? "border-[#B89758] bg-[#FAF8F5] text-[#B89758]"
                      : "border-[#141414]/20 text-[#141414]/65 hover:border-[#B89758]"
                  }`}
                >
                  + Deliver to a new address
                </button>
              </div>
            )}

            {selectedAddressId === "new" && (
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#141414]/60">
                    Address Type
                  </label>
                  <select
                    value={addrLabel}
                    onChange={(e) => setAddrLabel(e.target.value)}
                    className="h-11 w-full rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-4 text-sm outline-none focus:border-[#B89758]"
                  >
                    <option>Home</option>
                    <option>Work</option>
                    <option>Gift / Other</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#141414]/60">
                    Pincode *
                  </label>
                  <input
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                    placeholder="400001"
                    className="h-11 w-full rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-4 text-sm outline-none focus:border-[#B89758]"
                  />
                  {shippingCheckMsg && (
                    <p
                      className={`mt-1 text-[11px] font-medium ${
                        shippingCheck?.serviceable === false || shippingCheck?.available === false
                          ? "text-red-600"
                          : "text-emerald-700"
                      }`}
                    >
                      {shippingCheckMsg}
                    </p>
                  )}
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#141414]/60">
                    Street Address / Flat / Landmark *
                  </label>
                  <input
                    value={line1}
                    onChange={(e) => setLine1(e.target.value)}
                    placeholder="House no., building, street, area"
                    className="h-11 w-full rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-4 text-sm outline-none focus:border-[#B89758]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#141414]/60">
                    City *
                  </label>
                  <input
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Mumbai"
                    className="h-11 w-full rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-4 text-sm outline-none focus:border-[#B89758]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#141414]/60">
                    State *
                  </label>
                  <input
                    value={stateName}
                    onChange={(e) => setStateName(e.target.value)}
                    placeholder="Maharashtra"
                    className="h-11 w-full rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-4 text-sm outline-none focus:border-[#B89758]"
                  />
                </div>
                <label className="flex cursor-pointer items-center gap-2.5 text-xs text-[#141414]/70 sm:col-span-2">
                  <input
                    type="checkbox"
                    checked={saveToProfile}
                    onChange={(e) => setSaveToProfile(e.target.checked)}
                    className="h-4 w-4 rounded accent-[#B89758]"
                  />
                  Save this address to my Profile for future orders
                </label>
              </div>
            )}
          </section>

          {/* Step 3: Shipping & Payment */}
          <section className="rounded-3xl border border-[#141414]/10 bg-white p-6">
            <h2 className="heading-serif flex items-center gap-3 text-2xl font-medium text-[#141414]">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#141414] text-xs font-sans font-semibold text-[#FAF8F5]">
                3
              </span>
              Delivery & Payment
            </h2>

            {/* Delivery Options */}
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setDeliverySpeed("standard")}
                className={`rounded-2xl border p-4 text-left transition-colors ${
                  deliverySpeed === "standard"
                    ? "border-[#B89758] bg-[#FAF8F5]"
                    : "border-[#141414]/12 hover:border-[#141414]/35"
                }`}
              >
                <div className="flex items-center justify-between text-sm font-semibold">
                  <span>Standard Insured</span>
                  <span className="text-emerald-700">Free</span>
                </div>
                <p className="mt-1 text-xs text-[#141414]/55">3–5 business days across India</p>
              </button>

              <button
                type="button"
                onClick={() => setDeliverySpeed("express")}
                className={`rounded-2xl border p-4 text-left transition-colors ${
                  deliverySpeed === "express"
                    ? "border-[#B89758] bg-[#FAF8F5]"
                    : "border-[#141414]/12 hover:border-[#141414]/35"
                }`}
              >
                <div className="flex items-center justify-between text-sm font-semibold">
                  <span>Express Insured</span>
                  <span className={total >= 50000 ? "text-emerald-700" : "text-[#141414]"}>
                    {total >= 50000 ? "Free" : "₹499"}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#141414]/55">Priority 1–2 business days delivery</p>
              </button>
            </div>

            {/* Payment Tabs */}
            <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#141414]/55">
              Payment Method
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {(
                [
                  ["upi", "UPI"],
                  ["card", "Card"],
                  ["netbanking", "Net Banking"],
                  ["cod", "Pay on Delivery"],
                ] as [PaymentMethod, string][]
              ).map(([id, label]) => {
                const blocked = id !== "cod";
                return (
                  <button
                    key={id}
                    type="button"
                    disabled={blocked}
                    aria-disabled={blocked}
                    title={blocked ? "Temporarily unavailable" : undefined}
                    onClick={() => {
                      if (!blocked) setPaymentMethod(id);
                    }}
                    className={`rounded-xl border px-3 py-2.5 text-xs font-medium transition-colors ${
                      blocked
                        ? "cursor-not-allowed border-[#141414]/10 bg-[#FAF8F5] text-[#141414]/35"
                        : paymentMethod === id
                        ? "border-[#141414] bg-[#141414] text-[#FAF8F5]"
                        : "border-[#141414]/15 text-[#141414]/75 hover:border-[#B89758]"
                    }`}
                  >
                    <span className="block">{label}</span>
                    {blocked && (
                      <span className="mt-0.5 block text-[9px] font-semibold uppercase tracking-wider text-[#141414]/40">
                        Unavailable
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
            <p className="mt-2.5 text-[11px] text-[#141414]/55">
              Online payments (UPI, Card, Net Banking) are temporarily unavailable. Please use Pay on Delivery.
            </p>

            {paymentMethod === "upi" && (
              <div className="mt-4">
                <input
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  placeholder="Enter UPI ID (optional, e.g. name@okaxis)"
                  className="h-11 w-full rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-4 text-sm outline-none focus:border-[#B89758]"
                />
              </div>
            )}

            {paymentMethod === "card" && (
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <input
                  placeholder="Card number (demo only)"
                  className="h-11 rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-4 text-sm outline-none focus:border-[#B89758] sm:col-span-2"
                />
                <input
                  placeholder="MM / YY"
                  className="h-11 rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-4 text-sm outline-none focus:border-[#B89758]"
                />
                <input
                  placeholder="CVV"
                  className="h-11 rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-4 text-sm outline-none focus:border-[#B89758]"
                />
              </div>
            )}

            {paymentMethod === "netbanking" && (
              <div className="mt-4">
                <select className="h-11 w-full rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-4 text-sm outline-none focus:border-[#B89758]">
                  <option>HDFC Bank</option>
                  <option>ICICI Bank</option>
                  <option>State Bank of India</option>
                  <option>Axis Bank</option>
                  <option>Kotak Mahindra Bank</option>
                </select>
              </div>
            )}

            {paymentMethod === "cod" && (
              <p className="mt-4 rounded-xl bg-[#FAF8F5] px-4 py-3 text-xs text-[#141414]/65">
                Pay securely by card or UPI upon doorstep verification.
              </p>
            )}

            {/* Gift note */}
            <div className="mt-5 border-t border-[#141414]/8 pt-5">
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#141414]/55">
                Complimentary Gift Note (Optional)
              </label>
              <textarea
                rows={2}
                value={giftNote}
                onChange={(e) => setGiftNote(e.target.value)}
                placeholder="Write a personal message for the gift box…"
                className="w-full rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-4 py-2.5 text-sm outline-none focus:border-[#B89758]"
              />
            </div>
          </section>

          {formError && (
            <div className="break-words [overflow-wrap:anywhere] rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 sm:px-5">
              {formError}
            </div>
          )}
        </div>

        {/* Right: Sticky Order Summary */}
        <aside className="min-w-0 lg:col-span-5 xl:col-span-4">
          <div className="sticky top-24 min-w-0 space-y-5 rounded-3xl border border-[#141414]/10 bg-white p-4 shadow-sm sm:p-6">
            <div className="flex items-center justify-between">
              <h2 className="heading-serif text-2xl font-medium">Order Summary</h2>
              <Link href="/cart" className="text-xs text-[#B89758] underline">
                Edit bag
              </Link>
            </div>

            <ul className="max-h-72 space-y-3 overflow-y-auto pr-1">
              {cart.map((item) => {
                const line = checkoutTotals.perItem[item.variantId];
                return (
                  <li key={item.variantId} className="flex items-center gap-3">
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-[#efe9df]">
                      {item.image ? (
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          unoptimized={item.image.startsWith("data:")}
                          sizes="56px"
                          className="object-cover"
                        />
                      ) : null}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-[#141414]">{item.name}</p>
                      <p className="truncate text-[11px] text-[#141414]/50">
                        {item.variantLabel} · Qty {item.quantity}
                      </p>
                      {line && line.making > 0 && (
                        <p className="text-[10.5px] text-[#B89758]">
                          +{formatINR(line.making)} making charges
                        </p>
                      )}
                    </div>
                    <span className="shrink-0 text-xs font-semibold text-[#141414]">
                      {formatINR(line ? line.base : item.unitPrice * item.quantity)}
                    </span>
                  </li>
                );
              })}
            </ul>

            {/* Promo code */}
            <div className="rounded-2xl bg-[#FAF8F5] p-3.5">
              {promo ? (
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#B89758]">
                    {promoLabel} ({promo}) applied
                  </span>
                  <button
                    type="button"
                    onClick={removePromo}
                    className="text-[#141414]/50 underline hover:text-[#141414]"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex gap-2">
                    <input
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                      placeholder="Enter coupon code"
                      className="h-9 min-w-0 flex-1 rounded-full border border-[#141414]/15 bg-white px-3.5 text-xs outline-none focus:border-[#B89758]"
                    />
                    <Button
                      type="button"
                      size="sm"
                      variant="gold"
                      onClick={onApplyPromo}
                      className="shrink-0"
                    >
                      Apply
                    </Button>
                  </div>
                  {promoError && <p className="mt-1.5 text-[11px] text-red-600">{promoError}</p>}
                  {activeCoupons.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {activeCoupons.slice(0, 3).map((c) => (
                        <button
                          key={c._id}
                          type="button"
                          onClick={() => void applyPromo(c.code)}
                          className="rounded-full border border-[#B89758]/40 bg-white px-2.5 py-0.5 text-[10px] font-semibold text-[#8a6d33] hover:bg-[#B89758]/10"
                        >
                          {c.code}
                        </button>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>

            <dl className="space-y-2 border-t border-[#141414]/8 pt-4 text-sm">
              <div className="flex justify-between">
                <dt className="text-[#141414]/60">Base Price ({cartCount} items)</dt>
                <dd className="font-medium">{formatINR(checkoutTotals.baseTotal)}</dd>
              </div>
              {checkoutTotals.makingTotal > 0 && (
                <div className="flex justify-between">
                  <dt className="text-[#141414]/60">Making Charges</dt>
                  <dd className="font-medium text-[#141414]">
                    +{formatINR(checkoutTotals.makingTotal)}
                  </dd>
                </div>
              )}
              {checkoutDiscount > 0 && (
                <div className="flex justify-between text-[#B89758]">
                  <dt>Discount</dt>
                  <dd>−{formatINR(checkoutDiscount)}</dd>
                </div>
              )}
              {checkoutTotals.gstTotal > 0 && (
                <div className="flex justify-between">
                  <dt className="text-[#141414]/60">GST (3%)</dt>
                  <dd className="font-medium text-[#141414]">
                    +{formatINR(checkoutTotals.gstTotal)}
                  </dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="text-[#141414]/60">Insured Shipping</dt>
                <dd className={shippingFee === 0 ? "font-medium text-emerald-700" : "font-medium"}>
                  {shippingFee === 0 ? "Free" : formatINR(shippingFee)}
                </dd>
              </div>
              <div className="flex justify-between border-t border-[#141414]/10 pt-3 text-base font-semibold">
                <dt>Total Payable</dt>
                <dd className="heading-serif text-2xl font-semibold text-[#141414]">
                  {formatINR(grandTotal)}
                </dd>
              </div>
              <p className="text-[11px] text-[#141414]/45">
                Includes making charges &amp; 3% GST shown above.
              </p>
            </dl>

            {!authChecked ? (
              <Button type="button" fullWidth variant="primary" size="lg" disabled>
                Checking session…
              </Button>
            ) : isAuthenticated ? (
              <Button type="submit" fullWidth variant="primary" size="lg" disabled={submitting}>
                {submitting ? "Processing…" : `Place Order · ${formatINR(grandTotal)}`}
              </Button>
            ) : (
              <Link href="/auth?next=/checkout" className="block">
                <Button type="button" fullWidth variant="primary" size="lg">
                  Sign In to Place Order
                </Button>
              </Link>
            )}

            <ul className="space-y-1.5 border-t border-[#141414]/8 pt-3.5 text-[11px] text-[#141414]/60">
              {[
                "BIS 916 hallmarked purity certificate",
                "Tamper-proof, 100% insured transit",
                "15-day easy returns & lifetime exchange",
              ].map((line) => (
                <li key={line} className="flex items-center gap-2">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#B89758" strokeWidth="2">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </form>
    </div>
  );
}
