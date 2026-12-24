// src/app/cart/page.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { useStore } from "@/lib/store";
import { formatINR } from "@/lib/formatters";
import type { Order } from "@/types/jewellery";

export default function CartPage() {
  const {
    cart,
    removeFromCart,
    updateQty,
    clearCart,
    subtotal,
    discount,
    total,
    cartCount,
    promo,
    promoLabel,
    applyPromo,
    removePromo,
    addresses,
    placeOrder,
  } = useStore();

  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  const defaultAddress = addresses.find((a) => a.isDefault) ?? addresses[0];
  const [shippingNote, setShippingNote] = useState("");

  const onApply = () => {
    if (!code.trim()) return;
    const ok = applyPromo(code);
    if (!ok) {
      setError("Invalid code. Try FESTIVE10 or WEDDING15.");
    } else {
      setError("");
      setCode("");
    }
  };

  const onCheckout = () => {
    const formattedAddress = defaultAddress
      ? `${defaultAddress.recipient}, ${defaultAddress.line1}, ${defaultAddress.city}, ${defaultAddress.state} - ${defaultAddress.pincode}`
      : shippingNote.trim() || "Delivery address to be confirmed via concierge";
    const order = placeOrder(formattedAddress);
    if (order) {
      setConfirmedOrder(order);
    }
  };

  if (confirmedOrder) {
    return (
      <div className="container-luxury py-16">
        <div className="mx-auto max-w-xl rounded-3xl border border-[#B89758]/30 bg-white p-10 text-center shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#B89758]/15 text-[#B89758]">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </div>
          <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B89758]">
            Order Confirmed
          </p>
          <h1 className="heading-serif mt-2 text-4xl font-medium text-[#141414]">
            Thank you for choosing Aurelia
          </h1>
          <p className="mt-3 text-sm text-[#141414]/60">
            Your order <span className="font-semibold text-[#141414]">{confirmedOrder.id}</span> has
            been saved to your profile. Every piece will undergo BIS hallmark verification before
            insured dispatch.
          </p>
          <div className="mt-6 rounded-2xl bg-[#FAF8F5] px-5 py-4 text-left text-sm">
            <div className="flex justify-between">
              <span className="text-[#141414]/55">Items</span>
              <span className="font-medium text-[#141414]">
                {confirmedOrder.items.reduce((sum, i) => sum + i.quantity, 0)} piece(s)
              </span>
            </div>
            <div className="mt-2 flex justify-between">
              <span className="text-[#141414]/55">Total Paid</span>
              <span className="font-semibold text-[#B89758]">
                {formatINR(confirmedOrder.total)}
              </span>
            </div>
            <p className="mt-3 border-t border-[#141414]/8 pt-3 text-xs text-[#141414]/55">
              Shipping to: {confirmedOrder.shippingAddress}
            </p>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link href="/profile?tab=orders">
              <Button variant="primary" size="md">View in Profile</Button>
            </Link>
            <Link href="/collection/necklaces">
              <Button variant="outline" size="md">Continue Shopping</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-luxury py-12">
      {/* Breadcrumb */}
      <nav className="mb-6 text-xs text-[#141414]/45">
        <Link href="/" className="hover:text-[#B89758]">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="text-[#141414]/70">Shopping Bag</span>
      </nav>

      {/* Header */}
      <header className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B89758]">
            Shopping Bag
          </p>
          <h1 className="heading-serif mt-2 text-4xl font-medium sm:text-5xl">
            Your Bag
          </h1>
          <p className="mt-2 text-sm text-[#141414]/60">
            {cartCount > 0
              ? `${cartCount} ${cartCount === 1 ? "piece" : "pieces"} ready for insured delivery.`
              : "Review your selected heirloom pieces."}
          </p>
        </div>

        {cart.length > 0 && (
          <div className="flex items-center gap-4">
            <Link
              href="/collection/necklaces"
              className="text-sm font-medium text-[#141414]/70 hover:text-[#B89758]"
            >
              ← Continue Shopping
            </Link>
            <button
              onClick={clearCart}
              className="text-xs text-[#141414]/45 underline hover:text-[#141414]"
            >
              Clear bag
            </button>
          </div>
        )}
      </header>

      {cart.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-[#141414]/20 bg-white/50 py-20 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#B89758]/10 text-[#B89758]">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 7h12l1 13H5L6 7Z" />
              <path d="M9 7a3 3 0 0 1 6 0" />
            </svg>
          </div>
          <p className="heading-serif text-3xl text-[#141414]/75">
            Your bag is empty
          </p>
          <p className="mx-auto mt-2 max-w-sm text-sm text-[#141414]/50">
            Explore BIS 916 hallmarked gold, certified diamonds and bridal ensembles curated for you.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/collection/bridal-sets">
              <Button variant="primary" size="md">Explore Bridal Sets</Button>
            </Link>
            <Link href="/wishlist">
              <Button variant="outline" size="md">View Wishlist</Button>
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: Bag items */}
          <div className="space-y-5 lg:col-span-7 xl:col-span-8">
            {cart.map((item) => (
              <article
                key={item.variantId}
                className="flex flex-col gap-5 rounded-2xl border border-[#141414]/10 bg-white p-4 shadow-xs transition-shadow hover:shadow-sm sm:flex-row sm:p-5"
              >
                <Link
                  href={`/product/${item.productSlug}`}
                  className="relative h-36 w-full shrink-0 overflow-hidden rounded-xl bg-[#efe9df] sm:h-32 sm:w-28"
                >
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 640px) 100vw, 112px"
                    className="object-cover"
                  />
                </Link>

                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <Badge tone="gold" className="mb-2">BIS Hallmarked</Badge>
                      <Link
                        href={`/product/${item.productSlug}`}
                        className="heading-serif block text-2xl font-medium text-[#141414] hover:text-[#B89758]"
                      >
                        {item.name}
                      </Link>
                      <p className="mt-1 text-xs text-[#141414]/55">{item.variantLabel}</p>
                    </div>
                    <button
                      aria-label={`Remove ${item.name}`}
                      onClick={() => removeFromCart(item.variantId)}
                      className="rounded-full p-1.5 text-[#141414]/40 transition-colors hover:bg-[#FAF8F5] hover:text-[#141414]"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M6 6l12 12M18 6 6 18" />
                      </svg>
                    </button>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#141414]/8 pt-4">
                    <div className="flex items-center gap-3">
                      <span className="text-[11px] uppercase tracking-wider text-[#141414]/45">
                        Qty
                      </span>
                      <div className="flex items-center rounded-full border border-[#141414]/15 bg-[#FAF8F5]">
                        <button
                          aria-label="Decrease quantity"
                          className="px-3 py-1 text-sm hover:text-[#B89758]"
                          onClick={() => updateQty(item.variantId, item.quantity - 1)}
                        >
                          −
                        </button>
                        <span className="min-w-7 text-center text-xs font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          aria-label="Increase quantity"
                          className="px-3 py-1 text-sm hover:text-[#B89758]"
                          onClick={() => updateQty(item.variantId, item.quantity + 1)}
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="text-right">
                      {item.quantity > 1 && (
                        <p className="text-[11px] text-[#141414]/45">
                          {formatINR(item.unitPrice)} each
                        </p>
                      )}
                      <p className="heading-serif text-2xl font-semibold text-[#141414]">
                        {formatINR(item.unitPrice * item.quantity)}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            ))}

            {/* Delivery Address Box */}
            <div className="rounded-2xl border border-[#141414]/10 bg-white/70 p-5">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B89758]">
                  Delivery Address
                </h2>
                <Link
                  href="/profile?tab=addresses"
                  className="text-xs font-medium text-[#141414]/70 underline hover:text-[#B89758]"
                >
                  {defaultAddress ? "Manage in Profile" : "Add in Profile"}
                </Link>
              </div>
              {defaultAddress ? (
                <div className="mt-3 text-sm text-[#141414]/80">
                  <p className="font-semibold text-[#141414]">
                    {defaultAddress.recipient}{" "}
                    <span className="ml-1 text-[11px] font-normal text-[#B89758]">
                      ({defaultAddress.label})
                    </span>
                  </p>
                  <p className="mt-1">
                    {defaultAddress.line1}, {defaultAddress.city}, {defaultAddress.state} –{" "}
                    {defaultAddress.pincode}
                  </p>
                  <p className="mt-0.5 text-xs text-[#141414]/55">Phone: {defaultAddress.phone}</p>
                </div>
              ) : (
                <div className="mt-3">
                  <input
                    value={shippingNote}
                    onChange={(e) => setShippingNote(e.target.value)}
                    placeholder="Enter delivery address or save one in your Profile"
                    className="h-10 w-full rounded-full border border-[#141414]/15 bg-white px-4 text-sm outline-none focus:border-[#B89758]"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Right: Sticky Summary */}
          <aside className="lg:col-span-5 xl:col-span-4">
            <div className="sticky top-24 space-y-5 rounded-3xl border border-[#141414]/10 bg-white p-6 shadow-sm">
              <h2 className="heading-serif text-2xl font-medium text-[#141414]">
                Order Summary
              </h2>

              {/* Promo Code */}
              <div className="rounded-2xl bg-[#FAF8F5] p-4">
                {promo ? (
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-[#B89758]">
                      {promoLabel} ({promo}) applied
                    </span>
                    <button
                      onClick={removePromo}
                      className="text-xs text-[#141414]/50 underline hover:text-[#141414]"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <>
                    <label className="text-[11px] font-semibold uppercase tracking-widest text-[#141414]/60">
                      Promo code
                    </label>
                    <div className="mt-2 flex gap-2">
                      <input
                        value={code}
                        onChange={(e) => setCode(e.target.value.toUpperCase())}
                        placeholder="FESTIVE10"
                        className="h-10 flex-1 rounded-full border border-[#141414]/15 bg-white px-4 text-sm outline-none focus:border-[#B89758]"
                      />
                      <Button size="sm" variant="gold" onClick={onApply}>
                        Apply
                      </Button>
                    </div>
                    {error && <p className="mt-1.5 text-xs text-red-600">{error}</p>}
                    <p className="mt-2 text-[11px] text-[#141414]/45">
                      Try <span className="font-medium">FESTIVE10</span> or{" "}
                      <span className="font-medium">WEDDING15</span>
                    </p>
                  </>
                )}
              </div>

              {/* Totals */}
              <dl className="space-y-2.5 text-sm">
                <div className="flex justify-between">
                  <dt className="text-[#141414]/60">Subtotal ({cartCount} items)</dt>
                  <dd className="font-medium text-[#141414]">{formatINR(subtotal)}</dd>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-[#B89758]">
                    <dt>Promo Discount</dt>
                    <dd>−{formatINR(discount)}</dd>
                  </div>
                )}
                <div className="flex justify-between">
                  <dt className="text-[#141414]/60">Insured Delivery</dt>
                  <dd className="font-medium text-emerald-700">Complimentary</dd>
                </div>
                <div className="flex justify-between border-t border-[#141414]/10 pt-3 text-base font-semibold">
                  <dt>Total</dt>
                  <dd className="heading-serif text-2xl font-semibold text-[#141414]">
                    {formatINR(total)}
                  </dd>
                </div>
                <p className="text-[11px] text-[#141414]/45">
                  Inclusive of 3% GST and all applicable taxes.
                </p>
              </dl>

              <Button fullWidth variant="primary" size="lg" onClick={onCheckout}>
                Place Order
              </Button>

              <ul className="space-y-2 border-t border-[#141414]/10 pt-4 text-xs text-[#141414]/60">
                {[
                  "BIS 916 hallmarked purity guarantee",
                  "Tamper-proof, fully insured transit",
                  "15-day easy return & lifetime exchange",
                ].map((line) => (
                  <li key={line} className="flex items-center gap-2">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#B89758"
                      strokeWidth="2"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
