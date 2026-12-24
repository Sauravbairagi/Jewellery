// src/lib/store.tsx
"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { CartItem, Order, SavedAddress, UserProfile } from "@/types/jewellery";
import { PROMO_CODES } from "@/data/products";

interface StoreState {
  cart: CartItem[];
  wishlist: string[];
  profile: UserProfile;
  addresses: SavedAddress[];
  orders: Order[];
  promo: string | null;
  addToCart: (item: CartItem) => void;
  removeFromCart: (variantId: string) => void;
  updateQty: (variantId: string, qty: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  updateProfile: (profile: UserProfile) => void;
  clearProfile: () => void;
  addAddress: (address: Omit<SavedAddress, "id">) => void;
  removeAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  placeOrder: (shippingAddress: string) => Order | null;
  applyPromo: (code: string) => boolean;
  removePromo: () => void;
  subtotal: number;
  discount: number;
  total: number;
  cartCount: number;
  promoLabel: string | null;
}

const StoreContext = createContext<StoreState | null>(null);

const CART_KEY = "aurelia.cart.v1";
const WISHLIST_KEY = "aurelia.wishlist.v1";
const PROMO_KEY = "aurelia.promo.v1";
const PROFILE_KEY = "aurelia.profile.v1";
const ADDRESSES_KEY = "aurelia.addresses.v1";
const ORDERS_KEY = "aurelia.orders.v1";
const STORE_EVENT = "aurelia:storage";

const DEFAULT_PROFILE: UserProfile = {
  fullName: "",
  email: "",
  phone: "",
  ringSize: "",
  occasionDate: "",
};

const EMPTY_CART: CartItem[] = [];
const EMPTY_WISHLIST: string[] = [];
const EMPTY_ADDRESSES: SavedAddress[] = [];
const EMPTY_ORDERS: Order[] = [];

const snapshotCache = new Map<string, { raw: string | null; value: unknown }>();

function readSnapshot<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(key);
  } catch {
    return fallback;
  }
  const cached = snapshotCache.get(key);
  if (cached && cached.raw === raw) {
    return cached.value as T;
  }
  let value: T = fallback;
  if (raw !== null) {
    try {
      value = JSON.parse(raw) as T;
    } catch {
      value = fallback;
    }
  }
  snapshotCache.set(key, { raw, value });
  return value;
}

function writeStorage<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  try {
    const raw = JSON.stringify(value);
    window.localStorage.setItem(key, raw);
    snapshotCache.set(key, { raw, value });
    window.dispatchEvent(new Event(STORE_EVENT));
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}

function subscribeStorage(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener(STORE_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(STORE_EVENT, handler);
  };
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const cart = useSyncExternalStore(
    subscribeStorage,
    () => readSnapshot<CartItem[]>(CART_KEY, EMPTY_CART),
    () => EMPTY_CART
  );
  const wishlist = useSyncExternalStore(
    subscribeStorage,
    () => readSnapshot<string[]>(WISHLIST_KEY, EMPTY_WISHLIST),
    () => EMPTY_WISHLIST
  );
  const promo = useSyncExternalStore(
    subscribeStorage,
    () => readSnapshot<string | null>(PROMO_KEY, null),
    () => null
  );
  const profile = useSyncExternalStore(
    subscribeStorage,
    () => readSnapshot<UserProfile>(PROFILE_KEY, DEFAULT_PROFILE),
    () => DEFAULT_PROFILE
  );
  const addresses = useSyncExternalStore(
    subscribeStorage,
    () => readSnapshot<SavedAddress[]>(ADDRESSES_KEY, EMPTY_ADDRESSES),
    () => EMPTY_ADDRESSES
  );
  const orders = useSyncExternalStore(
    subscribeStorage,
    () => readSnapshot<Order[]>(ORDERS_KEY, EMPTY_ORDERS),
    () => EMPTY_ORDERS
  );

  const addToCart = useCallback((item: CartItem) => {
    const prev = readSnapshot<CartItem[]>(CART_KEY, EMPTY_CART);
    const existing = prev.find((c) => c.variantId === item.variantId);
    const next = existing
      ? prev.map((c) =>
          c.variantId === item.variantId
            ? { ...c, quantity: c.quantity + item.quantity }
            : c
        )
      : [...prev, item];
    writeStorage(CART_KEY, next);
  }, []);

  const removeFromCart = useCallback((variantId: string) => {
    const prev = readSnapshot<CartItem[]>(CART_KEY, EMPTY_CART);
    writeStorage(
      CART_KEY,
      prev.filter((c) => c.variantId !== variantId)
    );
  }, []);

  const updateQty = useCallback((variantId: string, qty: number) => {
    const prev = readSnapshot<CartItem[]>(CART_KEY, EMPTY_CART);
    if (qty <= 0) {
      writeStorage(
        CART_KEY,
        prev.filter((c) => c.variantId !== variantId)
      );
      return;
    }
    writeStorage(
      CART_KEY,
      prev.map((c) => (c.variantId === variantId ? { ...c, quantity: qty } : c))
    );
  }, []);

  const clearCart = useCallback(() => writeStorage<CartItem[]>(CART_KEY, []), []);

  const toggleWishlist = useCallback((productId: string) => {
    const prev = readSnapshot<string[]>(WISHLIST_KEY, EMPTY_WISHLIST);
    const next = prev.includes(productId)
      ? prev.filter((id) => id !== productId)
      : [...prev, productId];
    writeStorage(WISHLIST_KEY, next);
  }, []);

  const updateProfile = useCallback((next: UserProfile) => {
    writeStorage<UserProfile>(PROFILE_KEY, next);
  }, []);

  const clearProfile = useCallback(() => {
    writeStorage<UserProfile>(PROFILE_KEY, DEFAULT_PROFILE);
  }, []);

  const addAddress = useCallback((address: Omit<SavedAddress, "id">) => {
    const prev = readSnapshot<SavedAddress[]>(ADDRESSES_KEY, EMPTY_ADDRESSES);
    const makeDefault = address.isDefault || prev.length === 0;
    const cleaned = makeDefault ? prev.map((a) => ({ ...a, isDefault: false })) : prev;
    const created: SavedAddress = {
      ...address,
      id: `addr-${Date.now()}`,
      isDefault: makeDefault,
    };
    writeStorage<SavedAddress[]>(ADDRESSES_KEY, [created, ...cleaned]);
  }, []);

  const removeAddress = useCallback((id: string) => {
    const prev = readSnapshot<SavedAddress[]>(ADDRESSES_KEY, EMPTY_ADDRESSES);
    const filtered = prev.filter((a) => a.id !== id);
    if (filtered.length > 0 && !filtered.some((a) => a.isDefault)) {
      filtered[0] = { ...filtered[0], isDefault: true };
    }
    writeStorage<SavedAddress[]>(ADDRESSES_KEY, filtered);
  }, []);

  const setDefaultAddress = useCallback((id: string) => {
    const prev = readSnapshot<SavedAddress[]>(ADDRESSES_KEY, EMPTY_ADDRESSES);
    writeStorage<SavedAddress[]>(
      ADDRESSES_KEY,
      prev.map((a) => ({ ...a, isDefault: a.id === id }))
    );
  }, []);

  const applyPromo = useCallback((code: string) => {
    const key = code.trim().toUpperCase();
    if (PROMO_CODES[key]) {
      writeStorage<string | null>(PROMO_KEY, key);
      return true;
    }
    return false;
  }, []);

  const removePromo = useCallback(() => writeStorage<string | null>(PROMO_KEY, null), []);

  const placeOrder = useCallback((shippingAddress: string): Order | null => {
    const currentCart = readSnapshot<CartItem[]>(CART_KEY, EMPTY_CART);
    if (currentCart.length === 0) return null;
    const currentPromo = readSnapshot<string | null>(PROMO_KEY, null);
    const orderSubtotal = currentCart.reduce((sum, c) => sum + c.unitPrice * c.quantity, 0);
    const pct = currentPromo ? PROMO_CODES[currentPromo]?.percent ?? 0 : 0;
    const orderDiscount = Math.round((orderSubtotal * pct) / 100);
    const orderTotal = Math.max(0, orderSubtotal - orderDiscount);

    const newOrder: Order = {
      id: `AUR-${String(Date.now()).slice(-6)}`,
      placedAt: new Date().toISOString(),
      status: "Confirmed",
      items: currentCart,
      subtotal: orderSubtotal,
      discount: orderDiscount,
      total: orderTotal,
      promoCode: currentPromo,
      shippingAddress,
    };

    const prevOrders = readSnapshot<Order[]>(ORDERS_KEY, EMPTY_ORDERS);
    writeStorage<Order[]>(ORDERS_KEY, [newOrder, ...prevOrders]);
    writeStorage<CartItem[]>(CART_KEY, []);
    writeStorage<string | null>(PROMO_KEY, null);
    return newOrder;
  }, []);

  const subtotal = useMemo(
    () => cart.reduce((sum, c) => sum + c.unitPrice * c.quantity, 0),
    [cart]
  );

  const discount = useMemo(() => {
    if (!promo) return 0;
    const pct = PROMO_CODES[promo]?.percent ?? 0;
    return Math.round((subtotal * pct) / 100);
  }, [promo, subtotal]);

  const total = Math.max(0, subtotal - discount);
  const cartCount = cart.reduce((sum, c) => sum + c.quantity, 0);
  const promoLabel = promo ? PROMO_CODES[promo]?.label ?? null : null;

  const value: StoreState = {
    cart,
    wishlist,
    profile,
    addresses,
    orders,
    promo,
    addToCart,
    removeFromCart,
    updateQty,
    clearCart,
    toggleWishlist,
    updateProfile,
    clearProfile,
    addAddress,
    removeAddress,
    setDefaultAddress,
    placeOrder,
    applyPromo,
    removePromo,
    subtotal,
    discount,
    total,
    cartCount,
    promoLabel,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreState {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
