// src/lib/api/useStorefrontCms.ts
"use client";

import { useEffect, useState } from "react";
import { cmsApi } from "@/lib/api/services";
import type { ApiCmsItem, ApiStorefrontCms } from "@/lib/api/types";

function normalizeCmsResponse(raw: unknown): ApiStorefrontCms {
  if (!raw || typeof raw !== "object") return {};
  const outer = raw as Record<string, unknown>;
  // Live backend wraps CMS groups under `data.storefront`
  const obj =
    outer.storefront && typeof outer.storefront === "object"
      ? (outer.storefront as Record<string, unknown>)
      : outer;
  const pick = (...keys: string[]): ApiCmsItem[] | undefined => {
    for (const k of keys) {
      if (Array.isArray(obj[k])) return obj[k] as ApiCmsItem[];
    }
    return undefined;
  };

  return {
    "hero-banners": pick("hero-banners", "heroBanners"),
    "promo-banners": pick("promo-banners", "promoBanners"),
    occasions: pick("occasions"),
    "style-stories": pick("style-stories", "styleStories", "reels", "stories"),
    "trust-cards": pick("trust-cards", "trustCards"),
    announcements: pick("announcements"),
    "social-links": pick("social-links", "socialLinks"),
  };
}

let inflightCms: Promise<ApiStorefrontCms | null> | null = null;
let lastFetchedAt = 0;
let cachedCms: ApiStorefrontCms | null = null;
const CACHE_TTL_MS = 10_000; // Re-fetch fresh CMS edits after 10s so admin updates appear promptly

function fetchStorefrontCms(): Promise<ApiStorefrontCms | null> {
  if (cachedCms && Date.now() - lastFetchedAt < CACHE_TTL_MS) {
    return Promise.resolve(cachedCms);
  }
  if (!inflightCms) {
    inflightCms = cmsApi
      .getStorefront()
      .then((data) => {
        const normalized = normalizeCmsResponse(data);
        cachedCms = normalized;
        lastFetchedAt = Date.now();
        return normalized;
      })
      .catch(() => null)
      .finally(() => {
        inflightCms = null;
      });
  }
  return inflightCms;
}

export function useStorefrontCms(): ApiStorefrontCms | null {
  const [cms, setCms] = useState<ApiStorefrontCms | null>(cachedCms);

  useEffect(() => {
    let active = true;
    fetchStorefrontCms().then((data) => {
      if (active && data) setCms(data);
    });
    return () => {
      active = false;
    };
  }, []);

  return cms;
}
