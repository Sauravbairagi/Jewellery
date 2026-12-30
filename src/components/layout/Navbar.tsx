// src/components/layout/Navbar.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useStore } from "@/lib/store";
import Drawer from "@/components/ui/Drawer";
import NavbarSearch from "@/components/layout/NavbarSearch";
import { useLiveCategories } from "@/lib/api/useLiveCategories";
// import { categories } from "@/data/products"; // Hardcoded fallback disabled — loaded strictly from backend

/* Hardcoded nav items disabled — generated live from backend GET /categories
const NAV_ITEMS = [
  { href: "/", label: "Home", shortLabel: "Home", isBridal: false },
  { href: "/collection/rings", label: "Rings", shortLabel: "Rings", isBridal: false },
  { href: "/collection/necklaces", label: "Necklaces", shortLabel: "Necklaces", isBridal: false },
  { href: "/collection/earrings", label: "Earrings", shortLabel: "Earrings", isBridal: false },
  {
    href: "/collection/bangles-bracelets",
    label: "Bangles & Bracelets",
    shortLabel: "Bangles",
    isBridal: false,
  },
  {
    href: "/collection/mangalsutras",
    label: "Mangalsutras",
    shortLabel: "Mangalsutras",
    isBridal: false,
  },
  { href: "/collection/bridal-sets", label: "Bridal", shortLabel: "Bridal", isBridal: true },
];
*/

export default function Navbar() {
  const pathname = usePathname();
  const { categories } = useLiveCategories();
  const navItems = [
    { href: "/", label: "Home", shortLabel: "Home", isBridal: false },
    ...categories.slice(0, 6).map((c) => ({
      href: `/collection/${c.slug}`,
      label: c.label,
      shortLabel: c.label.split("&")[0].trim(),
      isBridal: c.slug.toLowerCase().includes("bridal"),
    })),
  ];
  const {
    cartCount,
    wishlist,
    orders,
    profile,
    isAuthenticated,
    authUser,
    clearProfile,
  } = useStore();
  const [mounted, setMounted] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    Promise.resolve().then(() => setMounted(true));
  }, []);

  const openProfileMenu = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    setProfileOpen(true);
  };

  const scheduleCloseProfileMenu = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setProfileOpen(false), 120);
  };

  const visibleCartCount = mounted ? cartCount : 0;
  const visibleWishlistCount = mounted ? wishlist.length : 0;
  const visibleOrdersCount = mounted ? orders.length : 0;
  const displayName = mounted ? authUser?.name || profile.fullName.trim() : "";
  const firstName = displayName.split(" ")[0];
  const greeting = firstName ? `Hi, ${firstName}` : "Aurelia Guest";
  const subtitle = mounted
    ? authUser?.email || profile.email.trim() || "Sign in for full access"
    : "Sign in for full access";

  return (
    <header className="sticky top-0 z-50 border-b border-[#141414]/8 bg-[#FAF8F5]/95 backdrop-blur-md">
      <div className="container-luxury flex h-16 items-center justify-between gap-4">
        {/* Left: consistent brand logo across all pages & viewports */}
        <Link href="/" className="shrink-0">
          <span className="heading-serif text-2xl font-semibold tracking-[0.12em] text-[#141414]">
            AURELIA
          </span>
        </Link>

        {/* Center: consistent desktop navigation links on every page */}
        <nav
          aria-label="Categories"
          className="hidden items-center gap-3.5 lg:flex xl:gap-5"
        >
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative whitespace-nowrap py-1 text-[13px] font-medium tracking-wide transition-colors ${
                  active
                    ? "text-[#141414]"
                    : item.isBridal
                    ? "text-[#B89758] hover:opacity-80"
                    : "text-[#141414]/70 hover:text-[#B89758]"
                }`}
              >
                <span className="xl:hidden">{item.shortLabel}</span>
                <span className="hidden xl:inline">{item.label}</span>
                {active && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-[#B89758]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right: Mobile shows Cart, Wishlist & Hamburger (top-right).
                   Desktop shows Inline Search + Wishlist + Cart + Profile hover dropdown. */}
        <div className="flex items-center gap-4">
          <NavbarSearch className="hidden lg:block lg:w-36 xl:w-52" />

          {/* Desktop Wishlist (before Cart) */}
          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="relative hidden text-[#141414] transition-opacity hover:opacity-60 lg:block"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z" />
            </svg>
            {visibleWishlistCount > 0 && (
              <span className="absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#B89758] px-1 text-[9px] font-bold text-white">
                {visibleWishlistCount}
              </span>
            )}
          </Link>

          {/* Cart (both mobile and desktop) */}
          <Link
            href="/cart"
            aria-label="Cart"
            className="relative text-[#141414] transition-opacity hover:opacity-60"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 7h12l1 13H5L6 7Z" />
              <path d="M9 7a3 3 0 0 1 6 0" />
            </svg>
            {visibleCartCount > 0 && (
              <span className="absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#141414] px-1 text-[9px] font-bold text-white">
                {visibleCartCount}
              </span>
            )}
          </Link>

          {/* Mobile Wishlist */}
          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="relative text-[#141414] transition-opacity hover:opacity-60 lg:hidden"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z" />
            </svg>
            {visibleWishlistCount > 0 && (
              <span className="absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#B89758] px-1 text-[9px] font-bold text-white">
                {visibleWishlistCount}
              </span>
            )}
          </Link>

          {/* Mobile top-right Hamburger menu trigger */}
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen(true)}
            className="flex items-center text-[#141414] transition-opacity hover:opacity-60 lg:hidden"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>

          {/* Desktop Profile hover dropdown */}
          <div
            className="relative hidden lg:block"
            onMouseEnter={openProfileMenu}
            onMouseLeave={scheduleCloseProfileMenu}
          >
            <Link
              href="/profile"
              aria-label="Profile"
              aria-expanded={profileOpen}
              onFocus={openProfileMenu}
              className="flex items-center text-[#141414] transition-opacity hover:opacity-60"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 20c1.8-3.8 5-5.5 8-5.5s6.2 1.7 8 5.5" />
              </svg>
            </Link>

            {profileOpen && (
              <div className="absolute right-0 top-full z-50 w-60 pt-3">
                <div className="animate-[fadeIn_160ms_ease-out] overflow-hidden rounded-2xl border border-[#141414]/10 bg-white shadow-xl">
                  <div className="border-b border-[#141414]/8 px-4 py-3.5">
                    <p className="truncate text-sm font-semibold text-[#141414]">
                      {greeting}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-[#141414]/50">
                      {subtitle}
                    </p>
                  </div>

                  <nav className="py-1.5 text-[13px]">
                    <Link
                      href="/profile"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-3 px-4 py-2.5 text-[#141414]/85 transition-colors hover:bg-[#FAF8F5] hover:text-[#141414]"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-[#141414]/60">
                        <circle cx="12" cy="8" r="4" />
                        <path d="M4 20c1.8-3.8 5-5.5 8-5.5s6.2 1.7 8 5.5" />
                      </svg>
                      <span>My Profile</span>
                    </Link>

                    <Link
                      href="/profile?tab=orders"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center justify-between px-4 py-2.5 text-[#141414]/85 transition-colors hover:bg-[#FAF8F5] hover:text-[#141414]"
                    >
                      <span className="flex items-center gap-3">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-[#141414]/60">
                          <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                          <path d="m3.3 7 8.7 5 8.7-5M12 22V12" />
                        </svg>
                        <span>My Orders</span>
                      </span>
                      {visibleOrdersCount > 0 && (
                        <span className="rounded-full bg-[#B89758]/15 px-1.5 py-0.5 text-[10px] font-semibold text-[#B89758]">
                          {visibleOrdersCount}
                        </span>
                      )}
                    </Link>

                    <Link
                      href="/wishlist"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center justify-between px-4 py-2.5 text-[#141414]/85 transition-colors hover:bg-[#FAF8F5] hover:text-[#141414]"
                    >
                      <span className="flex items-center gap-3">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-[#141414]/60">
                          <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z" />
                        </svg>
                        <span>My Wishlist</span>
                      </span>
                      {visibleWishlistCount > 0 && (
                        <span className="rounded-full bg-[#B89758]/15 px-1.5 py-0.5 text-[10px] font-semibold text-[#B89758]">
                          {visibleWishlistCount}
                        </span>
                      )}
                    </Link>

                    <Link
                      href="/profile?tab=addresses"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-3 px-4 py-2.5 text-[#141414]/85 transition-colors hover:bg-[#FAF8F5] hover:text-[#141414]"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-[#141414]/60">
                        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      <span>My Addresses</span>
                    </Link>

                    <Link
                      href="/rates"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-3 px-4 py-2.5 text-[#141414]/85 transition-colors hover:bg-[#FAF8F5] hover:text-[#141414]"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-[#B89758]">
                        <path d="M3 17l6-6 4 4 8-8" />
                        <path d="M14 7h7v7" />
                      </svg>
                      <span>Live Metal Rates</span>
                    </Link>
                  </nav>

                  <div className="border-t border-[#141414]/8 py-1.5">
                    {isAuthenticated ? (
                      <button
                        type="button"
                        onClick={() => {
                          clearProfile();
                          setProfileOpen(false);
                        }}
                        className="flex w-full items-center gap-3 px-4 py-2.5 text-[13px] font-medium text-red-600 transition-colors hover:bg-red-50/70"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                          <path d="m16 17 5-5-5-5" />
                          <path d="M21 12H9" />
                        </svg>
                        <span>Logout</span>
                      </button>
                    ) : (
                      <Link
                        href="/auth"
                        onClick={() => setProfileOpen(false)}
                        className="flex w-full items-center gap-3 px-4 py-2.5 text-[13px] font-semibold text-[#B89758] transition-colors hover:bg-[#FAF8F5]"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                          <path d="m10 17 5-5-5-5" />
                          <path d="M15 12H3" />
                        </svg>
                        <span>Sign In / Register</span>
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile right-side navigation drawer (opened from top-right hamburger) */}
      <Drawer
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        side="right"
        title="Navigation Menu"
        widthClassName="w-[60%] min-w-[220px] max-w-sm"
      >
        <div className="flex items-center justify-between border-b border-[#141414]/10 px-3.5 py-4">
          <span className="heading-serif text-lg font-semibold tracking-[0.12em]">
            AURELIA
          </span>
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setMobileMenuOpen(false)}
            className="p-1 text-[#141414]/70 hover:text-[#141414]"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {/* Search inside mobile menu */}
          <NavbarSearch onNavigate={() => setMobileMenuOpen(false)} className="mb-4" />

          {/* User card */}
          <div className="mb-4 rounded-2xl border border-[#141414]/8 bg-white px-3 py-3">
            <p className="truncate text-sm font-semibold text-[#141414]">{greeting}</p>
            <p className="mt-0.5 truncate text-xs text-[#141414]/50">{subtitle}</p>
            <div className="mt-3 flex gap-2">
              {isAuthenticated ? (
                <>
                  <Link
                    href="/profile"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex-1 rounded-full bg-[#141414] py-2 text-center text-xs font-medium text-[#FAF8F5]"
                  >
                    My Profile
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      clearProfile();
                      setMobileMenuOpen(false);
                    }}
                    className="rounded-full border border-red-200 px-4 py-2 text-xs font-medium text-red-600"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <Link
                  href="/auth"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full rounded-full bg-[#B89758] py-2 text-center text-xs font-semibold text-white"
                >
                  Sign In / Register
                </Link>
              )}
            </div>
          </div>

          {/* Primary links */}
          <nav aria-label="Mobile menu" className="space-y-1">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className={`block rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                pathname === "/"
                  ? "bg-white text-[#B89758]"
                  : "text-[#141414] hover:bg-white/70"
              }`}
            >
              Home
            </Link>

            <p className="px-3.5 pb-1 pt-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B89758]">
              Collections
            </p>
            {categories.map((c) => {
              const active = pathname === `/collection/${c.slug}`;
              return (
                <Link
                  key={c.slug}
                  href={`/collection/${c.slug}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? "bg-white font-semibold text-[#B89758]"
                      : "text-[#141414]/85 hover:bg-white/70"
                  }`}
                >
                  {c.label}
                </Link>
              );
            })}

            <p className="px-3.5 pb-1 pt-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B89758]">
              Account & Care
            </p>
            <Link
              href="/profile"
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#141414]/85 hover:bg-white/70"
            >
              My Profile
            </Link>
            <Link
              href="/profile?tab=orders"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#141414]/85 hover:bg-white/70"
            >
              <span>My Orders</span>
              {visibleOrdersCount > 0 && (
                <span className="rounded-full bg-[#B89758]/15 px-2 py-0.5 text-[10px] font-semibold text-[#B89758]">
                  {visibleOrdersCount}
                </span>
              )}
            </Link>
            <Link
              href="/wishlist"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#141414]/85 hover:bg-white/70"
            >
              <span>My Wishlist</span>
              {visibleWishlistCount > 0 && (
                <span className="rounded-full bg-[#B89758]/15 px-2 py-0.5 text-[10px] font-semibold text-[#B89758]">
                  {visibleWishlistCount}
                </span>
              )}
            </Link>
            <Link
              href="/cart"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#141414]/85 hover:bg-white/70"
            >
              <span>Shopping Bag</span>
              {visibleCartCount > 0 && (
                <span className="rounded-full bg-[#141414] px-2 py-0.5 text-[10px] font-semibold text-white">
                  {visibleCartCount}
                </span>
              )}
            </Link>
            <Link
              href="/rates"
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#141414]/85 hover:bg-white/70"
            >
              Live Metal Rates
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#141414]/85 hover:bg-white/70"
            >
              Enquiries & Appointments
            </Link>
          </nav>
        </div>
      </Drawer>
    </header>
  );
}
