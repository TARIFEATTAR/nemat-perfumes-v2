"use client";

import { createContext, useContext, useState, ReactNode } from "react";

export interface ProductContext {
    handle: string;
    title: string;
    scentFamily: string;
    notes: string;
}

interface GraceContextType {
    productContext: ProductContext | null;
    setProductContext: (context: ProductContext | null) => void;
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
    openGrace: () => void;
}

const GraceContext = createContext<GraceContextType | undefined>(undefined);

export function GraceProvider({ children }: { children: ReactNode }) {
    const [productContext, setProductContext] = useState<ProductContext | null>(null);
    const [isOpen, setIsOpen] = useState(false);

    return (
        <GraceContext.Provider
            value={{
                productContext,
                setProductContext,
                isOpen,
                setIsOpen,
                openGrace: () => setIsOpen(true),
            }}
        >
            {children}
        </GraceContext.Provider>
    );
}

export function useGrace() {
    const context = useContext(GraceContext);
    if (context === undefined) {
        throw new Error("useGrace must be used within a GraceProvider");
    }
    return context;
}
