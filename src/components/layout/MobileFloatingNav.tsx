// src/components/layout/MobileFloatingNav.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { categories } from "@/data/products";
import NavbarSearch from "@/components/layout/NavbarSearch";

export default function MobileFloatingNav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
        setSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  const isHome = pathname === "/";
  const isCollection = pathname.startsWith("/collection/");
  const isProfile = pathname.startsWith("/profile");

  const toggleMenu = () => {
    setSearchOpen(false);
    setMenuOpen((o) => !o);
  };

  const toggleSearch = () => {
    setMenuOpen(false);
    setSearchOpen((o) => !o);
  };

  const closeAll = () => {
    setMenuOpen(false);
    setSearchOpen(false);
  };

  return (
    <div
      ref={wrapperRef}
      className="fixed inset-x-3 bottom-3 z-50 pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      {/* Floating Categories Menu Popover */}
      {menuOpen && (
        <div className="mb-2.5 animate-[fadeIn_160ms_ease-out] overflow-hidden rounded-3xl border border-[#141414]/10 bg-white/95 p-3 shadow-2xl backdrop-blur-md">
          <p className="px-2 pb-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B89758]">
            Collections
          </p>
          <div className="grid max-h-[55vh] grid-cols-2 gap-1.5 overflow-y-auto">
            {categories.map((c) => {
              const active = pathname === `/collection/${c.slug}`;
              return (
                <Link
                  key={c.slug}
                  href={`/collection/${c.slug}`}
                  onClick={closeAll}
                  className={`rounded-2xl px-3.5 py-2.5 text-[13px] font-medium transition-colors ${
                    active
                      ? "bg-[#141414] text-[#FAF8F5]"
                      : "bg-[#FAF8F5] text-[#141414]/85 active:bg-[#B89758]/15"
                  }`}
                >
                  {c.label}
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {/* Floating Inline Search Bar */}
      {searchOpen && (
        <div className="mb-2.5 animate-[fadeIn_160ms_ease-out] rounded-2xl border border-[#141414]/10 bg-white/95 p-2.5 shadow-2xl backdrop-blur-md">
          <NavbarSearch
            autoFocus
            dropdownPosition="top"
            onNavigate={closeAll}
          />
        </div>
      )}

      {/* Main Floating Dock */}
      <nav
        aria-label="Mobile navigation"
        className="mx-auto flex max-w-md items-center justify-around rounded-full border border-[#141414]/10 bg-[#FAF8F5]/95 px-2 py-2 shadow-2xl backdrop-blur-md"
      >
        <Link
          href="/"
          onClick={closeAll}
          className={`flex flex-1 flex-col items-center gap-0.5 rounded-full py-1.5 transition-colors ${
            isHome && !menuOpen && !searchOpen
              ? "text-[#B89758]"
              : "text-[#141414]/65"
          }`}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M3 10.5 12 3l9 7.5" />
            <path d="M5 9.5V20h14V9.5" />
          </svg>
          <span className="text-[10px] font-medium tracking-wide">Home</span>
        </Link>

        <button
          type="button"
          onClick={toggleMenu}
          aria-expanded={menuOpen}
          className={`flex flex-1 flex-col items-center gap-0.5 rounded-full py-1.5 transition-colors ${
            menuOpen || isCollection ? "text-[#B89758]" : "text-[#141414]/65"
          }`}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" />
            <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" />
            <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" />
            <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" />
          </svg>
          <span className="text-[10px] font-medium tracking-wide">Menu</span>
        </button>

        <button
          type="button"
          onClick={toggleSearch}
          aria-expanded={searchOpen}
          className={`flex flex-1 flex-col items-center gap-0.5 rounded-full py-1.5 transition-colors ${
            searchOpen ? "text-[#B89758]" : "text-[#141414]/65"
          }`}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <span className="text-[10px] font-medium tracking-wide">Search</span>
        </button>

        <Link
          href="/profile"
          onClick={closeAll}
          className={`flex flex-1 flex-col items-center gap-0.5 rounded-full py-1.5 transition-colors ${
            isProfile && !menuOpen && !searchOpen
              ? "text-[#B89758]"
              : "text-[#141414]/65"
          }`}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 20c1.8-3.8 5-5.5 8-5.5s6.2 1.7 8 5.5" />
          </svg>
          <span className="text-[10px] font-medium tracking-wide">Profile</span>
        </Link>
      </nav>
    </div>
  );
}
