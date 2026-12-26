// src/app/layout.tsx
import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";
import { StoreProvider } from "@/lib/store";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import TrustBar from "@/components/layout/TrustBar";

export const metadata: Metadata = {
  title: "Aurelia — Luxury Indian Jewellery",
  description:
    "BIS 916 hallmarked gold, certified diamonds and heirloom Indian jewellery. Transparent pricing, lifetime exchange, insured shipping.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Inter:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="min-h-screen bg-[#FAF8F5] text-[#141414]">
        <StoreProvider>
          <TrustBar />
          <Suspense
            fallback={
              <header className="sticky top-0 z-50 h-16 border-b border-[#141414]/8 bg-[#FAF8F5]/95 backdrop-blur-md">
                <div className="container-luxury flex h-full items-center justify-between">
                  <span className="heading-serif text-2xl font-semibold tracking-[0.12em] text-[#141414]">
                    AURELIA
                  </span>
                </div>
              </header>
            }
          >
            <Navbar />
          </Suspense>
          <main>{children}</main>
          <Footer />
        </StoreProvider>
      </body>
    </html>
  );
}
