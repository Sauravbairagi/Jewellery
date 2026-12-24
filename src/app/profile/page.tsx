// src/app/profile/page.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import ProductCard from "@/components/product/ProductCard";
import { products } from "@/data/products";
import { formatINR } from "@/lib/formatters";
import { useStore } from "@/lib/store";
import type { SavedAddress, UserProfile } from "@/types/jewellery";

type TabId = "details" | "addresses" | "orders" | "wishlist" | "concierge";

const TABS: { id: TabId; label: string }[] = [
  { id: "details", label: "Personal Details" },
  { id: "addresses", label: "Addresses" },
  { id: "orders", label: "Orders" },
  { id: "wishlist", label: "Wishlist" },
  { id: "concierge", label: "Assurance & Concierge" },
];

function ProfileContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab") as TabId | null;
  const tab: TabId = TABS.some((t) => t.id === tabParam) ? tabParam! : "details";

  const {
    profile,
    updateProfile,
    addresses,
    addAddress,
    removeAddress,
    setDefaultAddress,
    orders,
    wishlist,
    cartCount,
  } = useStore();

  const [draft, setDraft] = useState<UserProfile>(profile);
  const setTab = (next: TabId) => {
    router.replace(next === "details" ? "/profile" : `/profile?tab=${next}`, {
      scroll: false,
    });
  };
  const [editing, setEditing] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  const [showAddressForm, setShowAddressForm] = useState(false);
  const [addrForm, setAddrForm] = useState<Omit<SavedAddress, "id">>({
    label: "Home",
    recipient: "",
    phone: "",
    line1: "",
    city: "",
    state: "",
    pincode: "",
    isDefault: true,
  });

  const savedProducts = products.filter((p) => wishlist.includes(p.id));
  const displayName = profile.fullName.trim() || "Aurelia Guest";
  const initials = displayName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase() ?? "")
    .join("");

  const startEditing = () => {
    setDraft(profile);
    setEditing(true);
    setSavedNotice(false);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(draft);
    setEditing(false);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addrForm.recipient.trim() || !addrForm.line1.trim() || !addrForm.city.trim()) return;
    addAddress(addrForm);
    setAddrForm({
      label: "Home",
      recipient: "",
      phone: "",
      line1: "",
      city: "",
      state: "",
      pincode: "",
      isDefault: false,
    });
    setShowAddressForm(false);
  };

  return (
    <div className="container-luxury py-12">
      {/* Breadcrumb */}
      <nav className="mb-6 text-xs text-[#141414]/45">
        <Link href="/" className="hover:text-[#B89758]">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="text-[#141414]/70">My Profile</span>
      </nav>

      {/* Profile Header Card */}
      <section className="rounded-3xl bg-[#141414] p-6 text-[#FAF8F5] sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-5">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[#B89758]/60 bg-[#B89758]/15 text-2xl font-medium text-[#B89758] heading-serif sm:h-20 sm:w-20 sm:text-3xl">
              {initials || "A"}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="heading-serif text-3xl font-medium sm:text-4xl">
                  {displayName}
                </h1>
                <Badge tone="gold">Aurelia Privé</Badge>
              </div>
              <p className="mt-1 text-sm text-[#FAF8F5]/65">
                {profile.email || "Add your email and details for a personalized experience."}
              </p>
              {profile.phone && (
                <p className="mt-0.5 text-xs text-[#FAF8F5]/50">{profile.phone}</p>
              )}
            </div>
          </div>

          <dl className="grid grid-cols-3 gap-6 border-t border-[#FAF8F5]/10 pt-5 sm:border-l sm:border-t-0 sm:pl-8 sm:pt-0">
            <div>
              <dt className="heading-serif text-2xl font-semibold text-[#B89758]">
                {orders.length}
              </dt>
              <dd className="text-[11px] uppercase tracking-wider text-[#FAF8F5]/55">
                Orders
              </dd>
            </div>
            <div>
              <dt className="heading-serif text-2xl font-semibold text-[#B89758]">
                {wishlist.length}
              </dt>
              <dd className="text-[11px] uppercase tracking-wider text-[#FAF8F5]/55">
                Wishlist
              </dd>
            </div>
            <div>
              <dt className="heading-serif text-2xl font-semibold text-[#B89758]">
                {cartCount}
              </dt>
              <dd className="text-[11px] uppercase tracking-wider text-[#FAF8F5]/55">
                In Bag
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Tabs (horizontally scrollable, scrollbar hidden) */}
      <div className="mt-8 flex gap-2 overflow-x-auto border-b border-[#141414]/10 pb-px [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {TABS.map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`shrink-0 whitespace-nowrap border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
                active
                  ? "border-[#B89758] text-[#141414]"
                  : "border-transparent text-[#141414]/50 hover:text-[#141414]"
              }`}
            >
              {t.label}
              {t.id === "orders" && orders.length > 0 && (
                <span className="ml-1.5 rounded-full bg-[#B89758]/15 px-1.5 py-0.5 text-[10px] font-semibold text-[#B89758]">
                  {orders.length}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Tab Body */}
      <div className="mt-8">
        {/* Personal Details */}
        {tab === "details" && (
          <section className="max-w-2xl rounded-3xl border border-[#141414]/10 bg-white p-6 sm:p-8">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="heading-serif text-2xl font-medium">Personal Details</h2>
                <p className="mt-1 text-xs text-[#141414]/55">
                  Saved locally in your browser for quick checkout and size preferences.
                </p>
              </div>
              {!editing && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={startEditing}
                  className="shrink-0 whitespace-nowrap"
                >
                  Edit Profile
                </Button>
              )}
            </div>

            {savedNotice && (
              <div className="mt-4 rounded-xl bg-emerald-50 px-4 py-2.5 text-xs font-medium text-emerald-800">
                Profile updated successfully.
              </div>
            )}

            {editing ? (
              <form onSubmit={handleSaveProfile} className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#141414]/60">
                    Full Name
                  </label>
                  <input
                    value={draft.fullName}
                    onChange={(e) => setDraft({ ...draft, fullName: e.target.value })}
                    placeholder="e.g. Ananya Sharma"
                    className="h-11 w-full rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-4 text-sm outline-none focus:border-[#B89758]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#141414]/60">
                    Email
                  </label>
                  <input
                    type="email"
                    value={draft.email}
                    onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                    placeholder="ananya@example.com"
                    className="h-11 w-full rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-4 text-sm outline-none focus:border-[#B89758]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#141414]/60">
                    Phone Number
                  </label>
                  <input
                    value={draft.phone}
                    onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="h-11 w-full rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-4 text-sm outline-none focus:border-[#B89758]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#141414]/60">
                    Preferred Ring Size (IN)
                  </label>
                  <input
                    value={draft.ringSize}
                    onChange={(e) => setDraft({ ...draft, ringSize: e.target.value })}
                    placeholder="e.g. 12"
                    className="h-11 w-full rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-4 text-sm outline-none focus:border-[#B89758]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#141414]/60">
                    Birthday / Anniversary
                  </label>
                  <input
                    type="date"
                    value={draft.occasionDate}
                    onChange={(e) => setDraft({ ...draft, occasionDate: e.target.value })}
                    className="h-11 w-full rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-4 text-sm outline-none focus:border-[#B89758]"
                  />
                </div>
                <div className="mt-2 flex gap-3 sm:col-span-2">
                  <Button type="submit" variant="primary" size="md">
                    Save Changes
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="md"
                    onClick={() => setEditing(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            ) : (
              <dl className="mt-6 grid gap-5 sm:grid-cols-2">
                {[
                  ["Full Name", profile.fullName || "Not set"],
                  ["Email Address", profile.email || "Not set"],
                  ["Phone Number", profile.phone || "Not set"],
                  ["Preferred Ring Size", profile.ringSize || "Not set"],
                  ["Special Occasion Date", profile.occasionDate || "Not set"],
                ].map(([label, val]) => (
                  <div key={label} className="rounded-2xl bg-[#FAF8F5] px-4 py-3.5">
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#141414]/45">
                      {label}
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-[#141414]">{val}</dd>
                  </div>
                ))}
              </dl>
            )}
          </section>
        )}

        {/* Saved Addresses */}
        {tab === "addresses" && (
          <section className="max-w-3xl space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="heading-serif text-2xl font-medium">Saved Addresses</h2>
              <Button
                variant="gold"
                size="sm"
                onClick={() => setShowAddressForm((v) => !v)}
              >
                {showAddressForm ? "Close Form" : "+ Add Address"}
              </Button>
            </div>

            {showAddressForm && (
              <form
                onSubmit={handleAddAddress}
                className="grid gap-4 rounded-3xl border border-[#141414]/10 bg-white p-6 sm:grid-cols-2"
              >
                <div>
                  <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#141414]/60">
                    Label
                  </label>
                  <select
                    value={addrForm.label}
                    onChange={(e) => setAddrForm({ ...addrForm, label: e.target.value })}
                    className="h-11 w-full rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-4 text-sm outline-none focus:border-[#B89758]"
                  >
                    <option>Home</option>
                    <option>Work</option>
                    <option>Gift / Other</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#141414]/60">
                    Recipient Name
                  </label>
                  <input
                    required
                    value={addrForm.recipient}
                    onChange={(e) => setAddrForm({ ...addrForm, recipient: e.target.value })}
                    placeholder="Full name"
                    className="h-11 w-full rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-4 text-sm outline-none focus:border-[#B89758]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#141414]/60">
                    Phone
                  </label>
                  <input
                    required
                    value={addrForm.phone}
                    onChange={(e) => setAddrForm({ ...addrForm, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="h-11 w-full rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-4 text-sm outline-none focus:border-[#B89758]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#141414]/60">
                    Pincode
                  </label>
                  <input
                    required
                    value={addrForm.pincode}
                    onChange={(e) => setAddrForm({ ...addrForm, pincode: e.target.value })}
                    placeholder="400001"
                    className="h-11 w-full rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-4 text-sm outline-none focus:border-[#B89758]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#141414]/60">
                    Street Address / Flat No.
                  </label>
                  <input
                    required
                    value={addrForm.line1}
                    onChange={(e) => setAddrForm({ ...addrForm, line1: e.target.value })}
                    placeholder="Apartment, street, landmark"
                    className="h-11 w-full rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-4 text-sm outline-none focus:border-[#B89758]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#141414]/60">
                    City
                  </label>
                  <input
                    required
                    value={addrForm.city}
                    onChange={(e) => setAddrForm({ ...addrForm, city: e.target.value })}
                    placeholder="Mumbai"
                    className="h-11 w-full rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-4 text-sm outline-none focus:border-[#B89758]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#141414]/60">
                    State
                  </label>
                  <input
                    required
                    value={addrForm.state}
                    onChange={(e) => setAddrForm({ ...addrForm, state: e.target.value })}
                    placeholder="Maharashtra"
                    className="h-11 w-full rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-4 text-sm outline-none focus:border-[#B89758]"
                  />
                </div>
                <div className="sm:col-span-2 flex gap-3">
                  <Button type="submit" variant="primary" size="md">
                    Save Address
                  </Button>
                </div>
              </form>
            )}

            {addresses.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-[#141414]/20 py-14 text-center">
                <p className="heading-serif text-2xl text-[#141414]/65">
                  No addresses saved yet
                </p>
                <p className="mt-1 text-sm text-[#141414]/45">
                  Add a delivery address for faster insured checkout.
                </p>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                {addresses.map((addr) => (
                  <article
                    key={addr.id}
                    className="rounded-2xl border border-[#141414]/10 bg-white p-5"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-[#141414]">{addr.label}</span>
                        {addr.isDefault && <Badge tone="gold">Default</Badge>}
                      </div>
                      <button
                        onClick={() => removeAddress(addr.id)}
                        className="text-xs text-[#141414]/40 hover:text-red-600"
                      >
                        Remove
                      </button>
                    </div>
                    <p className="mt-3 text-sm font-medium text-[#141414]">{addr.recipient}</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#141414]/60">
                      {addr.line1}, {addr.city}, {addr.state} – {addr.pincode}
                    </p>
                    <p className="mt-1 text-xs text-[#141414]/50">Phone: {addr.phone}</p>
                    {!addr.isDefault && (
                      <button
                        onClick={() => setDefaultAddress(addr.id)}
                        className="mt-3 text-xs font-medium text-[#B89758] underline"
                      >
                        Set as default
                      </button>
                    )}
                  </article>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Orders */}
        {tab === "orders" && (
          <section className="max-w-3xl space-y-5">
            <h2 className="heading-serif text-2xl font-medium">Order History</h2>
            {orders.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-[#141414]/20 py-14 text-center">
                <p className="heading-serif text-2xl text-[#141414]/65">
                  No orders yet
                </p>
                <p className="mt-1 text-sm text-[#141414]/45">
                  Orders placed from your shopping bag will appear here.
                </p>
                <Link href="/collection/necklaces" className="mt-5 inline-block">
                  <Button variant="gold" size="sm">Shop Collections</Button>
                </Link>
              </div>
            ) : (
              orders.map((order) => (
                <article
                  key={order.id}
                  className="rounded-2xl border border-[#141414]/10 bg-white p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#141414]/8 pb-4">
                    <div>
                      <p className="text-sm font-semibold text-[#141414]">
                        Order {order.id}
                      </p>
                      <p className="text-xs text-[#141414]/50">
                        Placed {new Date(order.placedAt).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge tone="gold">{order.status}</Badge>
                      <span className="heading-serif text-xl font-semibold text-[#141414]">
                        {formatINR(order.total)}
                      </span>
                    </div>
                  </div>
                  <ul className="mt-4 space-y-3">
                    {order.items.map((item) => (
                      <li key={item.variantId} className="flex items-center gap-3">
                        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-[#efe9df]">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            sizes="56px"
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <Link
                            href={`/product/${item.productSlug}`}
                            className="text-sm font-medium text-[#141414] hover:text-[#B89758]"
                          >
                            {item.name}
                          </Link>
                          <p className="text-xs text-[#141414]/55">
                            {item.variantLabel} · Qty {item.quantity}
                          </p>
                        </div>
                        <span className="text-sm font-medium">
                          {formatINR(item.unitPrice * item.quantity)}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 border-t border-[#141414]/8 pt-3 text-xs text-[#141414]/50">
                    Shipping to: {order.shippingAddress}
                  </p>
                </article>
              ))
            )}
          </section>
        )}

        {/* Wishlist */}
        {tab === "wishlist" && (
          <section>
            <div className="mb-6 flex items-center justify-between">
              <h2 className="heading-serif text-2xl font-medium">Saved Wishlist</h2>
              <Link
                href="/wishlist"
                className="text-sm font-medium text-[#B89758] hover:underline"
              >
                Open full wishlist →
              </Link>
            </div>
            {savedProducts.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-[#141414]/20 py-14 text-center">
                <p className="heading-serif text-2xl text-[#141414]/65">
                  No saved pieces yet
                </p>
                <p className="mt-1 text-sm text-[#141414]/45">
                  Tap the heart icon on any piece to curate your wishlist.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
                {savedProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            )}
          </section>
        )}

        {/* Concierge & Assurance */}
        {tab === "concierge" && (
          <section className="grid max-w-3xl gap-5 sm:grid-cols-2">
            {[
              {
                title: "Dedicated Jewellery Concierge",
                desc: "Book a private video consultation for bridal styling, custom engraving, or sizing help.",
                meta: "care@aurelia.in · +91 22 4000 1916",
              },
              {
                title: "BIS 916 Hallmark Guarantee",
                desc: "Every gold piece carries a unique 6-digit HUID code verifiable on the BIS Care app.",
                meta: "Independently assayed purity",
              },
              {
                title: "Lifetime Exchange & Buyback",
                desc: "Upgrade any Aurelia gold or diamond piece at prevailing market rates with full transparency.",
                meta: "Zero hidden deductions",
              },
              {
                title: "Insured Doorstep Delivery",
                desc: "Tamper-evident packaging with full transit insurance across India at no extra cost.",
                meta: "15-day hassle-free returns",
              },
            ].map((card) => (
              <article
                key={card.title}
                className="rounded-2xl border border-[#141414]/10 bg-white p-6"
              >
                <h3 className="heading-serif text-2xl font-medium text-[#141414]">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#141414]/60">
                  {card.desc}
                </p>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#B89758]">
                  {card.meta}
                </p>
              </article>
            ))}
          </section>
        )}
      </div>
    </div>
  );
}

export default function ProfilePage() {
  return (
    <Suspense
      fallback={
        <div className="container-luxury py-16 text-sm text-[#141414]/50">
          Loading profile…
        </div>
      }
    >
      <ProfileContent />
    </Suspense>
  );
}
