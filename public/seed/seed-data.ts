/**
 * Nemat Perfumes — Seed Data (auto-generated)
 * Generated: 2026-03-10T14:59:11.269588Z
 * Source: Shopify Public JSON Endpoints
 * Products: 37 | Collections: 6
 *
 * USAGE: Imported automatically by lib/shopify/products.ts when
 * NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN is not set.
 * Do not edit manually — regenerate with scrape-nemat-seed-data.py
 */
/* eslint-disable @typescript-eslint/no-explicit-any */
import data from './seed-data.json';

export const seedProducts = data.products;
export const seedCollections = data.collections;
export const seedMeta = data.meta;

export function getProductByHandle(handle: string) {
  return seedProducts.find((p: Record<string, any>) => p.handle === handle) ?? null;
}
export function getProductsByCollection(collectionHandle: string) {
  const c = seedCollections.find((c: Record<string, any>) => c.handle === collectionHandle);
  if (!c) return [];
  const handles = new Set((c as Record<string, any>).productHandles ?? []);
  return seedProducts.filter((p: Record<string, any>) => handles.has(p.handle));
}
export function getScentFamilies(): string[] {
  const f = seedProducts.map((p: Record<string, any>) => p.metadata?.scentFamily).filter(Boolean);
  return [...new Set(f)] as string[];
}
export function getFeaturedProducts(limit = 8) {
  const f = seedProducts.filter((p: Record<string, any>) => (p.tags ?? []).includes('best-seller'));
  return (f.length ? f : seedProducts).slice(0, limit);
}
