import { MetadataRoute } from 'next';

// Mock fetching function for seed data
// Normally this would be a Shopify Storefront GraphQL query
async function getSeedData() {
    try {
        const fs = await import('fs/promises');
        const path = await import('path');
        const filePath = path.join(process.cwd(), 'public', 'seed', 'seed-data.json');
        const fileContents = await fs.readFile(filePath, 'utf8');
        return JSON.parse(fileContents);
    } catch (e) {
        console.error("Failed to load seed data", e);
        return { products: [], collections: [] };
    }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://nematperfumes.com';
    const data = await getSeedData();

    // Explicit type instead of 'any' to appease linter
    const products = data.products.map((p: { handle: string; updatedAt?: string; featured?: boolean }) => ({
        url: `${baseUrl}/products/${p.handle}`,
        lastModified: p.updatedAt ? new Date(p.updatedAt) : new Date(),
        changeFrequency: 'weekly' as const,
        priority: p.featured ? 0.9 : 0.8,
    }));

    const collections = data.collections.map((c: { handle: string; updatedAt?: string }) => ({
        url: `${baseUrl}/collections/${c.handle}`,
        lastModified: c.updatedAt ? new Date(c.updatedAt) : new Date(),
        changeFrequency: 'weekly' as const,
        priority: 0.8,
    }));

    return [
        {
            url: baseUrl,
            lastModified: new Date(),
            changeFrequency: 'daily',
            priority: 1,
        },
        {
            url: `${baseUrl}/collections/all`,
            lastModified: new Date(),
            changeFrequency: 'daily',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/heritage`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        ...collections,
        ...products,
    ];
}
