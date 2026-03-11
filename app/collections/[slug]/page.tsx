import { FilterSidebar } from "@/components/products/FilterSidebar";
import { SortDropdown } from "@/components/products/SortDropdown";
import { ProductGrid } from "@/components/products/ProductGrid";
import { Product } from "@/components/products/ProductCard";

// Mock fetching function for seed data
async function getCollectionProducts(slug: string): Promise<{ products: Product[], title: string, description: string }> {
    try {
        const fs = await import('fs/promises');
        const path = await import('path');
        const filePath = path.join(process.cwd(), 'public', 'seed', 'seed-data.json');
        const fileContents = await fs.readFile(filePath, 'utf8');
        const data = JSON.parse(fileContents);

        // If slug is 'all', return all products
        if (slug === 'all') {
            return {
                products: data.products,
                title: "All Products",
                description: "The complete collection of Nemat artisan fragrances, handcrafted since 1860."
            };
        }

        // Since productIds aren't present in this mock structure, just return all products 
        // filtered by the first matching word of the collection for demo purposes
        const collection = data.collections.find((c: { handle: string; title: string; description: string }) =>
            c.handle === slug || c.title.toLowerCase().replace(/ /g, '-') === slug
        );

        if (!collection) {
            return { products: data.products, title: "All Products", description: "" };
        }

        // Demo filtering: just grab 8 random items to simulate a collection
        const products = data.products.slice(0, 8);

        return {
            products,
            title: collection.title || "Collection",
            description: collection.description || ""
        };
    } catch (e) {
        console.error("Failed to load seed data", e);
        return { products: [], title: "Error", description: "" };
    }
}

interface CollectionPageProps {
    params: Promise<{
        slug: string;
    }>;
}

// Client Component Wrapper would normally go here to handle the React State for filtering
// For v1, we will render the static layout with the Client Components injected

import { Metadata } from "next";

export async function generateMetadata({ params }: CollectionPageProps): Promise<Metadata> {
    const resolvedParams = await params;
    const { title, description } = await getCollectionProducts(resolvedParams.slug);

    const fullTitle = `${title} | Nemat Perfumes`;
    const fullDesc = description || `Shop the ${title} collection from Nemat Perfumes. Handcrafted authentic Indian attars and fragrance oils.`;

    return {
        title: fullTitle,
        description: fullDesc,
        openGraph: {
            title: fullTitle,
            description: fullDesc,
            type: 'website',
        },
        alternates: { canonical: `https://nematperfumes.com/collections/${resolvedParams.slug}` },
    };
}

export default async function CollectionPage({ params }: CollectionPageProps) {
    const resolvedParams = await params;
    const { products, title, description } = await getCollectionProducts(resolvedParams.slug);

    return (
        <div className="bg-[var(--color-surface)] min-h-screen pb-20">

            {/* Collection Header */}
            <div className="bg-[#f2ede7] border-b border-[var(--color-sand)]/50 pt-16 pb-12 mb-8">
                <div className="mx-auto max-w-[var(--container-wide)] px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
                    <h1 className="font-display text-4xl lg:text-5xl tracking-tight text-[var(--color-charcoal)] mb-4 capitalize">
                        {title}
                    </h1>
                    {description && (
                        <p className="text-[var(--color-ink)] leading-relaxed">
                            {description}
                        </p>
                    )}
                </div>
            </div>

            <div className="mx-auto max-w-[var(--container-wide)] px-4 sm:px-6 lg:px-8">

                {/* Mobile controls bar */}
                <div className="flex lg:hidden items-center justify-between mb-6 pb-4 border-b border-[var(--color-sand)]/50">
                    <button className="text-sm font-semibold uppercase tracking-widest text-[var(--color-charcoal)] flex items-center gap-2">
                        Filters
                    </button>
                    {/* Mock static sort dropdown for RSC build */}
                    <SortDropdown value="featured" />
                </div>

                <div className="flex flex-col lg:flex-row gap-8">

                    {/* Left Sidebar (Desktop) */}
                    <div className="hidden lg:block w-72 shrink-0">
                        {/* Note: In a real implementation this needs to be a Client Component to lift state. We mock it structurally here. */}
                        <FilterSidebar />
                    </div>

                    {/* Right Product Grid */}
                    <div className="flex-1">

                        {/* Desktop Sort Bar */}
                        <div className="hidden lg:flex items-center justify-between mb-8 pb-4 border-b border-[var(--color-sand)]/50">
                            <span className="text-sm text-[var(--color-muted)]">
                                Showing {products.length} products
                            </span>
                            <SortDropdown value="featured" />
                        </div>

                        {products.length > 0 ? (
                            <ProductGrid products={products} />
                        ) : (
                            <div className="py-20 text-center">
                                <p className="text-[var(--color-muted)] text-lg">No products found for this collection.</p>
                            </div>
                        )}

                    </div>
                </div>
            </div>
        </div>
    );
}
