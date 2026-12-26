// src/lib/api/useLiveCategories.ts
"use client";

import { useEffect, useState } from "react";
import { categoriesApi } from "@/lib/api/services";
import { mapApiCategory } from "@/lib/api/adapters";
import type { CategoryInfo } from "@/types/jewellery";

let cachedCategories: CategoryInfo[] | null = null;
let lastFetchedAt = 0;
let inflightCategories: Promise<CategoryInfo[]> | null = null;
const CATEGORIES_TTL_MS = 10_000;

export function fetchLiveCategories(): Promise<CategoryInfo[]> {
  if (cachedCategories && Date.now() - lastFetchedAt < CATEGORIES_TTL_MS) {
    return Promise.resolve(cachedCategories);
  }
  if (!inflightCategories) {
    inflightCategories = categoriesApi
      .list()
      .then((res) => {
        const list = (res.categories || [])
          .filter((c) => c.isActive !== false)
          .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0))
          .map(mapApiCategory);
        cachedCategories = list;
        lastFetchedAt = Date.now();
        return list;
      })
      .catch(() => cachedCategories ?? [])
      .finally(() => {
        inflightCategories = null;
      });
  }
  return inflightCategories;
}

export function useLiveCategories(): {
  categories: CategoryInfo[];
  loading: boolean;
} {
  const [categories, setCategories] = useState<CategoryInfo[]>(
    cachedCategories ?? []
  );
  const [loading, setLoading] = useState(cachedCategories === null);

  useEffect(() => {
    let active = true;
    fetchLiveCategories()
      .then((list) => {
        if (active) setCategories(list);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return { categories, loading };
}
