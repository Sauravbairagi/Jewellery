// src/app/product/[slug]/page.tsx
// import { products, getProductBySlug } from "@/data/products"; // Hardcoded fallback disabled — loaded strictly from backend
import ProductLiveLoader from "./ProductLiveLoader";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return <ProductLiveLoader slug={slug} />;
}
