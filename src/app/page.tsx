// src/app/page.tsx
import HeroSection from "@/components/home/HeroSection";
import FeaturedCategories from "@/components/home/FeaturedCategories";
import PromoBanners from "@/components/home/PromoBanners";
import BestSellers from "@/components/home/BestSellers";
import BridalEdit from "@/components/home/BridalEdit";
import TrustBadges from "@/components/home/TrustBadges";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedCategories />
      <PromoBanners />
      <BestSellers />
      <BridalEdit />
      <TrustBadges />
    </>
  );
}