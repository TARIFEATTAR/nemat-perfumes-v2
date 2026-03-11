import { notFound } from "next/navigation";
import Link from "next/link";
import { ProductGallery } from "@/components/products/ProductGallery";
import { ProductForm } from "@/components/products/ProductForm";
import { Product } from "@/components/products/ProductCard";
import { GraceContextUpdater } from "@/components/grace/GraceContextUpdater";

// Mock fetching function for seed data (eventually replaced by Shopify API)
async function getProduct(handle: string): Promise<Product | null> {
    try {
        const fs = await import('fs/promises');
        const path = await import('path');
        const filePath = path.join(process.cwd(), 'public', 'seed', 'seed-data.json');
        const fileContents = await fs.readFile(filePath, 'utf8');
        const data = JSON.parse(fileContents);

        const product = data.products.find((p: { handle: string }) => p.handle === handle);
        return product || null;
    } catch (e) {
        console.error("Failed to load seed data", e);
        return null;
    }
}

import { Metadata } from "next";
import { ProductSchema } from "@/components/seo/ProductSchema";

interface ProductPageProps {
    params: Promise<{
        handle: string;
    }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
    const resolvedParams = await params;
    const product = await getProduct(resolvedParams.handle);

    if (!product) return { title: 'Product Not Found | Nemat Perfumes' };

    const description = `Experience ${product.title} — handcrafted using traditional attar methods passed down six generations.`;
    // Find the first image if it exists reliably in the mock seed logic:
    let ogImage = "https://nematperfumes.com/default-og.jpg";
    if (product.images) {
        if (Array.isArray(product.images) && product.images[0]) {
            ogImage = product.images[0].src || product.images[0].url || ogImage;
        } else if ('nodes' in product.images && product.images.nodes[0]) {
            ogImage = product.images.nodes[0].url;
        }
    }

    return {
        title: `${product.title} — Authentic Indian Attar | Nemat Perfumes`,
        description,
        openGraph: {
            title: product.title,
            description,
            images: [{ url: ogImage, width: 1200, height: 630, alt: product.title }],
            type: 'website',
        },
        twitter: { card: 'summary_large_image' },
        alternates: { canonical: `https://nematperfumes.com/products/${product.handle || resolvedParams.handle}` },
    };
}

export default async function ProductPage({ params }: ProductPageProps) {
    const resolvedParams = await params;
    const product = await getProduct(resolvedParams.handle);

    if (!product) {
        notFound();
    }

    // Extract product facts for Grace Context
    // Grace needs the handle, title, scentFamily, and topNotes
    // Right now, this maps the schema to the shape `GraceWidget` asks for.
    // Replace with real Shopify fetching and API typing eventually.
    const scentFamily = product.scentFamily ?? 'Unknown';
    // Mock extracting top notes since they aren't typed directly in the ProductCard seed shim right now
    const notes = Array.isArray(product.tags) ? product.tags.join(", ") : "";

    return (
        <div className="bg-[var(--color-surface)] min-h-screen pb-20">
            <GraceContextUpdater
                productContext={{
                    handle: product.handle || resolvedParams.handle,
                    title: product.title,
                    scentFamily,
                    notes
                }}
            />
            <ProductSchema product={product} />

            {/* Breadcrumbs */}
            <div className="mx-auto max-w-[var(--container-wide)] px-4 sm:px-6 lg:px-8 py-6">
                <nav className="text-sm font-medium text-[var(--color-muted)]">
                    <Link href="/" className="hover:text-[var(--color-charcoal)] transition-colors">Home</Link>
                    <span className="mx-2">/</span>
                    <Link href="/collections" className="hover:text-[var(--color-charcoal)] transition-colors text-capitalize">Products</Link>
                    <span className="mx-2">/</span>
                    <span className="text-[var(--color-charcoal)]">{product.title}</span>
                </nav>
            </div>

            {/* Main 60/40 Split */}
            <div className="mx-auto max-w-[var(--container-wide)] px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row gap-8 lg:gap-0">

                    {/* Left Column: Gallery (60%) */}
                    <div className="w-full lg:w-3/5">
                        <ProductGallery product={product} />
                    </div>

                    {/* Right Column: Details & Add to Cart (40%) */}
                    <div className="w-full lg:w-2/5">
                        <ProductForm product={product} />
                    </div>

                </div>
            </div>

            {/* Additional PDP Sections (Reviews, Upsells) would go here */}
        </div>
    );
}
