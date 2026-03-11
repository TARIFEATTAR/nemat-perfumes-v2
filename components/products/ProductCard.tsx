import Link from "next/link";
import Image from "next/image";
import { Heart } from "@phosphor-icons/react/dist/ssr";
import { Badge } from "@/components/ui/badge";

// Normalised image shape that works for both seed data and Shopify GraphQL
interface NormedImage {
    url: string;
    altText: string;
}

// Accepts both seed data format AND live Shopify Storefront API shape
export interface Product {
    id: string;
    handle: string;
    title: string;
    vendor?: string;
    productType?: string;
    scentFamily?: string;
    tags: string[];
    availableForSale?: boolean;
    // Seed shape: { min, max }  |  Live shape: { maxVariantPrice: { amount } }
    priceRange: {
        min?: string;
        max?: string;
        maxVariantPrice?: { amount: string; currencyCode: string };
    };
    compareAtPriceRange?: {
        maxVariantPrice?: { amount: string; currencyCode: string };
    };
    // Seed shape: Array<{ src, alt }> | Live shape: { nodes: Array<{ url, altText }> }
    images?: Array<{ src?: string; url?: string; alt?: string; altText?: string }> | { nodes: Array<{ url: string; altText: string }> };
    featuredImage?: { src?: string; url?: string; alt?: string; altText?: string };
}

function getImages(product: Product): NormedImage[] {
    const imgs = product.images;
    if (!imgs) return [];
    // GraphQL shape
    if (!Array.isArray(imgs) && 'nodes' in imgs) {
        return imgs.nodes.map(n => ({ url: n.url, altText: n.altText ?? product.title }));
    }
    // Seed shape (flat array with src/alt)
    return (imgs as Array<{ src?: string; url?: string; alt?: string; altText?: string }>)
        .map(i => ({ url: i.src ?? i.url ?? '', altText: i.alt ?? i.altText ?? product.title }))
        .filter(i => i.url);
}

function getPrimaryImage(product: Product): NormedImage | null {
    // Prefer featuredImage (faster — already resolved)
    if (product.featuredImage) {
        const fi = product.featuredImage;
        const url = fi.src ?? fi.url ?? '';
        if (url) return { url, altText: fi.alt ?? fi.altText ?? product.title };
    }
    return getImages(product)[0] ?? null;
}

function formatPrice(amount: string) {
    return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(parseFloat(amount));
}

function getDisplayPrice(product: Product): string {
    const pr = product.priceRange;
    if (pr.maxVariantPrice?.amount) return pr.maxVariantPrice.amount;
    return pr.max ?? pr.min ?? '0';
}

interface ProductCardProps {
    product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
    const image = getPrimaryImage(product);
    const price = getDisplayPrice(product);

    return (
        <div className="group relative flex flex-col h-full bg-[var(--color-surface)] border border-transparent hover:border-[var(--color-sand)] transition-all duration-300 rounded-lg overflow-hidden">

            {/* Product Image */}
            <Link href={`/products/${product.handle}`} className="relative block aspect-square bg-[#f2ede7] overflow-hidden">
                {image ? (
                    <Image
                        src={image.url}
                        alt={image.altText}
                        fill
                        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                        sizes="(max-width: 768px) 50vw, 25vw"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-[var(--color-muted)] text-sm">
                        No Image
                    </div>
                )}

                {/* Wishlist overlay */}
                <button
                    aria-label="Add to wishlist"
                    className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-sm rounded-full text-[var(--color-charcoal)] hover:bg-[var(--color-amber-pale)] hover:text-[var(--color-amber-dark)] transition-colors opacity-0 group-hover:opacity-100 focus-visible:opacity-100"
                >
                    <Heart size={18} weight="regular" />
                </button>
            </Link>

            {/* Info */}
            <div className="flex flex-col flex-1 p-4 pb-5">
                <Link href={`/products/${product.handle}`} className="block mb-1">
                    <h3 className="font-display text-lg leading-tight text-[var(--color-charcoal)] group-hover:text-[var(--color-amber-dark)] transition-colors line-clamp-2">
                        {product.title}
                    </h3>
                </Link>

                {/* Tags */}
                <div className="flex flex-wrap gap-1 mt-2 mb-3">
                    {product.tags.slice(0, 2).map((tag) => (
                        <Badge
                            key={tag}
                            variant="secondary"
                            className="bg-[var(--color-amber-pale)]/50 text-[var(--color-amber-dark)] font-normal text-[10px] uppercase tracking-wider px-1.5 py-0"
                        >
                            {tag}
                        </Badge>
                    ))}
                </div>

                {/* Price + CTA */}
                <div className="mt-auto flex items-end justify-between">
                    <span className="text-sm font-semibold text-[var(--color-ink)]">
                        {formatPrice(price)}
                    </span>

                    <Link
                        href={`/products/${product.handle}`}
                        className="h-8 px-3 ml-2 inline-flex items-center justify-center border border-[var(--color-charcoal)] text-[var(--color-charcoal)] hover:bg-[var(--color-charcoal)] hover:text-white transition-colors text-xs uppercase tracking-wider rounded-sm"
                    >
                        Add
                    </Link>
                </div>
            </div>
        </div>
    );
}
