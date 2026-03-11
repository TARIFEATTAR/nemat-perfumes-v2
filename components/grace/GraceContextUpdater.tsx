"use client";

import { useEffect } from "react";
import { useGrace, ProductContext } from "./GraceProvider";

interface GraceContextUpdaterProps {
    productContext: ProductContext | null;
}

export function GraceContextUpdater({ productContext }: GraceContextUpdaterProps) {
    const { setProductContext } = useGrace();

    useEffect(() => {
        setProductContext(productContext);

        // Cleanup when leaving the page so Grace forgets the context
        return () => {
            setProductContext(null);
        };
    }, [productContext, setProductContext]);

    return null; // Invisible component
}
