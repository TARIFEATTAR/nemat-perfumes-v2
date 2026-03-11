"use client";

import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

interface FilterSidebarProps {
    onFilterChange?: (filters: FilterState) => void;
}

export interface FilterState {
    priceRange: [number, number];
    scentFamilies: string[];
    sizes: string[];
    inStockOnly: boolean;
}

const SCENT_FAMILIES = [
    "Amber", "Musk", "Floral", "Vanilla", "Woody", "Citrus", "Oriental"
];

const SIZES = [
    "5ml", "10ml", "9ml Spray", "50ml Spray", "Sample", "Discovery Kit"
];

export function FilterSidebar({ onFilterChange }: FilterSidebarProps) {
    const [priceRange, setPriceRange] = useState<[number, number]>([0, 100]);
    const [selectedScents, setSelectedScents] = useState<Set<string>>(new Set());
    const [selectedSizes, setSelectedSizes] = useState<Set<string>>(new Set());
    const [inStockOnly, setInStockOnly] = useState(false);

    const triggerChange = (
        newPrice = priceRange,
        newScents = selectedScents,
        newSizes = selectedSizes,
        newStock = inStockOnly
    ) => {
        if (onFilterChange) {
            onFilterChange({
                priceRange: newPrice,
                scentFamilies: Array.from(newScents),
                sizes: Array.from(newSizes),
                inStockOnly: newStock,
            });
        }
    };

    const toggleScent = (scent: string) => {
        const next = new Set(selectedScents);
        if (next.has(scent)) next.delete(scent);
        else next.add(scent);
        setSelectedScents(next);
        triggerChange(priceRange, next, selectedSizes, inStockOnly);
    };

    const toggleSize = (size: string) => {
        const next = new Set(selectedSizes);
        if (next.has(size)) next.delete(size);
        else next.add(size);
        setSelectedSizes(next);
        triggerChange(priceRange, selectedScents, next, inStockOnly);
    };

    const handlePriceChange = (value: number[]) => {
        const newPrice: [number, number] = [value[0], value[1]];
        setPriceRange(newPrice);
        triggerChange(newPrice, selectedScents, selectedSizes, inStockOnly);
    };

    const handleStockToggle = (checked: boolean) => {
        setInStockOnly(checked);
        triggerChange(priceRange, selectedScents, selectedSizes, checked);
    };

    const clearAll = () => {
        setPriceRange([0, 100]);
        setSelectedScents(new Set());
        setSelectedSizes(new Set());
        setInStockOnly(false);
        if (onFilterChange) {
            onFilterChange({
                priceRange: [0, 100],
                scentFamilies: [],
                sizes: [],
                inStockOnly: false
            });
        }
    };

    const hasActiveFilters = selectedScents.size > 0 || selectedSizes.size > 0 || inStockOnly || priceRange[0] > 0 || priceRange[1] < 100;

    return (
        <div className="w-full h-full pr-6 py-6 border-r border-[var(--color-sand)]/50 hidden lg:block sticky top-24 max-h-[calc(100vh-6rem)] overflow-y-auto custom-scrollbar">

            <div className="flex items-center justify-between mb-8">
                <h2 className="font-display text-2xl tracking-wide text-[var(--color-charcoal)]">Filters</h2>
                {hasActiveFilters && (
                    <button
                        onClick={clearAll}
                        className="text-xs text-[var(--color-muted)] underline hover:text-[var(--color-charcoal)] transition-colors"
                    >
                        Clear All
                    </button>
                )}
            </div>

            <Accordion type="multiple" defaultValue={["scent", "price"]} className="w-full">

                {/* Availability */}
                <div className="flex items-center space-x-2 py-4 border-b border-[var(--color-sand)]/50">
                    <Switch
                        id="in-stock"
                        checked={inStockOnly}
                        onCheckedChange={handleStockToggle}
                    />
                    <Label htmlFor="in-stock" className="text-sm font-medium text-[var(--color-ink)] cursor-pointer">
                        In Stock Only
                    </Label>
                </div>

                {/* Scent Family */}
                <AccordionItem value="scent" className="border-[var(--color-sand)]/50">
                    <AccordionTrigger className="text-sm font-semibold uppercase tracking-widest text-[var(--color-charcoal)] hover:no-underline py-5">
                        Scent Family
                    </AccordionTrigger>
                    <AccordionContent className="pb-6">
                        <div className="flex flex-col gap-3">
                            {SCENT_FAMILIES.map((scent) => (
                                <div key={scent} className="flex items-center space-x-3">
                                    <Checkbox
                                        id={`scent-${scent}`}
                                        checked={selectedScents.has(scent)}
                                        onCheckedChange={() => toggleScent(scent)}
                                        className="border-[var(--color-sand)] data-[state=checked]:bg-[var(--color-charcoal)] data-[state=checked]:border-[var(--color-charcoal)]"
                                    />
                                    <Label
                                        htmlFor={`scent-${scent}`}
                                        className="text-sm text-[var(--color-ink)] font-normal cursor-pointer leading-none"
                                    >
                                        {scent}
                                    </Label>
                                </div>
                            ))}
                        </div>
                    </AccordionContent>
                </AccordionItem>

                {/* Size Category */}
                <AccordionItem value="size" className="border-[var(--color-sand)]/50">
                    <AccordionTrigger className="text-sm font-semibold uppercase tracking-widest text-[var(--color-charcoal)] hover:no-underline py-5">
                        Size / Format
                    </AccordionTrigger>
                    <AccordionContent className="pb-6">
                        <div className="flex flex-col gap-3">
                            {SIZES.map((size) => (
                                <div key={size} className="flex items-center space-x-3">
                                    <Checkbox
                                        id={`size-${size}`}
                                        checked={selectedSizes.has(size)}
                                        onCheckedChange={() => toggleSize(size)}
                                        className="border-[var(--color-sand)] data-[state=checked]:bg-[var(--color-charcoal)] data-[state=checked]:border-[var(--color-charcoal)]"
                                    />
                                    <Label
                                        htmlFor={`size-${size}`}
                                        className="text-sm text-[var(--color-ink)] font-normal cursor-pointer leading-none"
                                    >
                                        {size}
                                    </Label>
                                </div>
                            ))}
                        </div>
                    </AccordionContent>
                </AccordionItem>

                {/* Price Range */}
                <AccordionItem value="price" className="border-[var(--color-sand)]/50">
                    <AccordionTrigger className="text-sm font-semibold uppercase tracking-widest text-[var(--color-charcoal)] hover:no-underline py-5">
                        Price Range
                    </AccordionTrigger>
                    <AccordionContent className="pb-6 pt-2 px-2">
                        <Slider
                            defaultValue={[0, 100]}
                            value={[priceRange[0], priceRange[1]]}
                            max={150}
                            step={5}
                            onValueChange={handlePriceChange}
                            className="mb-6"
                        />
                        <div className="flex items-center justify-between text-sm text-[var(--color-ink)]">
                            <span>${priceRange[0]}</span>
                            <span>${priceRange[1]}</span>
                        </div>
                    </AccordionContent>
                </AccordionItem>

            </Accordion>
        </div>
    );
}
