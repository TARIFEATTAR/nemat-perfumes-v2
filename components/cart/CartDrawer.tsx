"use client";

import { useCart } from "./CartProvider";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { X, Minus, Plus, ShoppingBag } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import Link from "next/link";
import { ScrollArea } from "@/components/ui/scroll-area";

export function CartDrawer() {
    const { isCartOpen, closeCart, items, updateQuantity, removeItem, subtotal, itemCount } = useCart();

    const formattedSubtotal = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
    }).format(subtotal);

    return (
        <Sheet open={isCartOpen} onOpenChange={closeCart}>
            <SheetContent className="w-full sm:max-w-md flex flex-col p-0 border-l border-[var(--color-sand)] bg-[var(--color-surface)]">
                <SheetHeader className="p-6 border-b border-[var(--color-sand)] text-left">
                    <div className="flex items-center justify-between">
                        <SheetTitle className="font-display font-medium text-2xl text-[var(--color-charcoal)]">
                            Your Cart ({itemCount})
                        </SheetTitle>
                    </div>
                </SheetHeader>

                {items.length === 0 ? (
                    <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
                        <ShoppingBag size={48} weight="light" className="text-[var(--color-sand)] mb-4" />
                        <h3 className="font-display text-xl text-[var(--color-charcoal)] mb-2">Your cart is empty</h3>
                        <p className="text-[var(--color-muted)] mb-8 max-w-xs">
                            Looks like you haven&apos;t added anything to your cart yet.
                        </p>
                        <Button
                            onClick={closeCart}
                            className="bg-[var(--color-charcoal)] text-white hover:bg-[var(--color-charcoal)]/90 h-12 px-8 uppercase tracking-widest text-xs"
                        >
                            Continue Shopping
                        </Button>
                    </div>
                ) : (
                    <>
                        {/* Line Items */}
                        <ScrollArea className="flex-1 p-6">
                            <div className="space-y-6">
                                {items.map((item) => {
                                    const productImages = item.product.images;
                                    let imgSrc = "";
                                    if (item.product.featuredImage?.src) {
                                        imgSrc = item.product.featuredImage.src;
                                    } else if (productImages && !Array.isArray(productImages) && 'nodes' in productImages && productImages.nodes.length > 0) {
                                        imgSrc = productImages.nodes[0].url;
                                    } else if (Array.isArray(productImages) && productImages.length > 0 && ('src' in productImages[0] || 'url' in productImages[0])) {
                                        const img = productImages[0] as { src?: string; url?: string };
                                        imgSrc = img.src ?? img.url ?? "";
                                    }

                                    const image = imgSrc;
                                    const priceStr = item.product.priceRange.maxVariantPrice?.amount
                                        ?? item.product.priceRange.max
                                        ?? item.product.priceRange.min
                                        ?? "0";
                                    const price = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(parseFloat(priceStr));

                                    return (
                                        <div key={item.id} className="flex gap-4">
                                            {/* Image */}
                                            <div className="relative w-20 h-24 bg-white border border-[var(--color-sand)] overflow-hidden shrink-0">
                                                {image ? (
                                                    <Image src={image} alt={item.product.title} fill className="object-cover" />
                                                ) : (
                                                    <div className="w-full h-full bg-[var(--color-sand)]/20" />
                                                )}
                                            </div>

                                            {/* Details */}
                                            <div className="flex flex-1 flex-col justify-between">
                                                <div>
                                                    <div className="flex justify-between items-start gap-2">
                                                        <h4 className="font-display text-base leading-tight text-[var(--color-charcoal)] pr-4">
                                                            {item.product.title}
                                                        </h4>
                                                        <button
                                                            onClick={() => removeItem(item.id)}
                                                            className="text-[var(--color-muted)] hover:text-[var(--color-charcoal)] transition-colors mt-0.5 shrink-0"
                                                            aria-label="Remove item"
                                                        >
                                                            <X size={16} />
                                                        </button>
                                                    </div>
                                                    <p className="text-xs text-[var(--color-muted)] mt-1">{item.size}</p>
                                                    <p className="text-sm font-medium text-[var(--color-ink)] mt-1">{price}</p>
                                                </div>

                                                {/* Quantity Selector */}
                                                <div className="flex items-center w-24 h-8 border border-[var(--color-charcoal)]/20 rounded-sm mt-3">
                                                    <button
                                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                        className="w-1/3 h-full flex items-center justify-center text-[var(--color-charcoal)] hover:bg-[var(--color-sand)]/50 transition-colors"
                                                    >
                                                        <Minus size={12} />
                                                    </button>
                                                    <div className="w-1/3 h-full flex items-center justify-center text-xs font-medium border-x border-[var(--color-charcoal)]/20">
                                                        {item.quantity}
                                                    </div>
                                                    <button
                                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                        className="w-1/3 h-full flex items-center justify-center text-[var(--color-charcoal)] hover:bg-[var(--color-sand)]/50 transition-colors"
                                                    >
                                                        <Plus size={12} />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </ScrollArea>

                        {/* Footer Summary */}
                        <div className="p-6 border-t border-[var(--color-sand)] bg-white space-y-4">
                            <div className="flex justify-between items-center">
                                <span className="text-base text-[var(--color-muted)] font-medium">Subtotal</span>
                                <span className="font-display text-xl text-[var(--color-charcoal)]">{formattedSubtotal}</span>
                            </div>
                            <p className="text-xs text-[var(--color-muted)]">
                                Shipping, taxes, and discount codes calculated at checkout.
                            </p>
                            <Button
                                asChild
                                className="w-full h-14 bg-[var(--color-charcoal)] text-white hover:bg-[var(--color-charcoal)]/90 uppercase tracking-widest text-sm font-medium"
                            >
                                <Link href="/checkout" onClick={closeCart}>
                                    Checkout
                                </Link>
                            </Button>
                        </div>
                    </>
                )}
            </SheetContent>
        </Sheet>
    );
}
