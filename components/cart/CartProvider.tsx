"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Product } from "@/lib/shopify/products";

export interface CartItem {
    id: string; // usually variantId, but we'll use productId + size for now
    product: Product;
    size: string;
    quantity: number;
}

interface CartContextType {
    items: CartItem[];
    itemCount: number;
    subtotal: number;
    isCartOpen: boolean;
    openCart: () => void;
    closeCart: () => void;
    addItem: (product: Product, size: string, quantity?: number) => void;
    removeItem: (id: string) => void;
    updateQuantity: (id: string, quantity: number) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
    const [items, setItems] = useState<CartItem[]>([]);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isMounted, setIsMounted] = useState(false);

    // Load from localStorage on mount
    useEffect(() => {
        try {
            const savedCart = localStorage.getItem("nemat_cart");
            if (savedCart) {
                // eslint-disable-next-line react-hooks/set-state-in-effect
                setItems(JSON.parse(savedCart));
            }
        } catch (e) {
            console.error("Failed to load cart from localStorage", e);
        }
        setTimeout(() => setIsMounted(true), 0);
    }, []);

    // Save to localStorage on change
    useEffect(() => {
        if (isMounted) {
            localStorage.setItem("nemat_cart", JSON.stringify(items));
        }
    }, [items, isMounted]);

    const itemCount = items.reduce((total, item) => total + item.quantity, 0);

    const subtotal = items.reduce((total, item) => {
        const priceStr = item.product.priceRange.maxVariantPrice?.amount
            ?? item.product.priceRange.max
            ?? item.product.priceRange.min
            ?? "0";
        return total + (parseFloat(priceStr) * item.quantity);
    }, 0);

    const openCart = () => setIsCartOpen(true);
    const closeCart = () => setIsCartOpen(false);

    const addItem = (product: Product, size: string, quantity = 1) => {
        setItems((currentItems) => {
            const id = `${product.id}-${size}`;
            const existingItem = currentItems.find((item) => item.id === id);

            if (existingItem) {
                return currentItems.map((item) =>
                    item.id === id ? { ...item, quantity: item.quantity + quantity } : item
                );
            }

            return [...currentItems, { id, product, size, quantity }];
        });
        openCart();
    };

    const removeItem = (id: string) => {
        setItems((currentItems) => currentItems.filter((item) => item.id !== id));
    };

    const updateQuantity = (id: string, quantity: number) => {
        if (quantity <= 0) {
            removeItem(id);
            return;
        }
        setItems((currentItems) =>
            currentItems.map((item) =>
                item.id === id ? { ...item, quantity } : item
            )
        );
    };

    return (
        <CartContext.Provider
            value={{
                items,
                itemCount,
                subtotal,
                isCartOpen,
                openCart,
                closeCart,
                addItem,
                removeItem,
                updateQuantity,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error("useCart must be used within a CartProvider");
    }
    return context;
}
