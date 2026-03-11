import { createStorefrontApiClient } from '@shopify/storefront-api-client';

export const storefrontClient = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN
    ? createStorefrontApiClient({
        storeDomain: process.env.SHOPIFY_STORE_DOMAIN || 'nematperfumes.myshopify.com',
        apiVersion: '2024-10',
        publicAccessToken: process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN,
    })
    : null;
