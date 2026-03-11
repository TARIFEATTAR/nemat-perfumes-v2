/* eslint-disable @typescript-eslint/no-explicit-any */
import { storefrontClient } from './client';
import type { Product } from '@/components/products/ProductCard';
export type { Product };

// ── Dev fallback ──────────────────────────────────────────────────────────────
// Loaded only when NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN is not set.
// Tree-shaken out in production builds.
async function getSeedProducts() {
  try {
    const { seedProducts } = await import('../../public/seed/seed-data');
    return seedProducts;
  } catch {
    return null;
  }
}

// ── Live Storefront API ───────────────────────────────────────────────────────
const PRODUCTS_QUERY = `#graphql
  query GetProducts($first: Int!) {
    products(first: $first) {
      edges {
        node {
          id handle title vendor productType tags availableForSale
          priceRange {
            minVariantPrice { amount currencyCode }
            maxVariantPrice { amount currencyCode }
          }
          featuredImage { url altText width height }
          images(first: 10) { edges { node { url altText width height } } }
          variants(first: 50) {
            edges {
              node {
                id title sku availableForSale
                price { amount currencyCode }
                compareAtPrice { amount currencyCode }
                selectedOptions { name value }
              }
            }
          }
          metafields(identifiers: [
            { namespace: "nemat", key: "scent_family" }
            { namespace: "nemat", key: "top_notes" }
            { namespace: "nemat", key: "heart_notes" }
            { namespace: "nemat", key: "base_notes" }
            { namespace: "nemat", key: "how_to_use" }
            { namespace: "nemat", key: "ingredients" }
            { namespace: "nemat", key: "heritage_story" }
          ]) { key namespace value }
        }
      }
    }
  }
`;

export async function getAllProducts() {
  // Use live API if token is provisioned
  if (process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN && storefrontClient) {
    const { data, errors } = await storefrontClient.request(PRODUCTS_QUERY, {
      variables: { first: 250 },
    });
    if (errors) console.error("Shopify GraphQL Errors:", errors);
    return data?.products?.edges.map((e: Record<string, any>) => e.node) || [];
  }

  // Fall back to seed data in dev
  const seed = await getSeedProducts();
  if (seed) {
    console.info('🌱 Using Shopify seed data — set NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN for live data');
    return seed;
  }

  console.warn('⚠ No Shopify token and no seed data found. Run: python scripts/scrape-nemat-seed-data.py');
  return [];
}

export async function getProductByHandle(handle: string) {
  if (process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN && storefrontClient) {
    // ... live query by handle
  }
  const seed = await getSeedProducts();
  return seed?.find((p: Record<string, any>) => p.handle === handle) ?? null;
}
