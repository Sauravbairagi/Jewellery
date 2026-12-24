// src/app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "@/lib/store";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import TrustBar from "@/components/layout/TrustBar";
import MobileFloatingNav from "@/components/layout/MobileFloatingNav";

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
      <body className="min-h-screen bg-[#FAF8F5] pb-24 text-[#141414] lg:pb-0">
        <StoreProvider>
          <TrustBar />
          <Navbar />
          <main>{children}</main>
          <Footer />
          <MobileFloatingNav />
        </StoreProvider>
      </body>
    </html>
  );
}
