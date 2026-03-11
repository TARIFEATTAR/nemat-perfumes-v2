"use client";

import Link from "next/link";
import { Sparkle, InstagramLogo, FacebookLogo, XLogo, TiktokLogo, PinterestLogo } from "@phosphor-icons/react";

const SHOP_LINKS = [
    { name: "Perfume Oils", href: "/products/perfume-oils" },
    { name: "Travel Sprays", href: "/products/travel-sprays" },
    { name: "Eau de Parfum", href: "/products/eau-de-parfum" },
    { name: "Discovery Kits", href: "/products/discovery-kits" },
    { name: "Gift Cards", href: "/products/gift-cards" },
    { name: "Wholesale", href: "/wholesale" },
];

const COMPANY_LINKS = [
    { name: "Our Heritage", href: "/heritage" },
    { name: "Press", href: "/press" },
    { name: "Sustainability", href: "/sustainability" },
    { name: "Store Locator", href: "/store-locator" },
    { name: "Blog", href: "/blog" },
];

const HELP_LINKS = [
    { name: "Shipping Policy", href: "/legal/shipping" },
    { name: "Returns", href: "/legal/returns" },
    { name: "FAQ", href: "/faq" },
    { name: "Contact Us", href: "/contact" },
    { name: "Privacy Policy", href: "/legal/privacy" },
    { name: "Terms of Service", href: "/legal/terms" },
];

export function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-[var(--color-charcoal)] text-[var(--color-cream)] pt-16 pb-8 border-t border-[var(--color-charcoal)]">
            <div className="mx-auto max-w-[var(--container-wide)] px-4 sm:px-6 lg:px-8">

                {/* Top Section: 4-Column Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">

                    {/* Column 1: Brand */}
                    <div className="flex flex-col items-start gap-6">
                        <Link href="/" className="flex items-center gap-2 group transition-opacity hover:opacity-80">
                            <Sparkle size={32} weight="thin" className="text-[var(--color-amber-light)]" />
                            <span className="font-display font-semibold tracking-widest uppercase text-2xl text-[var(--color-cream)]">
                                Nemat
                            </span>
                        </Link>

                        <div className="space-y-4 text-sm text-[var(--color-cream)]/80">
                            <p className="font-display italic text-base text-[var(--color-amber-pale)] tracking-wide">
                                Artisan Fragrance Since 1860
                            </p>
                            <address className="not-italic">
                                Union City, CA
                            </address>
                            <p>
                                <a href="tel:18009363628" className="hover:text-[var(--color-amber-light)] transition-colors">
                                    1-800-936-3628
                                </a>
                            </p>

                            {/* PETA Badge Placeholder */}
                            <div className="inline-flex items-center gap-2 border border-[var(--color-amber-dark)]/50 px-3 py-1.5 rounded-sm mt-4">
                                <span className="text-xs uppercase tracking-widest text-[var(--color-amber-pale)] font-semibold">PETA Certified</span>
                            </div>
                        </div>
                    </div>

                    {/* Column 2: Shop */}
                    <div>
                        <h3 className="text-sm font-semibold tracking-widest uppercase text-[var(--color-amber-dark)] mb-6">
                            Shop
                        </h3>
                        <ul className="space-y-3">
                            {SHOP_LINKS.map((link) => (
                                <li key={link.name}>
                                    <Link href={link.href} className="text-sm text-[var(--color-cream)]/70 hover:text-[var(--color-cream)] transition-colors">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: Company */}
                    <div>
                        <h3 className="text-sm font-semibold tracking-widest uppercase text-[var(--color-amber-dark)] mb-6">
                            Company
                        </h3>
                        <ul className="space-y-3">
                            {COMPANY_LINKS.map((link) => (
                                <li key={link.name}>
                                    <Link href={link.href} className="text-sm text-[var(--color-cream)]/70 hover:text-[var(--color-cream)] transition-colors">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 4: Help */}
                    <div>
                        <h3 className="text-sm font-semibold tracking-widest uppercase text-[var(--color-amber-dark)] mb-6">
                            Help
                        </h3>
                        <ul className="space-y-3">
                            {HELP_LINKS.map((link) => (
                                <li key={link.name}>
                                    <Link href={link.href} className="text-sm text-[var(--color-cream)]/70 hover:text-[var(--color-cream)] transition-colors">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                </div>

                {/* Bottom Section: Social, Copyright, Payment */}
                <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-6 border-t border-[var(--color-cream)]/10">

                    {/* Social Icons */}
                    <div className="flex items-center gap-4">
                        <a href="https://instagram.com/nematperfumes" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-[var(--color-cream)]/60 hover:text-[var(--color-cream)] transition-colors p-1">
                            <InstagramLogo size={20} weight="light" />
                        </a>
                        <a href="https://facebook.com/nematperfumes" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-[var(--color-cream)]/60 hover:text-[var(--color-cream)] transition-colors p-1">
                            <FacebookLogo size={20} weight="light" />
                        </a>
                        <a href="https://twitter.com/nematperfumes" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)" className="text-[var(--color-cream)]/60 hover:text-[var(--color-cream)] transition-colors p-1">
                            <XLogo size={20} weight="light" />
                        </a>
                        <a href="https://tiktok.com/@nematperfumes" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="text-[var(--color-cream)]/60 hover:text-[var(--color-cream)] transition-colors p-1">
                            <TiktokLogo size={20} weight="light" />
                        </a>
                        <a href="https://pinterest.com/nematperfumes" target="_blank" rel="noopener noreferrer" aria-label="Pinterest" className="text-[var(--color-cream)]/60 hover:text-[var(--color-cream)] transition-colors p-1">
                            <PinterestLogo size={20} weight="light" />
                        </a>
                    </div>

                    <div className="text-xs text-[var(--color-cream)]/50 text-center">
                        &copy; {currentYear} Nemat Perfumes. All Rights Reserved.
                    </div>

                    {/* Payment & Currency Selector Placeholder */}
                    <div className="flex items-center gap-4 text-xs text-[var(--color-cream)]/40">
                        <div className="border border-[var(--color-cream)]/20 px-2 py-1 rounded bg-transparent text-[var(--color-cream)]/70">
                            USD $
                        </div>
                        <div className="flex gap-2">
                            <span>Visa</span>
                            <span>MC</span>
                            <span>Amex</span>
                            <span>Apple Pay</span>
                        </div>
                    </div>

                </div>

            </div>
        </footer>
    );
}
