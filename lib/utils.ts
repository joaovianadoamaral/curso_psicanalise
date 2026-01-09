import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Utilitários para UTMs
export interface UTMParams {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
}

export function getUTMParams(): UTMParams {
  if (typeof window === "undefined") return {};

  const params = new URLSearchParams(window.location.search);
  const utmParams: UTMParams = {};

  const utmKeys = [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_content",
    "utm_term",
  ] as const;

  utmKeys.forEach((key) => {
    const value = params.get(key);
    if (value) {
      utmParams[key] = value;
    }
  });

  return utmParams;
}

export function persistUTMs(params: UTMParams): void {
  if (typeof window === "undefined" || Object.keys(params).length === 0)
    return;

  const existing = getStoredUTMs();
  const merged = { ...existing, ...params };

  localStorage.setItem("utm_params", JSON.stringify(merged));
}

export function getStoredUTMs(): UTMParams {
  if (typeof window === "undefined") return {};

  try {
    const stored = localStorage.getItem("utm_params");
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
}

export function getCheckoutURL(baseURL: string): string {
  const utms = getStoredUTMs();
  const params = new URLSearchParams();

  Object.entries(utms).forEach(([key, value]) => {
    if (value) params.append(key, value);
  });

  const queryString = params.toString();
  return queryString ? `${baseURL}?${queryString}` : baseURL;
}

// DataLayer events
declare global {
  interface Window {
    dataLayer?: any[];
  }
}

export function pushDataLayerEvent(event: string, data?: Record<string, any>) {
  if (typeof window !== "undefined" && window.dataLayer) {
    window.dataLayer.push({
      event,
      ...data,
    });
  }
}
