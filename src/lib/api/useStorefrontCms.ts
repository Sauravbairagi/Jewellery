// src/lib/api/useStorefrontCms.ts
"use client";

import { useEffect, useState } from "react";
import { cmsApi } from "@/lib/api/services";
import type { ApiStorefrontCms } from "@/lib/api/types";

let cachedCms: ApiStorefrontCms | null = null;
let inflightCms: Promise<ApiStorefrontCms | null> | null = null;

function fetchStorefrontCmsOnce(): Promise<ApiStorefrontCms | null> {
  if (cachedCms) return Promise.resolve(cachedCms);
  if (!inflightCms) {
    inflightCms = cmsApi
      .getStorefront()
      .then((data) => {
        cachedCms = data;
        return data;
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
    if (cachedCms) return;
    let active = true;
    fetchStorefrontCmsOnce().then((data) => {
      if (active && data) setCms(data);
    });
    return () => {
      active = false;
    };
  }, []);

  return cms;
}
