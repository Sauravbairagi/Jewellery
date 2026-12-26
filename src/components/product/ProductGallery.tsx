// src/components/product/ProductGallery.tsx
"use client";

import Image from "next/image";
import { useState } from "react";

export default function ProductGallery({
  images,
  alt,
}: {
  images: string[];
  alt: string;
}) {
  const [active, setActive] = useState(0);

  return (
    <div className="flex flex-col gap-4 sm:flex-row-reverse">
      {/* Main */}
      <div className="relative aspect-square flex-1 overflow-hidden rounded-2xl bg-[#efe9df] img-zoom">
        {images[active] ? (
          <Image
            src={images[active]}
            alt={alt}
            fill
            unoptimized={images[active].startsWith("data:")}
            priority
            sizes="(max-width: 768px) 100vw, 55vw"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs uppercase tracking-wider text-[#141414]/35">
            No image uploaded
          </div>
        )}
      </div>

      {/* Thumbs */}
      <div className="flex gap-3 sm:flex-col">
        {images.map((img, i) => (
          <button
            key={img}
            onClick={() => setActive(i)}
            aria-label={`View image ${i + 1}`}
            className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition-colors ${
              i === active ? "border-[#B89758]" : "border-transparent opacity-70 hover:opacity-100"
            }`}
          >
            <Image
              src={img}
              alt={`${alt} thumbnail ${i + 1}`}
              fill
              unoptimized={img.startsWith("data:")}
              sizes="64px"
              className="object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}