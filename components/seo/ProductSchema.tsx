import { Product } from '@/components/products/ProductCard';

export function ProductSchema({ product }: { product: Product }) {
    // Extract images handling both mock and live schemas
    let imageArray: string[] = [];
    if (product.images) {
        if (Array.isArray(product.images)) {
            imageArray = product.images.map(i => i.src || i.url || '').filter(Boolean);
        } else if ('nodes' in product.images) {
            imageArray = product.images.nodes.map(n => n.url);
        }
    }

    // Derive base price from either schema
    const priceAmount = product.priceRange?.min || product.priceRange?.maxVariantPrice?.amount || '0';
    const priceCurrency = product.priceRange?.maxVariantPrice?.currencyCode || 'USD';

    const productSchema = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.title,
        description: Array.isArray(product.tags) ? product.tags.join(", ") : product.title,
        image: imageArray.length > 0 ? imageArray : undefined,
        brand: { '@type': 'Brand', name: 'Nemat Perfumes' },
        sku: product.handle,
        offers: {
            '@type': 'Offer',
            price: priceAmount,
            priceCurrency: priceCurrency,
            availability: product.availableForSale === false ? 'https://schema.org/OutOfStock' : 'https://schema.org/InStock',
            url: `https://nematperfumes.com/products/${product.handle}`,
            priceValidUntil: '2026-12-31',
            seller: {
                '@type': 'Organization',
                name: 'Nemat Perfumes'
            }
        }
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
        />
    );
}
