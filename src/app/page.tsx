// src/app/page.tsx
import HeroSection from "@/components/home/HeroSection";
import FeaturedCategories from "@/components/home/FeaturedCategories";
import PromoBanners from "@/components/home/PromoBanners";
import BestSellers from "@/components/home/BestSellers";
import ShopByOccasion from "@/components/home/ShopByOccasion";
import StyleReels from "@/components/home/StyleReels";
import BridalEdit from "@/components/home/BridalEdit";
import TrustBadges from "@/components/home/TrustBadges";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustBadges />
      <FeaturedCategories />
      <PromoBanners />
      <BestSellers />
      <ShopByOccasion />
      <BridalEdit />
      <StyleReels />
    </>
  );
}