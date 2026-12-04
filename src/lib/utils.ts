import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)); }
export function formatMAD(value: number | null | undefined, locale = "fr-MA") {
  if (value === null || value === undefined || Number.isNaN(value)) return "—";
  return new Intl.NumberFormat(locale === "ar" ? "ar-MA" : locale === "en" ? "en-MA" : "fr-MA", { style: "currency", currency: "MAD", maximumFractionDigits: 0, currencyDisplay: "code" }).format(value);
}
export function formatNumber(value: number, locale = "fr-MA") {
  return new Intl.NumberFormat(locale === "ar" ? "ar-MA" : locale === "en" ? "en-MA" : "fr-MA").format(value);
}
export function formatDate(date: string | Date, locale = "fr-MA") {
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-MA" : locale === "en" ? "en-MA" : "fr-MA", { day: "numeric", month: "short", year: "numeric" }).format(new Date(date));
}
export function toBase64Url(value: string) {
  if (typeof window === "undefined") return Buffer.from(value, "utf8").toString("base64url");
  const bytes = new TextEncoder().encode(value);
  let binary = ""; bytes.forEach((byte) => (binary += String.fromCharCode(byte)));
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
export function fromBase64Url(value: string) {
  if (!value) return "";
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  if (typeof window === "undefined") return Buffer.from(normalized, "base64").toString("utf8");
  const binary = atob(normalized); const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}
export function clamp(value: number, min: number, max: number) { return Math.min(max, Math.max(min, value)); }
export function percent(value: number, total: number) { if (!total) return 0; return Math.round((value / total) * 100); }
export function uid(prefix = "build") {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return prefix + "-" + crypto.randomUUID().slice(0, 8);
  return prefix + "-" + Math.random().toString(36).slice(2, 10);
}
