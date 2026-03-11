"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { MagnifyingGlass, User, ShoppingBag, List, Sparkle } from "@phosphor-icons/react";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetHeader } from "@/components/ui/sheet";
import { useCart } from "@/components/cart/CartProvider";
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
    navigationMenuTriggerStyle
} from "@/components/ui/navigation-menu";

const MAIN_LINKS = [
    { name: "Scent Quiz", href: "/quiz" },
    { name: "Collections", href: "/collections" },
    { name: "Products", href: "/products" },
    { name: "Heritage", href: "/heritage" },
    { name: "Wholesale", href: "/wholesale" },
    { name: "Press", href: "/press" },
];

export function Header() {
    const { openCart, itemCount } = useCart();
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            // PRD Section 2: backdrop-blur effect at scroll position > 80px
            setIsScrolled(window.scrollY > 80);
        };

        window.addEventListener("scroll", handleScroll);
        handleScroll(); // Check initial scroll

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Determine sticky styling based on scroll position
    const headerClasses = `sticky top-0 left-0 right-0 z-40 transition-all duration-300 border-b border-transparent ${isScrolled
        ? "bg-[var(--color-charcoal)]/90 backdrop-blur-md border-[var(--color-cream)]/10 shadow-sm text-[var(--color-cream)]"
        : "bg-transparent text-[var(--color-ink)]"
        }`;

    return (
        <header className={headerClasses}>
            <div className="mx-auto max-w-[var(--container-wide)] px-4 sm:px-6 lg:px-8 h-[64px] lg:h-[80px] flex items-center justify-between">

                {/* Left: Logo */}
                <div className="flex-shrink-0 flex items-center">
                    <Link href="/" className="flex items-center gap-2 group transition-opacity hover:opacity-80">
                        {/* PRD Logo placeholder, replace with SVG */}
                        <Sparkle size={28} weight="thin" className={isScrolled ? "text-[var(--color-amber-light)]" : "text-[var(--color-amber-dark)]"} />
                        <span className={`font-display font-semibold tracking-widest uppercase text-xl ${isScrolled ? 'text-[var(--color-cream)]' : 'text-[var(--color-ink)]'}`}>
                            Nemat
                        </span>
                    </Link>
                </div>

                {/* Center: Desktop Navigation */}
                <div className="hidden lg:flex flex-1 justify-center">
                    <NavigationMenu>
                        <NavigationMenuList className="gap-2">
                            {MAIN_LINKS.map((link) => (
                                <NavigationMenuItem key={link.name}>
                                    {link.name === "Collections" || link.name === "Products" ? (
                                        <>
                                            <NavigationMenuTrigger className={`bg-transparent hover:bg-transparent ${isScrolled ? 'text-[var(--color-cream)] hover:text-white data-[state=open]:text-white' : 'text-[var(--color-ink)] hover:text-black data-[state=open]:text-black'}`}>
                                                {link.name}
                                            </NavigationMenuTrigger>
                                            <NavigationMenuContent>
                                                <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px] bg-[var(--color-surface)] text-[var(--color-ink)]">
                                                    <li className="row-span-3">
                                                        <NavigationMenuLink asChild>
                                                            <Link
                                                                className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-[var(--color-amber-pale)]/50 to-[var(--color-amber-pale)] p-6 no-underline outline-none focus:shadow-md"
                                                                href={link.href}
                                                            >
                                                                <Sparkle className="h-6 w-6 text-[var(--color-amber-dark)]" />
                                                                <div className="mb-2 mt-4 text-lg font-medium font-display">
                                                                    {link.name}
                                                                </div>
                                                                <p className="text-sm leading-tight text-[var(--color-muted)]">
                                                                    Discover our signature blends handcrafted since 1860.
                                                                </p>
                                                            </Link>
                                                        </NavigationMenuLink>
                                                    </li>
                                                    <div className="flex flex-col gap-2">
                                                        <Link href={`${link.href}/perfume-oils`} className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-[var(--color-cream)] hover:text-accent-foreground focus:bg-[var(--color-cream)] focus:text-accent-foreground">
                                                            <div className="text-sm font-medium leading-none">Perfume Oils</div>
                                                            <p className="line-clamp-2 text-xs leading-snug text-[var(--color-muted)] mt-1">Roll-on perfection.</p>
                                                        </Link>
                                                        <Link href={`${link.href}/eau-de-parfum`} className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-[var(--color-cream)] hover:text-accent-foreground focus:bg-[var(--color-cream)] focus:text-accent-foreground">
                                                            <div className="text-sm font-medium leading-none">Eau de Parfum</div>
                                                            <p className="line-clamp-2 text-xs leading-snug text-[var(--color-muted)] mt-1">Signature sprays.</p>
                                                        </Link>
                                                    </div>
                                                </ul>
                                            </NavigationMenuContent>
                                        </>
                                    ) : (
                                        <Link href={link.href} legacyBehavior passHref>
                                            <NavigationMenuLink className={`${navigationMenuTriggerStyle()} bg-transparent hover:bg-transparent ${isScrolled ? 'text-[var(--color-cream)] hover:text-white' : 'text-[var(--color-ink)] hover:text-black'}`}>
                                                {link.name}
                                            </NavigationMenuLink>
                                        </Link>
                                    )}
                                </NavigationMenuItem>
                            ))}
                        </NavigationMenuList>
                    </NavigationMenu>
                </div>

                {/* Right: Icons (Desktop + Mobile) */}
                <div className="flex items-center justify-end gap-4 lg:gap-6">
                    <button aria-label="Search" className="transition-opacity hover:opacity-70">
                        <MagnifyingGlass size={22} weight="thin" />
                    </button>

                    <button aria-label="Account" className="hidden lg:block transition-opacity hover:opacity-70">
                        <User size={22} weight="thin" />
                    </button>

                    <button
                        aria-label={`Cart (${itemCount} items)`}
                        onClick={openCart}
                        className="relative transition-opacity hover:opacity-70"
                    >
                        <ShoppingBag size={22} weight="thin" />
                        {itemCount > 0 && (
                            <span className="absolute -top-1.5 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-[var(--color-amber-dark)] text-[9px] font-bold text-white border border-[var(--color-surface)]">
                                {itemCount}
                            </span>
                        )}
                    </button>

                    {/* Mobile Hamburger Drawer */}
                    <div className="lg:hidden ml-2">
                        <Sheet>
                            <SheetTrigger asChild>
                                <button aria-label="Open mobile menu" className="p-1 transition-opacity hover:opacity-70">
                                    <List size={26} weight="thin" />
                                </button>
                            </SheetTrigger>
                            <SheetContent side="right" className="w-full sm:w-[400px] bg-[var(--color-cream)] border-l border-border p-0 flex flex-col">
                                <SheetHeader className="p-6 border-b border-border/30 sr-only">
                                    <SheetTitle>Navigation Menu</SheetTitle>
                                </SheetHeader>
                                <div className="flex-1 overflow-y-auto py-8 px-6 flex flex-col gap-6">
                                    {MAIN_LINKS.map((link) => (
                                        <div key={link.name} className="border-b border-border/20 pb-4">
                                            <Link
                                                href={link.href}
                                                className="text-2xl font-display text-[var(--color-charcoal)] block"
                                            >
                                                {link.name}
                                            </Link>
                                            {/* Optional accordion can go here for mobile sub-links */}
                                        </div>
                                    ))}
                                </div>
                                <div className="p-6 border-t border-border bg-[var(--color-surface)] flex gap-4 mt-auto">
                                    <Link href="/account" className="flex items-center gap-2 text-sm uppercase tracking-widest text-[var(--color-charcoal)] font-semibold">
                                        <User size={18} /> Account
                                    </Link>
                                </div>
                            </SheetContent>
                        </Sheet>
                    </div>
                </div>

            </div>
        </header>
    );
}
