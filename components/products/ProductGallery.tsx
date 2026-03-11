"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Product } from "@/components/products/ProductCard";

interface ProductGalleryProps {
    product: Product;
}

export function ProductGallery({ product }: ProductGalleryProps) {
    const images = (() => {
        const imgs = product.images;
        if (!imgs) return [];

        // GraphQL shape
        if (!Array.isArray(imgs) && 'nodes' in imgs) {
            return imgs.nodes.map(n => ({ url: n.url, altText: n.altText ?? product.title }));
        }

        // Seed shape
        return (imgs as Array<{ src?: string; url?: string; alt?: string; altText?: string }>)
            .map(i => ({
                url: i.src ?? i.url ?? '',
                altText: i.alt ?? i.altText ?? product.title
            }))
            .filter(i => i.url);
    })();

    const [activeIndex, setActiveIndex] = useState(0);

    // If no images at all, render a placeholder
    if (images.length === 0) {
        const featuredSrc = product.featuredImage?.src ?? product.featuredImage?.url;
        if (featuredSrc) {
            images.push({ url: featuredSrc, altText: product.featuredImage?.alt ?? product.featuredImage?.altText ?? product.title });
        } else {
            return (
                <div className="w-full aspect-square bg-[var(--color-sand)]/20 flex items-center justify-center rounded-lg">
                    <span className="text-[var(--color-muted)] text-sm uppercase tracking-widest">No Image Available</span>
                </div>
            );
        }
    }

    const activeImage = images[activeIndex];

    return (
        <div className="flex flex-col gap-4">
            {/* Main Feature Image */}
            <div className="relative w-full aspect-square bg-[#f2ede7] rounded-lg overflow-hidden border border-[var(--color-sand)]/30">
                <Image
                    src={activeImage.url}
                    alt={activeImage.altText || "Product Image"}
                    fill
                    priority
                    className="object-cover object-center"
                    sizes="(max-width: 768px) 100vw, 50vw"
                />
            </div>

            {/* Thumbnails Strip */}
            {images.length > 1 && (
                <div className="grid grid-cols-4 lg:grid-cols-5 gap-3">
                    {images.map((image, idx) => (
                        <button
                            key={image.url + idx}
                            onClick={() => setActiveIndex(idx)}
                            className={cn(
                                "relative aspect-square rounded-md overflow-hidden border-2 transition-colors",
                                activeIndex === idx
                                    ? "border-[var(--color-amber-dark)]"
                                    : "border-transparent hover:border-[var(--color-sand)]"
                            )}
                            aria-label={`View image ${idx + 1}`}
                            aria-current={activeIndex === idx}
                        >
                            <Image
                                src={image.url}
                                alt={image.altText || `Thumbnail ${idx + 1}`}
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 25vw, 10vw"
                            />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
