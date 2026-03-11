"use client";

import { useState } from "react";
import { Product } from "@/components/products/ProductCard";
import { useCart } from "@/components/cart/CartProvider";
import { Button } from "@/components/ui/button";
import { Minus, Plus, Heart } from "@phosphor-icons/react/dist/ssr";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

interface ProductFormProps {
    product: Product;
}

export function ProductForm({ product }: ProductFormProps) {
    const { addItem } = useCart();
    const [quantity, setQuantity] = useState(1);
    const [selectedSize, setSelectedSize] = useState("10ml Roll-On");

    // Determine pricing display (max variant or raw range)
    const priceStr =
        product.priceRange.maxVariantPrice?.amount ??
        product.priceRange.max ??
        product.priceRange.min ??
        "0";
    const formattedPrice = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
    }).format(parseFloat(priceStr));

    const handleAddToCart = () => {
        addItem(product, selectedSize, quantity);
    };

    const handleQuantityChange = (delta: number) => {
        setQuantity((prev) => Math.max(1, prev + delta));
    };

    // Mock variant sizes for the seed data UI
    const variants = ["Sample", "10ml Roll-On", "50ml Spray"];

    return (
        <div className="flex flex-col h-full lg:pl-10 lg:sticky lg:top-32">
            {/* Title & Price Loop */}
            <h1 className="font-display text-4xl lg:text-5xl font-medium tracking-tight text-[var(--color-charcoal)] mb-4">
                {product.title}
            </h1>

            <div className="flex items-center justify-between mb-8 pb-8 border-b border-[var(--color-sand)]">
                <span className="text-2xl text-[var(--color-ink)]">{formattedPrice}</span>
                <div className="flex items-center gap-2">
                    {/* Mock Rating for UI */}
                    <div className="flex text-[var(--color-amber-dark)] text-sm">★★★★★</div>
                    <span className="text-sm text-[var(--color-muted)] underline cursor-pointer">4.9 (128 reviews)</span>
                </div>
            </div>

            {/* Description Snippet */}
            <div className="prose prose-sm prose-p:text-[var(--color-ink)] prose-p:leading-relaxed mb-8">
                <p>
                    The warmth of ancient amber, captured at the precise moment it transitions from resin to memory. This oil opens with a soft warmth that deepens through balsamic heart notes into a rich, woody base of sandalwood and labdanum, lingering on skin with quiet authority.
                </p>
            </div>

            {/* Size Selector */}
            <div className="mb-8">
                <label className="block text-sm font-semibold uppercase tracking-widest text-[var(--color-charcoal)] mb-4">
                    Size
                </label>
                <div className="grid grid-cols-3 gap-3">
                    {variants.map((size) => (
                        <button
                            key={size}
                            onClick={() => setSelectedSize(size)}
                            className={cn(
                                "h-12 border transition-all text-sm rounded-sm",
                                selectedSize === size
                                    ? "border-[var(--color-charcoal)] bg-[var(--color-charcoal)] text-white"
                                    : "border-[var(--color-sand)] text-[var(--color-ink)] hover:border-[var(--color-charcoal)]"
                            )}
                        >
                            {size}
                        </button>
                    ))}
                </div>
            </div>

            {/* Quantity & Actions Row */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
                {/* Quantity */}
                <div className="flex items-center h-14 border border-[var(--color-sand)] rounded-sm w-full sm:w-32">
                    <button
                        onClick={() => handleQuantityChange(-1)}
                        disabled={quantity <= 1}
                        className="w-1/3 h-full flex items-center justify-center text-[var(--color-charcoal)] hover:bg-[var(--color-sand)]/50 transition-colors disabled:opacity-50"
                    >
                        <Minus size={16} />
                    </button>
                    <div className="w-1/3 h-full flex items-center justify-center font-medium border-x border-[var(--color-sand)] text-lg">
                        {quantity}
                    </div>
                    <button
                        onClick={() => handleQuantityChange(1)}
                        className="w-1/3 h-full flex items-center justify-center text-[var(--color-charcoal)] hover:bg-[var(--color-sand)]/50 transition-colors"
                    >
                        <Plus size={16} />
                    </button>
                </div>

                <div className="flex flex-1 gap-2">
                    {/* Add To Cart */}
                    <Button
                        onClick={handleAddToCart}
                        className="flex-1 h-14 bg-[var(--color-amber-dark)] hover:bg-[var(--color-amber-dark)]/90 text-[var(--color-cream)] text-sm font-semibold tracking-widest uppercase rounded-sm"
                    >
                        Add to Cart
                    </Button>

                    {/* Wishlist */}
                    <Button
                        variant="outline"
                        className="h-14 w-14 shrink-0 border-[var(--color-sand)] text-[var(--color-charcoal)] hover:bg-[var(--color-sand)]/50 rounded-sm p-0"
                    >
                        <Heart size={24} weight="light" />
                    </Button>
                </div>
            </div>

            <p className="text-center sm:text-left text-xs text-[var(--color-muted)] mb-10">
                Free shipping on U.S. orders $75+
            </p>

            {/* Accordion Tabs */}
            <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="notes" className="border-[var(--color-sand)]">
                    <AccordionTrigger className="text-[var(--color-charcoal)] font-display text-lg uppercase tracking-wide py-5 hover:no-underline">
                        Scent Notes
                    </AccordionTrigger>
                    <AccordionContent className="text-[var(--color-ink)] leading-relaxed pb-6">
                        <ul className="space-y-2">
                            <li><span className="font-semibold text-[var(--color-charcoal)]">Top:</span> Mandarin, Cardamom, Bergamot</li>
                            <li><span className="font-semibold text-[var(--color-charcoal)]">Heart:</span> Rose Absolute, Jasmine Blossom, Warm Amber</li>
                            <li><span className="font-semibold text-[var(--color-charcoal)]">Base:</span> Indian Sandalwood, Vanilla Bean, Musk</li>
                        </ul>
                    </AccordionContent>
                </AccordionItem>
                <AccordionItem value="details" className="border-[var(--color-sand)]">
                    <AccordionTrigger className="text-[var(--color-charcoal)] font-display text-lg uppercase tracking-wide py-5 hover:no-underline">
                        Details & Ingredients
                    </AccordionTrigger>
                    <AccordionContent className="text-[var(--color-ink)] leading-relaxed pb-6 text-sm">
                        <p className="mb-4">
                            Our oils are highly concentrated, long-lasting, and alcohol-free. Formulated and packaged in our Union City, California facility using authentic traditions dating back to 1860.
                        </p>
                        <p className="font-semibold mb-1">Ingredients:</p>
                        <p className="text-[var(--color-muted)]">
                            Dipropylene Glycol, Parfum (Fragrance), Benzyl Benzoate, Cinnamyl Alcohol, Citronellol, Coumarin, Eugenol, Geraniol.
                        </p>
                    </AccordionContent>
                </AccordionItem>
                <AccordionItem value="shipping" className="border-[var(--color-sand)]">
                    <AccordionTrigger className="text-[var(--color-charcoal)] font-display text-lg uppercase tracking-wide py-5 hover:no-underline">
                        Shipping & Returns
                    </AccordionTrigger>
                    <AccordionContent className="text-[var(--color-ink)] leading-relaxed pb-6 text-sm">
                        <p>
                            Free standard shipping applies to all U.S. orders $75 and over. Unopened products in their original packaging can be returned within 30 days of delivery. Sample vials and discovery kits are final sale due to hygienic reasons.
                        </p>
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        </div>
    );
}
