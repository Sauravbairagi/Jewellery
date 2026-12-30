// src/lib/store.tsx
"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { CartItem, Order, SavedAddress, UserProfile } from "@/types/jewellery";
// import { PROMO_CODES } from "@/data/products"; // Hardcoded fallback disabled — loaded strictly from backend
import { ApiError, getAccessToken, setAccessToken } from "@/lib/api/client";
import {
  authApi,
  cartApi,
  couponsApi,
  ordersApi,
  productsApi,
  usersApi,
  wishlistApi,
} from "@/lib/api/services";
import type { ApiCoupon } from "@/lib/api/types";
import {
  mapApiAddress,
  mapApiCartItems,
  mapApiOrder,
  mapApiWishlistIds,
} from "@/lib/api/adapters";
import type { ApiUser } from "@/lib/api/types";

export const isMongoId = (id?: string | null): boolean =>
  Boolean(id && /^[0-9a-fA-F]{24}$/.test(id));

export const realVariantId = (
  variantId?: string | null,
  productId?: string | null
): string | undefined =>
  isMongoId(variantId) && variantId !== productId ? variantId! : undefined;

interface StoreState {
  // Auth
  authUser: ApiUser | null;
  isAuthenticated: boolean;
  authChecked: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (body: {
    name: string;
    email: string;
    phone?: string;
    password: string;
  }) => Promise<void>;
  logout: (allSessions?: boolean) => Promise<void>;
  refreshAccountData: () => Promise<void>;

  // Store state
  cart: CartItem[];
  wishlist: string[];
  profile: UserProfile;
  addresses: SavedAddress[];
  orders: Order[];
  promo: string | null;

  // Actions
  addToCart: (item: CartItem) => void;
  removeFromCart: (variantId: string) => void;
  updateQty: (variantId: string, qty: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  updateProfile: (profile: UserProfile) => Promise<void>;
  clearProfile: () => void;
  addAddress: (address: Omit<SavedAddress, "id">) => Promise<void>;
  updateAddress: (id: string, address: Partial<Omit<SavedAddress, "id">>) => Promise<void>;
  removeAddress: (id: string) => Promise<void>;
  setDefaultAddress: (id: string) => Promise<void>;
  placeOrder: (shippingAddress: string) => Order | null;
  applyPromo: (code: string) => Promise<boolean>;
  removePromo: () => void;

  // Computed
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
const SESSION_HINT_KEY = "aurelia.auth.had_session.v1";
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
    const cachedOnly = snapshotCache.get(key);
    return cachedOnly ? (cachedOnly.value as T) : fallback;
  }
  const cached = snapshotCache.get(key);
  // If an in-memory write succeeded after QuotaExceededError, prefer it when raw matches
  if (cached && (cached.raw === raw || cached.raw === "__MEMORY__")) {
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
  } catch {
    // Fallback to in-memory snapshot (e.g. when base64 product images exceed ~5MB localStorage quota)
    snapshotCache.set(key, { raw: "__MEMORY__", value });
  }
  window.dispatchEvent(new Event(STORE_EVENT));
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

function normalizeOccasionDate(val: unknown): string {
  if (!val) return "";
  if (typeof val === "string") return val.slice(0, 10);
  if (typeof val === "object") {
    const obj = val as { birthday?: string | null; anniversary?: string | null };
    const b = obj.birthday ? String(obj.birthday).slice(0, 10) : "";
    const a = obj.anniversary ? String(obj.anniversary).slice(0, 10) : "";
    if (b && a) return `${b} (Anniv: ${a})`;
    return b || a || "";
  }
  return "";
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
  const rawProfile = useSyncExternalStore(
    subscribeStorage,
    () => readSnapshot<UserProfile>(PROFILE_KEY, DEFAULT_PROFILE),
    () => DEFAULT_PROFILE
  );
  const profile = useMemo<UserProfile>(
    () => ({
      ...rawProfile,
      occasionDate: normalizeOccasionDate(rawProfile.occasionDate),
    }),
    [rawProfile]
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

  const [authUser, setAuthUser] = useState<ApiUser | null>(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [activeCoupons, setActiveCoupons] = useState<ApiCoupon[]>([]);

  useEffect(() => {
    let active = true;
    couponsApi
      .listActive()
      .then((res) => {
        if (active && Array.isArray(res.coupons)) setActiveCoupons(res.coupons);
      })
      .catch(() => {
        if (active) setActiveCoupons([]);
      });
    return () => {
      active = false;
    };
  }, []);

  const syncAccountData = useCallback(async (preserveGuestCart?: CartItem[]) => {
    const [meRes, addrRes, cartRes, wishRes, ordRes] = await Promise.allSettled([
      usersApi.getMe(),
      usersApi.getAddresses(),
      cartApi.get(),
      wishlistApi.get(),
      ordersApi.list({ page: 1, limit: 25 }),
    ]);

    if (meRes.status === "fulfilled" && meRes.value.user) {
      const u = meRes.value.user;
      setAuthUser(u);
      const current = readSnapshot<UserProfile>(PROFILE_KEY, DEFAULT_PROFILE);
      writeStorage<UserProfile>(PROFILE_KEY, {
        ...current,
        fullName: u.name || current.fullName,
        email: u.email || current.email,
        phone: u.phone || current.phone,
        ringSize: u.ringSize ?? current.ringSize,
        occasionDate:
          u.occasionDate !== undefined
            ? normalizeOccasionDate(u.occasionDate)
            : normalizeOccasionDate(current.occasionDate),
      });
    }

    if (addrRes.status === "fulfilled" && Array.isArray(addrRes.value.addresses)) {
      writeStorage<SavedAddress[]>(
        ADDRESSES_KEY,
        addrRes.value.addresses.map(mapApiAddress)
      );
    }

    // Prepare mapped cart & orders, then enrich missing images from live backend catalog once
    let nextCart: CartItem[] | null = null;
    if (cartRes.status === "fulfilled" && cartRes.value.cart) {
      const prevCart =
        preserveGuestCart && preserveGuestCart.length > 0
          ? preserveGuestCart
          : readSnapshot<CartItem[]>(CART_KEY, EMPTY_CART);
      const mapped = mapApiCartItems(cartRes.value.cart, prevCart);

      if (preserveGuestCart && preserveGuestCart.length > 0) {
        // Guarantee guest cart items are NEVER dropped or altered during sign-in
        const serverKey = (c: CartItem) =>
          `${c.productId}:${realVariantId(c.variantId, c.productId) ?? ""}`;
        const serverMap = new Map(mapped.map((c) => [serverKey(c), c]));
        const preserved: CartItem[] = preserveGuestCart.map((g) => {
          const s = serverMap.get(serverKey(g));
          if (!s) return g;
          serverMap.delete(serverKey(g));
          return {
            ...s,
            image: s.image || g.image,
            productSlug: s.productSlug || g.productSlug,
            name: s.name || g.name,
            variantLabel: s.variantLabel || g.variantLabel,
            unitPrice: g.unitPrice > 0 ? g.unitPrice : s.unitPrice,
            quantity: Math.max(g.quantity, s.quantity),
          };
        });
        nextCart = [...preserved, ...serverMap.values()];
      } else {
        const localOnly = prevCart.filter((c) => !isMongoId(c.productId));
        nextCart = [...mapped, ...localOnly];
      }
    } else if (preserveGuestCart && preserveGuestCart.length > 0) {
      nextCart = preserveGuestCart;
    }

    let nextOrders: Order[] | null = null;
    if (ordRes.status === "fulfilled" && Array.isArray(ordRes.value.orders)) {
      nextOrders = ordRes.value.orders.map(mapApiOrder);
    }

    // Keep orders lightweight in localStorage (profile/orders resolves live images in memory to avoid base64 quota errors)
    const cartNeedsImage = Boolean(
      nextCart?.some((c) => isMongoId(c.productId) && !c.image)
    );

    if (cartNeedsImage) {
      try {
        const { products: liveProducts } = await productsApi.list({ limit: 50 });
        const byId = new Map((liveProducts || []).map((p) => [p._id, p]));
        const bySlug = new Map((liveProducts || []).map((p) => [p.slug, p]));
        const byName = new Map(
          (liveProducts || []).map((p) => [p.name.trim().toLowerCase(), p])
        );
        const resolveImg = (productId: string, slug: string, name: string) => {
          const p =
            byId.get(productId) ||
            (slug ? bySlug.get(slug) : undefined) ||
            (name ? byName.get(name.trim().toLowerCase()) : undefined);
          if (!p) return null;
          const firstImg = p.images?.[0];
          const url = typeof firstImg === "string" ? firstImg : firstImg?.url || "";
          return url ? { url, slug: p.slug, name: p.name } : null;
        };

        if (nextCart) {
          nextCart = nextCart.map((c) => {
            if (c.image) return c;
            const match = resolveImg(c.productId, c.productSlug, c.name);
            if (!match) return c;
            return {
              ...c,
              image: match.url,
              productSlug: c.productSlug || match.slug,
              name: c.name || match.name,
            };
          });
        }
      } catch {
        // Keep un-enriched items if live catalog request fails
      }
    }

    if (
      nextCart &&
      ((cartRes.status === "fulfilled" && cartRes.value.cart) ||
        (preserveGuestCart && preserveGuestCart.length > 0))
    ) {
      writeStorage<CartItem[]>(CART_KEY, nextCart);
      if (cartRes.status === "fulfilled" && cartRes.value.cart?.coupon?.code) {
        writeStorage<string | null>(PROMO_KEY, cartRes.value.cart.coupon.code);
      } else if (cartRes.status === "fulfilled") {
        writeStorage<string | null>(PROMO_KEY, null);
      }
    }

    if (wishRes.status === "fulfilled" && wishRes.value.wishlist) {
      const ids = mapApiWishlistIds(wishRes.value.wishlist);
      if (ids.length > 0) writeStorage<string[]>(WISHLIST_KEY, ids);
    }

    if (nextOrders) {
      writeStorage<Order[]>(ORDERS_KEY, nextOrders);
    }
  }, []);

  // Hydrate authenticated session asynchronously if an access token or refresh cookie exists
  useEffect(() => {
    let active = true;
    const token = getAccessToken();

    if (!token) {
      const hadSession = readSnapshot<string | null>(SESSION_HINT_KEY, null) === "1";
      const savedProfile = readSnapshot<UserProfile>(PROFILE_KEY, DEFAULT_PROFILE);
      if (!hadSession && !savedProfile.email) {
        Promise.resolve().then(() => {
          if (active) setAuthChecked(true);
        });
        return () => {
          active = false;
        };
      }

      // Recover session via HTTP-only refresh cookie if a previous bug cleared accessToken
      authApi
        .refresh()
        .then(async (res) => {
          if (!active || !res?.accessToken) return;
          setAccessToken(res.accessToken);
          writeStorage<string | null>(SESSION_HINT_KEY, "1");
          if (res.user) {
            setAuthUser(res.user);
            await syncAccountData();
          } else {
            const { user } = await authApi.me();
            if (!active) return;
            setAuthUser(user);
            await syncAccountData();
          }
        })
        .catch((err) => {
          if (err instanceof ApiError && (err.statusCode === 401 || err.statusCode === 403)) {
            // No valid refresh cookie — clear stale ghost profile and session hint
            writeStorage<string | null>(SESSION_HINT_KEY, null);
            writeStorage<UserProfile>(PROFILE_KEY, DEFAULT_PROFILE);
          }
        })
        .finally(() => {
          if (active) setAuthChecked(true);
        });

      return () => {
        active = false;
      };
    }

    authApi
      .me()
      .then(async ({ user }) => {
        if (!active) return;
        setAuthUser(user);
        await syncAccountData();
      })
      .catch((err) => {
        if (err instanceof ApiError && (err.statusCode === 401 || err.statusCode === 403)) {
          // Token is invalid/expired and silent refresh failed — clear stale session cleanly
          setAccessToken(null);
          if (active) setAuthUser(null);
          writeStorage<string | null>(SESSION_HINT_KEY, null);
          writeStorage<UserProfile>(PROFILE_KEY, DEFAULT_PROFILE);
        }
        // On transient network/5xx errors, keep the stored token and cached profile intact
      })
      .finally(() => {
        if (active) setAuthChecked(true);
      });

    return () => {
      active = false;
    };
  }, [syncAccountData]);

  const mergeGuestCart = useCallback(async (guestSnapshot: CartItem[]) => {
    const mergeable = guestSnapshot
      .filter((c) => isMongoId(c.productId))
      .map((c) => ({
        productId: c.productId,
        variantId: realVariantId(c.variantId, c.productId) ?? null,
        quantity: c.quantity,
      }));
    if (mergeable.length === 0) return;
    try {
      const { cart: apiCart } = await cartApi.merge(mergeable);
      const merged = mapApiCartItems(apiCart, guestSnapshot);
      const serverKey = (c: CartItem) =>
        `${c.productId}:${realVariantId(c.variantId, c.productId) ?? ""}`;
      const serverMap = new Map(merged.map((c) => [serverKey(c), c]));
      const preserved: CartItem[] = guestSnapshot.map((g) => {
        const s = serverMap.get(serverKey(g));
        if (!s) return g;
        serverMap.delete(serverKey(g));
        return {
          ...s,
          image: s.image || g.image,
          productSlug: s.productSlug || g.productSlug,
          name: s.name || g.name,
          variantLabel: s.variantLabel || g.variantLabel,
          unitPrice: g.unitPrice > 0 ? g.unitPrice : s.unitPrice,
          quantity: g.quantity,
        };
      });
      writeStorage<CartItem[]>(CART_KEY, [...preserved, ...serverMap.values()]);
    } catch {
      // Keep local guest items completely untouched if merge fails
      writeStorage<CartItem[]>(CART_KEY, guestSnapshot);
    }
  }, []);

  const login = useCallback(
    async (email: string, password: string) => {
      const guestCart = readSnapshot<CartItem[]>(CART_KEY, EMPTY_CART);
      const res = await authApi.login({ email, password });
      setAccessToken(res.accessToken);
      writeStorage<string | null>(SESSION_HINT_KEY, "1");
      setAuthUser(res.user);
      const current = readSnapshot<UserProfile>(PROFILE_KEY, DEFAULT_PROFILE);
      writeStorage<UserProfile>(PROFILE_KEY, {
        ...current,
        fullName: res.user.name || current.fullName,
        email: res.user.email || current.email,
        phone: res.user.phone || current.phone,
        ringSize: res.user.ringSize ?? current.ringSize,
        occasionDate:
          res.user.occasionDate !== undefined
            ? normalizeOccasionDate(res.user.occasionDate)
            : normalizeOccasionDate(current.occasionDate),
      });
      await mergeGuestCart(guestCart);
      await syncAccountData(guestCart);
    },
    [mergeGuestCart, syncAccountData]
  );

  const register = useCallback(
    async (body: { name: string; email: string; phone?: string; password: string }) => {
      const guestCart = readSnapshot<CartItem[]>(CART_KEY, EMPTY_CART);
      const res = await authApi.register(body);
      setAccessToken(res.accessToken);
      writeStorage<string | null>(SESSION_HINT_KEY, "1");
      setAuthUser(res.user);
      writeStorage<UserProfile>(PROFILE_KEY, {
        ...DEFAULT_PROFILE,
        fullName: res.user.name,
        email: res.user.email,
        phone: res.user.phone || body.phone || "",
      });
      await mergeGuestCart(guestCart);
      await syncAccountData(guestCart);
    },
    [mergeGuestCart, syncAccountData]
  );

  const logout = useCallback(async (allSessions = false) => {
    try {
      await authApi.logout(allSessions);
    } catch {
      // Clear local session even if backend is offline
    }
    setAccessToken(null);
    setAuthUser(null);
    writeStorage<string | null>(SESSION_HINT_KEY, null);
    writeStorage<UserProfile>(PROFILE_KEY, DEFAULT_PROFILE);
  }, []);

  const addToCart = useCallback(
    (item: CartItem) => {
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

      if (authUser && isMongoId(item.productId)) {
        cartApi
          .addItem({
            productId: item.productId,
            variantId: realVariantId(item.variantId, item.productId) ?? null,
            quantity: item.quantity,
          })
          .then(({ cart: apiCart }) => {
            const latest = readSnapshot<CartItem[]>(CART_KEY, EMPTY_CART);
            writeStorage<CartItem[]>(CART_KEY, mapApiCartItems(apiCart, latest));
          })
          .catch(() => {
            // Keep optimistic local update if server rejects/offline
          });
      }
    },
    [authUser]
  );

  const removeFromCart = useCallback(
    (variantId: string) => {
      const prev = readSnapshot<CartItem[]>(CART_KEY, EMPTY_CART);
      const target = prev.find((c) => c.variantId === variantId);
      writeStorage(
        CART_KEY,
        prev.filter((c) => c.variantId !== variantId)
      );

      if (authUser && target?.apiItemId && isMongoId(target.apiItemId)) {
        cartApi
          .removeItem(target.apiItemId)
          .then(({ cart: apiCart }) => {
            const latest = readSnapshot<CartItem[]>(CART_KEY, EMPTY_CART);
            writeStorage<CartItem[]>(CART_KEY, mapApiCartItems(apiCart, latest));
          })
          .catch(() => {});
      }
    },
    [authUser]
  );

  const updateQty = useCallback(
    (variantId: string, qty: number) => {
      const prev = readSnapshot<CartItem[]>(CART_KEY, EMPTY_CART);
      const target = prev.find((c) => c.variantId === variantId);
      if (qty <= 0) {
        writeStorage(
          CART_KEY,
          prev.filter((c) => c.variantId !== variantId)
        );
        if (authUser && target?.apiItemId && isMongoId(target.apiItemId)) {
          cartApi.removeItem(target.apiItemId).catch(() => {});
        }
        return;
      }
      writeStorage(
        CART_KEY,
        prev.map((c) => (c.variantId === variantId ? { ...c, quantity: qty } : c))
      );
      if (authUser && target?.apiItemId && isMongoId(target.apiItemId)) {
        cartApi
          .updateItem(target.apiItemId, qty)
          .then(({ cart: apiCart }) => {
            const latest = readSnapshot<CartItem[]>(CART_KEY, EMPTY_CART);
            writeStorage<CartItem[]>(CART_KEY, mapApiCartItems(apiCart, latest));
          })
          .catch(() => {});
      }
    },
    [authUser]
  );

  const clearCart = useCallback(() => {
    writeStorage<CartItem[]>(CART_KEY, []);
    if (authUser) {
      cartApi.clear().catch(() => {});
    }
  }, [authUser]);

  const toggleWishlist = useCallback(
    (productId: string) => {
      const prev = readSnapshot<string[]>(WISHLIST_KEY, EMPTY_WISHLIST);
      const exists = prev.includes(productId);
      const next = exists
        ? prev.filter((id) => id !== productId)
        : [...prev, productId];
      writeStorage(WISHLIST_KEY, next);

      if (authUser && isMongoId(productId)) {
        (exists ? wishlistApi.removeItem(productId) : wishlistApi.addItem(productId))
          .then(({ wishlist: wl }) => {
            writeStorage<string[]>(WISHLIST_KEY, mapApiWishlistIds(wl));
          })
          .catch(() => {});
      }
    },
    [authUser]
  );

  const updateProfile = useCallback(
    async (next: UserProfile) => {
      writeStorage<UserProfile>(PROFILE_KEY, next);
      if (authUser) {
        const { user } = await usersApi.updateMe({
          name: next.fullName || undefined,
          email: next.email || undefined,
          phone: next.phone || undefined,
          ringSize: next.ringSize || undefined,
          occasionDate: next.occasionDate || undefined,
        });
        setAuthUser(user);
      }
    },
    [authUser]
  );

  const clearProfile = useCallback(() => {
    if (authUser) {
      void logout(false);
    } else {
      writeStorage<UserProfile>(PROFILE_KEY, DEFAULT_PROFILE);
    }
  }, [authUser, logout]);

  const addAddress = useCallback(
    async (address: Omit<SavedAddress, "id">) => {
      if (authUser) {
        try {
          const res = await usersApi.addAddress({
            label: address.label,
            fullName: address.recipient,
            phone: address.phone,
            line1: address.line1,
            city: address.city,
            state: address.state,
            postalCode: address.pincode,
            country: "India",
            isDefault: address.isDefault,
          });
          if (Array.isArray(res.addresses)) {
            writeStorage<SavedAddress[]>(
              ADDRESSES_KEY,
              res.addresses.map(mapApiAddress)
            );
            return;
          }
        } catch {
          // Fall back to local storage if offline
        }
      }
      const prev = readSnapshot<SavedAddress[]>(ADDRESSES_KEY, EMPTY_ADDRESSES);
      const makeDefault = address.isDefault || prev.length === 0;
      const cleaned = makeDefault ? prev.map((a) => ({ ...a, isDefault: false })) : prev;
      const created: SavedAddress = {
        ...address,
        id: `addr-${Date.now()}`,
        isDefault: makeDefault,
      };
      writeStorage<SavedAddress[]>(ADDRESSES_KEY, [created, ...cleaned]);
    },
    [authUser]
  );

  const updateAddress = useCallback(
    async (id: string, patch: Partial<Omit<SavedAddress, "id">>) => {
      if (authUser && isMongoId(id)) {
        try {
          const res = await usersApi.updateAddress(id, {
            label: patch.label,
            fullName: patch.recipient,
            phone: patch.phone,
            line1: patch.line1,
            city: patch.city,
            state: patch.state,
            postalCode: patch.pincode,
            isDefault: patch.isDefault,
          });
          if (Array.isArray(res.addresses)) {
            writeStorage<SavedAddress[]>(
              ADDRESSES_KEY,
              res.addresses.map(mapApiAddress)
            );
            return;
          }
        } catch {
          // Fall back to local update if offline
        }
      }
      const prev = readSnapshot<SavedAddress[]>(ADDRESSES_KEY, EMPTY_ADDRESSES);
      const next = prev.map((a) => {
        if (a.id === id) return { ...a, ...patch };
        if (patch.isDefault) return { ...a, isDefault: false };
        return a;
      });
      writeStorage<SavedAddress[]>(ADDRESSES_KEY, next);
    },
    [authUser]
  );

  const removeAddress = useCallback(
    async (id: string) => {
      if (authUser && isMongoId(id)) {
        try {
          const res = await usersApi.deleteAddress(id);
          if (Array.isArray(res.addresses)) {
            writeStorage<SavedAddress[]>(
              ADDRESSES_KEY,
              res.addresses.map(mapApiAddress)
            );
            return;
          }
        } catch {
          // Fallback below
        }
      }
      const prev = readSnapshot<SavedAddress[]>(ADDRESSES_KEY, EMPTY_ADDRESSES);
      const filtered = prev.filter((a) => a.id !== id);
      if (filtered.length > 0 && !filtered.some((a) => a.isDefault)) {
        filtered[0] = { ...filtered[0], isDefault: true };
      }
      writeStorage<SavedAddress[]>(ADDRESSES_KEY, filtered);
    },
    [authUser]
  );

  const setDefaultAddress = useCallback(
    async (id: string) => {
      if (authUser && isMongoId(id)) {
        try {
          const res = await usersApi.updateAddress(id, { isDefault: true });
          if (Array.isArray(res.addresses)) {
            writeStorage<SavedAddress[]>(
              ADDRESSES_KEY,
              res.addresses.map(mapApiAddress)
            );
            return;
          }
        } catch {
          // Fallback below
        }
      }
      const prev = readSnapshot<SavedAddress[]>(ADDRESSES_KEY, EMPTY_ADDRESSES);
      writeStorage<SavedAddress[]>(
        ADDRESSES_KEY,
        prev.map((a) => ({ ...a, isDefault: a.id === id }))
      );
    },
    [authUser]
  );

  const applyPromo = useCallback(
    async (code: string): Promise<boolean> => {
      const key = code.trim().toUpperCase();
      if (!key) return false;
      if (authUser) {
        try {
          const { cart: apiCart } = await cartApi.applyCoupon(key);
          const latest = readSnapshot<CartItem[]>(CART_KEY, EMPTY_CART);
          writeStorage<CartItem[]>(CART_KEY, mapApiCartItems(apiCart, latest));
          writeStorage<string | null>(PROMO_KEY, apiCart.coupon?.code || key);
          return true;
        } catch {
          return false;
        }
      }
      const matched = activeCoupons.find((c) => c.code.toUpperCase() === key);
      if (matched) {
        writeStorage<string | null>(PROMO_KEY, matched.code.toUpperCase());
        return true;
      }
      return false;
    },
    [authUser, activeCoupons]
  );

  const removePromo = useCallback(() => {
    writeStorage<string | null>(PROMO_KEY, null);
    if (authUser) {
      cartApi.removeCoupon().catch(() => {});
    }
  }, [authUser]);

  const placeOrder = useCallback(
    (shippingAddress: string): Order | null => {
      const currentCart = readSnapshot<CartItem[]>(CART_KEY, EMPTY_CART);
      if (currentCart.length === 0) return null;
      const currentPromo = readSnapshot<string | null>(PROMO_KEY, null);
      const orderSubtotal = currentCart.reduce(
        (sum, c) => sum + c.unitPrice * c.quantity,
        0
      );
      const coupon = currentPromo
        ? activeCoupons.find(
            (c) => c.code.toUpperCase() === currentPromo.toUpperCase()
          )
        : undefined;
      const orderDiscount = coupon
        ? coupon.discountType === "percentage"
          ? Math.min(
              Math.round((orderSubtotal * coupon.discountValue) / 100),
              coupon.maxDiscount ?? Infinity
            )
          : coupon.discountValue
        : 0;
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
    },
    [activeCoupons]
  );

  const subtotal = useMemo(
    () => cart.reduce((sum, c) => sum + c.unitPrice * c.quantity, 0),
    [cart]
  );

  const discount = useMemo(() => {
    if (!promo) return 0;
    const coupon = activeCoupons.find(
      (c) => c.code.toUpperCase() === promo.toUpperCase()
    );
    if (!coupon) return 0;
    if (coupon.discountType === "percentage") {
      const raw = Math.round((subtotal * coupon.discountValue) / 100);
      return coupon.maxDiscount ? Math.min(raw, coupon.maxDiscount) : raw;
    }
    return coupon.discountValue;
  }, [promo, subtotal, activeCoupons]);

  const total = Math.max(0, subtotal - discount);
  const cartCount = cart.reduce((sum, c) => sum + c.quantity, 0);
  const promoLabel = useMemo(() => {
    if (!promo) return null;
    const coupon = activeCoupons.find(
      (c) => c.code.toUpperCase() === promo.toUpperCase()
    );
    return coupon?.description || coupon?.code || "Applied coupon";
  }, [promo, activeCoupons]);

  const value: StoreState = {
    authUser,
    isAuthenticated: Boolean(authUser),
    authChecked,
    login,
    register,
    logout,
    refreshAccountData: syncAccountData,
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
    updateAddress,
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
