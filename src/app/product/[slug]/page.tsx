// src/app/product/[slug]/page.tsx
import { Suspense } from "react";
// import { products, getProductBySlug } from "@/data/products"; // Hardcoded fallback disabled — loaded strictly from backend
import ProductLiveLoader from "./ProductLiveLoader";

async function ProductContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ProductLiveLoader slug={slug} />;
}

export default function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="container-luxury py-20 text-center text-sm text-[#141414]/50">
          Loading piece…
        </div>
      }
    >
      <ProductContent params={params} />
    </Suspense>
  );
}
