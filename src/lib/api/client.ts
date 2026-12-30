// src/lib/api/client.ts
import type { ApiErrorPayload, ApiFieldError, ApiResponse } from "@/lib/api/types";

const RAW_API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  "https://aurelia-jewellery-backend.onrender.com/api/v1"
).replace(/\/+$/, "");

// Use same-origin Next.js rewrite proxy in the browser so CORS never blocks localhost:3001
export const API_BASE_URL =
  process.env.NEXT_PUBLIC_USE_DIRECT_API === "true" ||
  typeof window === "undefined"
    ? RAW_API_BASE_URL
    : "/api/v1";

const TOKEN_STORAGE_KEY = "aurelia.auth.token.v1";

export class ApiError extends Error {
  statusCode: number;
  errors?: ApiFieldError[];
  isNetworkError: boolean;

  constructor(
    message: string,
    statusCode: number,
    errors?: ApiFieldError[],
    isNetworkError = false
  ) {
    super(message);
    this.name = "ApiError";
    this.statusCode = statusCode;
    this.errors = errors;
    this.isNetworkError = isNetworkError;
  }
}

export function getAccessToken(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function setAccessToken(token: string | null): void {
  if (typeof window === "undefined") return;
  try {
    if (token) window.localStorage.setItem(TOKEN_STORAGE_KEY, token);
    else window.localStorage.removeItem(TOKEN_STORAGE_KEY);
  } catch {
    // Ignore private-mode storage errors
  }
}

export interface RequestOptions extends Omit<RequestInit, "body"> {
  body?: unknown;
  query?: Record<string, string | number | boolean | undefined | null>;
  auth?: boolean;
  skipRefresh?: boolean;
}

function buildUrl(
  path: string,
  query?: Record<string, string | number | boolean | undefined | null>
): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const full = `${API_BASE_URL}${normalizedPath}`;
  const url =
    full.startsWith("http://") || full.startsWith("https://")
      ? new URL(full)
      : new URL(full, window.location.origin);
  if (query) {
    for (const [k, v] of Object.entries(query)) {
      if (v !== undefined && v !== null && v !== "") {
        url.searchParams.set(k, String(v));
      }
    }
  }
  return url.toString();
}

let refreshPromise: Promise<string | null> | null = null;

async function silentRefreshToken(): Promise<string | null> {
  if (typeof window === "undefined") return null;
  if (!refreshPromise) {
    refreshPromise = (async () => {
      try {
        const res = await fetch(buildUrl("/auth/refresh"), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
        });
        if (!res.ok) {
          if (res.status === 401 || res.status === 403) {
            setAccessToken(null);
          }
          return null;
        }
        const json = (await res.json()) as ApiResponse<{ accessToken?: string }>;
        const newToken = json?.data?.accessToken ?? null;
        if (newToken) setAccessToken(newToken);
        return newToken;
      } catch {
        return null;
      } finally {
        refreshPromise = null;
      }
    })();
  }
  return refreshPromise;
}

export async function apiRequest<T>(
  path: string,
  options: RequestOptions = {}
): Promise<T> {
  const { body, query, auth = false, skipRefresh = false, headers, ...rest } = options;
  const reqHeaders = new Headers(headers);
  if (!reqHeaders.has("Content-Type")) {
    reqHeaders.set("Content-Type", "application/json");
  }

  const token = getAccessToken();
  if (auth && token) {
    reqHeaders.set("Authorization", `Bearer ${token}`);
  } else if (token && !reqHeaders.has("Authorization")) {
    reqHeaders.set("Authorization", `Bearer ${token}`);
  }

  let response: Response;
  try {
    response = await fetch(buildUrl(path, query), {
      ...rest,
      headers: reqHeaders,
      credentials: "include",
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError(
      "Unable to reach the Aurelia server. Please ensure the backend is running.",
      0,
      undefined,
      true
    );
  }

  // Single-flight silent token refresh on 401
  if (response.status === 401 && auth && !skipRefresh && typeof window !== "undefined") {
    const freshToken = await silentRefreshToken();
    if (freshToken) {
      return apiRequest<T>(path, { ...options, skipRefresh: true });
    }
  }

  let payload: ApiResponse<T> | ApiErrorPayload | null = null;
  try {
    payload = (await response.json()) as ApiResponse<T> | ApiErrorPayload;
  } catch {
    payload = null;
  }

  if (!response.ok || (payload && payload.success === false)) {
    const errPayload = payload as ApiErrorPayload | null;
    throw new ApiError(
      errPayload?.message || `Request failed with status ${response.status}`,
      errPayload?.statusCode || response.status,
      errPayload?.errors
    );
  }

  return (payload as ApiResponse<T>).data;
}
