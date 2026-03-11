"use client";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { ArrowsDownUp } from "@phosphor-icons/react/dist/ssr";

interface SortDropdownProps {
    value?: string;
    onValueChange?: (value: string) => void;
}

export const SORT_OPTIONS = [
    { label: "Featured", value: "featured" },
    { label: "Newest Arrivals", value: "newest" },
    { label: "Price: Low to High", value: "price-asc" },
    { label: "Price: High to Low", value: "price-desc" },
    { label: "Best Selling", value: "best-selling" },
];

export function SortDropdown({ value = "featured", onValueChange }: SortDropdownProps) {
    return (
        <div className="flex items-center gap-3">
            <span className="text-sm font-semibold uppercase tracking-widest text-[var(--color-charcoal)] hidden sm:inline-block">
                Sort By
            </span>
            <Select value={value} onValueChange={onValueChange}>
                <SelectTrigger className="w-[180px] h-10 bg-white border-[var(--color-sand)] text-[var(--color-ink)] focus:ring-[var(--color-amber-dark)] rounded-sm">
                    <div className="flex items-center gap-2">
                        <ArrowsDownUp size={16} className="text-[var(--color-muted)]" />
                        <SelectValue placeholder="Sort By" />
                    </div>
                </SelectTrigger>
                <SelectContent className="bg-white border-[var(--color-sand)]">
                    {SORT_OPTIONS.map((option) => (
                        <SelectItem
                            key={option.value}
                            value={option.value}
                            className="text-sm text-[var(--color-ink)] focus:bg-[var(--color-amber-pale)] focus:text-[var(--color-amber-dark)] cursor-pointer"
                        >
                            {option.label}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
    );
}
