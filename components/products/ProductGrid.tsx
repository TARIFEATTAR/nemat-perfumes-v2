import { Product } from "@/lib/shopify/products";
import { ProductCard } from "./ProductCard";

interface ProductGridProps {
    products: Product[];
    title?: string;
    actionHref?: string;
    actionText?: string;
}

export function ProductGrid({
    products,
    title,
    actionHref,
    actionText = "View All"
}: ProductGridProps) {
    if (!products?.length) return null;

    return (
        <section className="py-20 bg-[var(--color-surface)]">
            <div className="mx-auto max-w-[var(--container-wide)] px-4 sm:px-6 lg:px-8">

                {/* Header Area */}
                {title && (
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
                        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-[var(--color-charcoal)] text-center md:text-left">
                            {title}
                        </h2>

                        {actionHref && (
                            <a
                                href={actionHref}
                                className="group flex items-center gap-2 text-sm uppercase tracking-widest font-semibold text-[var(--color-charcoal)] hover:text-[var(--color-amber-dark)] transition-colors"
                                aria-label={`View all ${title}`}
                            >
                                <span>{actionText}</span>
                                <span className="block transform transition-transform group-hover:translate-x-1">→</span>
                            </a>
                        )}
                    </div>
                )}

                {/* CSS Grid for products */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>

                {/* Mobile-only CTA */}
                {actionHref && title && (
                    <div className="mt-10 flex justify-center md:hidden">
                        <a
                            href={actionHref}
                            className="border border-[var(--color-charcoal)] text-[var(--color-charcoal)] px-8 py-3 w-full text-center uppercase tracking-widest text-sm font-semibold hover:bg-[var(--color-charcoal)] hover:text-white transition-colors"
                        >
                            {actionText}
                        </a>
                    </div>
                )}

            </div>
        </section>
    );
}
