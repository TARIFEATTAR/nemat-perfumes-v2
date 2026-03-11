"use client";

import { IconContext } from "@phosphor-icons/react";

export function PhosphorIconContext({ children }: { children: React.ReactNode }) {
    return (
        <IconContext.Provider value={{ weight: "thin", size: 20 }}>
            {children}
        </IconContext.Provider>
    );
}
