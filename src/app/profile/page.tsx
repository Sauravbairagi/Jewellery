// src/app/profile/page.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import ProductCard from "@/components/product/ProductCard";
import {
  InvoiceModal,
  OrderReasonModal,
  SupportTicketModal,
  TrackingModal,
} from "@/components/profile/ProfileModals";
import EnquiriesSection from "@/components/profile/EnquiriesSection";
// import { products } from "@/data/products"; // Hardcoded fallback disabled — loaded strictly from backend
import { formatINR } from "@/lib/formatters";
import { isMongoId, useStore } from "@/lib/store";
import {
  appointmentsApi,
  ordersApi,
  productsApi,
  supportApi,
} from "@/lib/api/services";
import { mapApiProduct } from "@/lib/api/adapters";
import { ApiError } from "@/lib/api/client";
import type { ApiAppointment, ApiSupportTicket } from "@/lib/api/types";
import type { Order, Product, SavedAddress, UserProfile } from "@/types/jewellery";

type TabId =
  | "details"
  | "addresses"
  | "orders"
  | "appointments"
  | "enquiries"
  | "support"
  | "wishlist"
  | "concierge";

const TABS: { id: TabId; label: string }[] = [
  { id: "details", label: "Personal Details" },
  { id: "addresses", label: "Addresses" },
  { id: "orders", label: "Orders" },
  { id: "appointments", label: "Appointments" },
  { id: "enquiries", label: "Enquiries" },
  { id: "support", label: "Support" },
  { id: "wishlist", label: "Wishlist" },
  { id: "concierge", label: "Assurance & Concierge" },
];

function ProfileContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab") as TabId | null;
  const tab: TabId = TABS.some((t) => t.id === tabParam) ? tabParam! : "details";

  const {
    authUser,
    isAuthenticated,
    authChecked,
    logout,
    profile,
    updateProfile,
    addresses,
    addAddress,
    updateAddress,
    removeAddress,
    setDefaultAddress,
    orders,
    refreshAccountData,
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
  const [actionMsg, setActionMsg] = useState("");
  const [actionError, setActionError] = useState("");

  // Order modals state
  const [trackingModal, setTrackingModal] = useState<{
    order: Order;
    data: Record<string, unknown> | null;
  } | null>(null);
  const [invoiceModal, setInvoiceModal] = useState<{
    order: Order;
    data: Record<string, unknown> | null;
  } | null>(null);
  const [reasonModal, setReasonModal] = useState<{
    order: Order;
    mode: "cancel" | "return" | "exchange";
  } | null>(null);
  const [reasonText, setReasonText] = useState("");
  const [reasonBusy, setReasonBusy] = useState(false);
  const [activeTicket, setActiveTicket] = useState<ApiSupportTicket | null>(null);
  const [editingAddressId, setEditingAddressId] = useState<string | null>(null);

  // Appointments state
  const [appointments, setAppointments] = useState<ApiAppointment[]>([]);
  const [apptDate, setApptDate] = useState("");
  const [apptSlot, setApptSlot] = useState("11:00 AM - 12:00 PM");
  const [apptType, setApptType] = useState<"virtual_consultation" | "in_store">(
    "virtual_consultation"
  );
  const [apptNotes, setApptNotes] = useState("");

  // Support tickets state
  const [tickets, setTickets] = useState<ApiSupportTicket[]>([]);
  const [ticketCategory, setTicketCategory] =
    useState<NonNullable<ApiSupportTicket["category"]>>("order");
  const [ticketPriority, setTicketPriority] =
    useState<NonNullable<ApiSupportTicket["priority"]>>("medium");
  const [ticketSubject, setTicketSubject] = useState("");
  const [ticketDesc, setTicketDesc] = useState("");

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

  useEffect(() => {
    if (!isAuthenticated) return;
    if (tab === "appointments") {
      appointmentsApi
        .list()
        .then((res) => setAppointments(res.appointments || []))
        .catch(() => {});
    }
    if (tab === "support") {
      supportApi
        .list()
        .then((res) => setTickets(res.tickets || []))
        .catch(() => {});
    }
  }, [isAuthenticated, tab]);

  const [catalogProducts, setCatalogProducts] = useState<Product[]>([]);

  useEffect(() => {
    if (tab !== "wishlist" && tab !== "orders") return;
    let active = true;
    productsApi
      .list({ limit: 50 })
      .then((res) => {
        if (active) setCatalogProducts((res.products || []).map(mapApiProduct));
      })
      .catch(() => {
        if (active) setCatalogProducts([]);
      });
    return () => {
      active = false;
    };
  }, [tab]);

  const resolveOrderItem = (item: Order["items"][number]) => {
    if (item.image) return { image: item.image, slug: item.productSlug };
    const matched = catalogProducts.find(
      (p) =>
        p.id === item.productId ||
        (item.productSlug && p.slug === item.productSlug) ||
        p.name.trim().toLowerCase() === item.name.trim().toLowerCase()
    );
    return {
      image: matched?.images[0] || "",
      slug: item.productSlug || matched?.slug || "",
    };
  };

  const savedProducts = catalogProducts.filter((p) => wishlist.includes(p.id));
  const displayName = authUser?.name || profile.fullName.trim() || "Aurelia Guest";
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
    setActionError("");
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionError("");
    try {
      await updateProfile(draft);
      setEditing(false);
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 3000);
    } catch (err) {
      setActionError(err instanceof ApiError ? err.message : "Could not save profile.");
    }
  };

  const handleSaveAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!addrForm.recipient.trim() || !addrForm.line1.trim() || !addrForm.city.trim()) return;
    if (editingAddressId) {
      await updateAddress(editingAddressId, addrForm);
      setEditingAddressId(null);
      setActionMsg("Address updated.");
    } else {
      await addAddress(addrForm);
      setActionMsg("Address saved.");
    }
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

  const openEditAddress = (addr: SavedAddress) => {
    setEditingAddressId(addr.id);
    setAddrForm({
      label: addr.label,
      recipient: addr.recipient,
      phone: addr.phone,
      line1: addr.line1,
      city: addr.city,
      state: addr.state,
      pincode: addr.pincode,
      isDefault: Boolean(addr.isDefault),
    });
    setShowAddressForm(true);
  };

  const openOrderTracking = async (order: Order) => {
    setActionError("");
    if (isAuthenticated && order.apiId && isMongoId(order.apiId)) {
      try {
        const res = await ordersApi.getTracking(order.apiId);
        setTrackingModal({ order, data: res });
        return;
      } catch {
        // Show clean local order tracking modal
      }
    }
    setTrackingModal({ order, data: null });
  };

  const openOrderInvoice = async (order: Order) => {
    setActionError("");
    if (isAuthenticated && order.apiId && isMongoId(order.apiId)) {
      try {
        const res = await ordersApi.getInvoice(order.apiId);
        setInvoiceModal({ order, data: res.invoice });
        return;
      } catch {
        // Show clean printable invoice from order snapshot
      }
    }
    setInvoiceModal({ order, data: null });
  };

  const submitReasonAction = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reasonModal) return;
    const { order, mode } = reasonModal;
    setReasonBusy(true);
    setActionError("");
    setActionMsg("");
    try {
      const apiId = order.apiId;
      if (!isAuthenticated || !apiId || !isMongoId(apiId)) {
        setActionError("Sign in with a synced backend order to submit this request.");
        return;
      }
      if (mode === "cancel") {
        await ordersApi.cancel(apiId, reasonText.trim() || undefined);
        setActionMsg(`Order ${order.id} cancelled.`);
        await refreshAccountData();
      } else if (mode === "return") {
        const res = await ordersApi.requestReturn(apiId, reasonText.trim());
        setActionMsg(`Return requested (${res.returnRequest?._id || "submitted"}).`);
      } else {
        const res = await ordersApi.requestExchange(apiId, reasonText.trim());
        setActionMsg(`Exchange requested (${res.exchangeRequest?._id || "submitted"}).`);
      }
      setReasonModal(null);
      setReasonText("");
    } catch (err) {
      setActionError(err instanceof ApiError ? err.message : "Order action failed.");
    } finally {
      setReasonBusy(false);
    }
  };

  const openTicketDetail = async (ticket: ApiSupportTicket) => {
    setActiveTicket(ticket);
    if (isAuthenticated && isMongoId(ticket._id)) {
      try {
        const res = await supportApi.getById(ticket._id);
        if (res.ticket) setActiveTicket(res.ticket);
      } catch {
        // Keep list summary open
      }
    }
  };

  const handleBookAppointment = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionError("");
    setActionMsg("");
    try {
      const res = await appointmentsApi.create({
        type: apptType,
        preferredDate: apptDate,
        timeSlot: apptSlot,
        storeLocation: "Virtual Video Call",
        notes: apptNotes.trim() || undefined,
      });
      setAppointments((prev) => [res.appointment, ...prev]);
      setApptNotes("");
      setActionMsg("Appointment booked successfully.");
    } catch (err) {
      setActionError(err instanceof ApiError ? err.message : "Could not book appointment.");
    }
  };

  const handleCancelAppointment = async (id: string) => {
    try {
      const res = await appointmentsApi.cancel(id);
      setAppointments((prev) => prev.map((a) => (a._id === id ? res.appointment : a)));
      setActionMsg("Appointment cancelled.");
    } catch (err) {
      setActionError(err instanceof ApiError ? err.message : "Could not cancel appointment.");
    }
  };

  const handleCreateTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionError("");
    setActionMsg("");
    try {
      const res = await supportApi.create({
        category: ticketCategory,
        priority: ticketPriority,
        subject: ticketSubject.trim(),
        description: ticketDesc.trim(),
      });
      setTickets((prev) => [res.ticket, ...prev]);
      setTicketSubject("");
      setTicketDesc("");
      setActionMsg("Support ticket created.");
    } catch (err) {
      setActionError(err instanceof ApiError ? err.message : "Could not create ticket.");
    }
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

      {/* Sign-in prompt when browsing as guest */}
      {authChecked && !isAuthenticated && (
        <div className="mb-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#B89758]/35 bg-[#f7f2e8] px-5 py-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-[#141414]">
              Sign in to sync your Aurelia account
            </p>
            <p className="mt-0.5 text-xs text-[#141414]/60">
              Connect your profile, addresses, orders, appointments and support tickets with the server.
            </p>
          </div>
          <Link href="/auth?next=/profile" className="shrink-0">
            <Button variant="gold" size="sm">
              Sign In / Register
            </Button>
          </Link>
        </div>
      )}

      {/* Profile Header Card */}
      <section className="rounded-3xl bg-[#141414] p-6 text-[#FAF8F5] sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-5">
            <div className="heading-serif flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[#B89758]/60 bg-[#B89758]/15 text-2xl font-medium text-[#B89758] sm:h-20 sm:w-20 sm:text-3xl">
              {initials || "A"}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="heading-serif text-3xl font-medium sm:text-4xl">
                  {displayName}
                </h1>
                <Badge tone="gold">
                  {isAuthenticated
                    ? "Verified Member"
                    : authChecked
                    ? "Guest"
                    : "Verifying…"}
                </Badge>
              </div>
              <p className="mt-1 text-sm text-[#FAF8F5]/65">
                {authUser?.email ||
                  profile.email ||
                  "Add your email and details for a personalized experience."}
              </p>
              {(authUser?.phone || profile.phone) && (
                <p className="mt-0.5 text-xs text-[#FAF8F5]/50">
                  {authUser?.phone || profile.phone}
                </p>
              )}
              {isAuthenticated && (
                <button
                  type="button"
                  onClick={() => void logout(false)}
                  className="mt-2 text-xs text-[#e5cfa1] underline hover:opacity-80"
                >
                  Sign out
                </button>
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
              onClick={() => {
                setActionMsg("");
                setActionError("");
                setTab(t.id);
              }}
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

      {actionMsg && (
        <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-800">
          {actionMsg}
        </div>
      )}
      {actionError && (
        <div className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
          {actionError}
        </div>
      )}

      {/* Tab Body */}
      <div className="mt-8">
        {/* Personal Details */}
        {tab === "details" && (
          <section className="max-w-2xl rounded-3xl border border-[#141414]/10 bg-white p-6 sm:p-8">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="heading-serif text-2xl font-medium">Personal Details</h2>
                <p className="mt-1 text-xs text-[#141414]/55">
                  {isAuthenticated
                    ? "Synced with your Aurelia account (PATCH /users/me)."
                    : authChecked
                    ? "Saved locally in your browser until you sign in."
                    : "Verifying your account session…"}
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
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    title="Enter a 10-digit mobile number"
                    value={draft.phone}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        phone: e.target.value.replace(/\D/g, "").slice(0, 10),
                      })
                    }
                    placeholder="9876543210"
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
                    value={
                      typeof draft.occasionDate === "string" &&
                      /^\d{4}-\d{2}-\d{2}/.test(draft.occasionDate)
                        ? draft.occasionDate.slice(0, 10)
                        : ""
                    }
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
                  ["Full Name", authUser?.name || profile.fullName || "Not set"],
                  ["Email Address", authUser?.email || profile.email || "Not set"],
                  ["Phone Number", authUser?.phone || profile.phone || "Not set"],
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
                onClick={() => {
                  setEditingAddressId(null);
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
                  setShowAddressForm((v) => !v);
                }}
              >
                {showAddressForm ? "Close Form" : "+ Add Address"}
              </Button>
            </div>

            {showAddressForm && (
              <form
                onSubmit={handleSaveAddress}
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
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    pattern="[0-9]{10}"
                    title="Enter a 10-digit mobile number"
                    value={addrForm.phone}
                    onChange={(e) =>
                      setAddrForm({
                        ...addrForm,
                        phone: e.target.value.replace(/\D/g, "").slice(0, 10),
                      })
                    }
                    placeholder="9876543210"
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
                <div className="flex gap-3 sm:col-span-2">
                  <Button type="submit" variant="primary" size="md">
                    {editingAddressId ? "Update Address" : "Save Address"}
                  </Button>
                  {editingAddressId && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="md"
                      onClick={() => {
                        setEditingAddressId(null);
                        setShowAddressForm(false);
                      }}
                    >
                      Cancel
                    </Button>
                  )}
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
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => openEditAddress(addr)}
                          className="text-xs font-medium text-[#B89758] hover:underline"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => void removeAddress(addr.id)}
                          className="text-xs text-[#141414]/40 hover:text-red-600"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                    <p className="mt-3 text-sm font-medium text-[#141414]">{addr.recipient}</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#141414]/60">
                      {addr.line1}, {addr.city}, {addr.state} – {addr.pincode}
                    </p>
                    <p className="mt-1 text-xs text-[#141414]/50">Phone: {addr.phone}</p>
                    {!addr.isDefault && (
                      <button
                        onClick={() => void setDefaultAddress(addr.id)}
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
                        Placed{" "}
                        {new Date(order.placedAt).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge tone={order.status === "Cancelled" ? "dark" : "gold"}>
                        {order.status}
                      </Badge>
                      <span className="heading-serif text-xl font-semibold text-[#141414]">
                        {formatINR(order.total)}
                      </span>
                    </div>
                  </div>
                  <ul className="mt-4 space-y-3">
                    {order.items.map((item) => {
                      const resolved = resolveOrderItem(item);
                      return (
                        <li key={item.variantId} className="flex items-center gap-3">
                          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-[#efe9df]">
                            {resolved.image ? (
                              <Image
                                src={resolved.image}
                                alt={item.name}
                                fill
                                unoptimized={resolved.image.startsWith("data:")}
                                sizes="56px"
                                className="object-cover"
                              />
                            ) : null}
                          </div>
                          <div className="min-w-0 flex-1">
                            <Link
                              href={
                                resolved.slug ? `/product/${resolved.slug}` : "/profile?tab=orders"
                              }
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
                      );
                    })}
                  </ul>
                  <p className="mt-4 border-t border-[#141414]/8 pt-3 text-xs text-[#141414]/50">
                    Shipping to: {order.shippingAddress}
                  </p>

                  {order.status !== "Cancelled" && order.trackingUrl && (
                    <a
                      href={order.trackingUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-block text-xs font-medium text-[#B89758] underline"
                    >
                      Track ({order.carrier || "Courier"}: {order.trackingNumber}) →
                    </a>
                  )}

                  <div className="mt-3 flex flex-wrap gap-2 border-t border-[#141414]/8 pt-3">
                    {order.status !== "Cancelled" && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => void openOrderTracking(order)}
                      >
                        Track
                      </Button>
                    )}
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => void openOrderInvoice(order)}
                    >
                      Invoice
                    </Button>
                    {isAuthenticated && order.apiId && isMongoId(order.apiId) && (
                      <>
                        {order.status !== "Cancelled" && order.status !== "Delivered" && (
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => {
                              setReasonText("");
                              setReasonModal({ order, mode: "cancel" });
                            }}
                          >
                            Cancel
                          </Button>
                        )}
                        {order.status === "Delivered" && (
                          <>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => {
                                setReasonText("");
                                setReasonModal({ order, mode: "return" });
                              }}
                            >
                              Request Return
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => {
                                setReasonText("");
                                setReasonModal({ order, mode: "exchange" });
                              }}
                            >
                              Request Exchange
                            </Button>
                          </>
                        )}
                      </>
                    )}
                  </div>
                </article>
              ))
            )}
          </section>
        )}

        {/* Appointments */}
        {tab === "appointments" && (
          <section className="max-w-3xl space-y-6">
            <h2 className="heading-serif text-2xl font-medium">My Appointments</h2>
            {!authChecked ? (
              <div className="rounded-3xl border border-[#141414]/10 bg-white py-14 text-center text-xs text-[#141414]/50">
                Checking your account session…
              </div>
            ) : !isAuthenticated ? (
              <div className="rounded-3xl border border-dashed border-[#141414]/20 py-14 text-center">
                <p className="text-sm text-[#141414]/60">
                  Sign in to book and manage private jewellery consultations.
                </p>
                <Link href="/auth?next=/profile?tab=appointments" className="mt-4 inline-block">
                  <Button variant="gold" size="sm">Sign In</Button>
                </Link>
              </div>
            ) : (
              <>
                <form
                  onSubmit={handleBookAppointment}
                  className="grid gap-4 rounded-3xl border border-[#141414]/10 bg-white p-6 sm:grid-cols-2"
                >
                  <select
                    value={apptType}
                    onChange={(e) =>
                      setApptType(e.target.value as "virtual_consultation" | "in_store")
                    }
                    className="h-11 rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-4 text-sm outline-none focus:border-[#B89758]"
                  >
                    <option value="virtual_consultation">Virtual Consultation</option>
                    <option value="in_store">In-Store Boutique Visit</option>
                  </select>
                  <input
                    required
                    type="date"
                    value={apptDate}
                    onChange={(e) => setApptDate(e.target.value)}
                    className="h-11 rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-4 text-sm outline-none focus:border-[#B89758]"
                  />
                  <select
                    value={apptSlot}
                    onChange={(e) => setApptSlot(e.target.value)}
                    className="h-11 rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-4 text-sm outline-none focus:border-[#B89758]"
                  >
                    <option>10:00 AM - 11:00 AM</option>
                    <option>11:00 AM - 12:00 PM</option>
                    <option>02:00 PM - 03:00 PM</option>
                    <option>04:00 PM - 05:00 PM</option>
                  </select>
                  <input
                    value={apptNotes}
                    onChange={(e) => setApptNotes(e.target.value)}
                    placeholder="Notes (optional)"
                    className="h-11 rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-4 text-sm outline-none focus:border-[#B89758]"
                  />
                  <div className="sm:col-span-2">
                    <Button type="submit" variant="primary" size="sm">
                      Book Appointment
                    </Button>
                  </div>
                </form>

                {appointments.length === 0 ? (
                  <p className="text-sm text-[#141414]/50">No appointments booked yet.</p>
                ) : (
                  <div className="space-y-3">
                    {appointments.map((a) => (
                      <article
                        key={a._id}
                        className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#141414]/10 bg-white p-4"
                      >
                        <div>
                          <p className="text-sm font-semibold capitalize text-[#141414]">
                            {a.type.replace("_", " ")} · {a.preferredDate}
                          </p>
                          <p className="text-xs text-[#141414]/55">
                            {a.timeSlot} {a.storeLocation ? `· ${a.storeLocation}` : ""}
                          </p>
                          {a.notes && <p className="mt-1 text-xs text-[#141414]/70">{a.notes}</p>}
                        </div>
                        <div className="flex items-center gap-3">
                          <Badge tone="gold">{a.status || "requested"}</Badge>
                          {a.status !== "cancelled" && (
                            <button
                              type="button"
                              onClick={() => void handleCancelAppointment(a._id)}
                              className="text-xs text-red-600 underline"
                            >
                              Cancel
                            </button>
                          )}
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </>
            )}
          </section>
        )}

        {/* Enquiries */}
        {tab === "enquiries" && (
          <EnquiriesSection authUser={authUser} profile={profile} />
        )}

        {/* Support Tickets */}
        {tab === "support" && (
          <section className="max-w-3xl space-y-6">
            <h2 className="heading-serif text-2xl font-medium">Support Tickets</h2>
            {!authChecked ? (
              <div className="rounded-3xl border border-[#141414]/10 bg-white py-14 text-center text-xs text-[#141414]/50">
                Checking your account session…
              </div>
            ) : !isAuthenticated ? (
              <div className="rounded-3xl border border-dashed border-[#141414]/20 py-14 text-center">
                <p className="text-sm text-[#141414]/60">
                  Sign in to raise a support ticket or track existing requests.
                </p>
                <Link href="/auth?next=/profile?tab=support" className="mt-4 inline-block">
                  <Button variant="gold" size="sm">Sign In</Button>
                </Link>
              </div>
            ) : (
              <>
                <form
                  onSubmit={handleCreateTicket}
                  className="grid gap-4 rounded-3xl border border-[#141414]/10 bg-white p-6 sm:grid-cols-2"
                >
                  <select
                    value={ticketCategory}
                    onChange={(e) =>
                      setTicketCategory(
                        e.target.value as NonNullable<ApiSupportTicket["category"]>
                      )
                    }
                    className="h-11 rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-4 text-sm outline-none focus:border-[#B89758]"
                  >
                    <option value="order">Order</option>
                    <option value="payment">Payment</option>
                    <option value="product">Product</option>
                    <option value="return_exchange">Return / Exchange</option>
                    <option value="general">General</option>
                  </select>
                  <select
                    value={ticketPriority}
                    onChange={(e) =>
                      setTicketPriority(
                        e.target.value as NonNullable<ApiSupportTicket["priority"]>
                      )
                    }
                    className="h-11 rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-4 text-sm outline-none focus:border-[#B89758]"
                  >
                    <option value="low">Low Priority</option>
                    <option value="medium">Medium Priority</option>
                    <option value="high">High Priority</option>
                  </select>
                  <input
                    required
                    value={ticketSubject}
                    onChange={(e) => setTicketSubject(e.target.value)}
                    placeholder="Subject"
                    className="h-11 rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-4 text-sm outline-none focus:border-[#B89758] sm:col-span-2"
                  />
                  <textarea
                    required
                    rows={3}
                    value={ticketDesc}
                    onChange={(e) => setTicketDesc(e.target.value)}
                    placeholder="Describe how we can help…"
                    className="rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-4 py-2.5 text-sm outline-none focus:border-[#B89758] sm:col-span-2"
                  />
                  <div className="sm:col-span-2">
                    <Button type="submit" variant="primary" size="sm">
                      Submit Ticket
                    </Button>
                  </div>
                </form>

                {tickets.length === 0 ? (
                  <p className="text-sm text-[#141414]/50">No support tickets yet.</p>
                ) : (
                  <div className="space-y-3">
                    {tickets.map((t) => (
                      <article
                        key={t._id}
                        className="rounded-2xl border border-[#141414]/10 bg-white p-5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="text-sm font-semibold text-[#141414]">{t.subject}</h3>
                          <Badge tone="gold">{t.status || "open"}</Badge>
                        </div>
                        <p className="mt-1.5 text-xs text-[#141414]/65">{t.description}</p>
                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#141414]/8 pt-2.5">
                          <span className="text-[11px] capitalize text-[#141414]/45">
                            {t.category?.replace("_", " ") || "general"} · {t.priority || "medium"} priority
                          </span>
                          <button
                            type="button"
                            onClick={() => void openTicketDetail(t)}
                            className="text-xs font-medium text-[#B89758] hover:underline"
                          >
                            View Details →
                          </button>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </>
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
            <div className="sm:col-span-2">
              <Link href="/contact">
                <Button variant="gold" size="md">
                  Open Enquiries & Appointments →
                </Button>
              </Link>
            </div>
          </section>
        )}
      </div>

      {/* Modals */}
      <OrderReasonModal
        open={Boolean(reasonModal)}
        mode={reasonModal?.mode || "return"}
        orderId={reasonModal?.order.id || ""}
        reason={reasonText}
        busy={reasonBusy}
        onReasonChange={setReasonText}
        onClose={() => setReasonModal(null)}
        onSubmit={submitReasonAction}
      />
      <TrackingModal
        open={Boolean(trackingModal)}
        order={trackingModal?.order || null}
        trackingData={trackingModal?.data || null}
        onClose={() => setTrackingModal(null)}
      />
      <InvoiceModal
        open={Boolean(invoiceModal)}
        order={invoiceModal?.order || null}
        invoiceData={invoiceModal?.data || null}
        onClose={() => setInvoiceModal(null)}
      />
      <SupportTicketModal
        open={Boolean(activeTicket)}
        ticket={activeTicket}
        onClose={() => setActiveTicket(null)}
      />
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
