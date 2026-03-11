"use client";

import { useState, useEffect } from "react";
import { X } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "framer-motion";

const ANNOUNCEMENTS = [
    "Free shipping on orders over $75 · Use code WELCOME10 for 10% off your first order",
    "PETA Certified · Cruelty-Free · Natural Ingredients",
    "160 Years of Artisan Perfumery · Family-Owned Since 1860",
];

export function AnnouncementBar() {
    const [isVisible, setIsVisible] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        // Check localStorage for dismissal
        const dismissedAt = localStorage.getItem("nemat_announcement_dismissed");
        if (dismissedAt) {
            const isExpired = Date.now() - Number(dismissedAt) > 24 * 60 * 60 * 1000;
            if (!isExpired) return; // Keep hidden if dismissed within 24h
        }

        setTimeout(() => setIsVisible(true), 0);

        const intervalId = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
        }, 3000);

        return () => clearInterval(intervalId);
    }, []);

    const handleDismiss = () => {
        setIsVisible(false);
        localStorage.setItem("nemat_announcement_dismissed", Date.now().toString());
    };

    if (!isVisible) return null;

    return (
        <div className="relative flex h-[40px] items-center justify-center bg-[var(--color-charcoal)] px-4 text-center text-sm text-[var(--color-cream)] z-50">
            <div className="w-full max-w-[var(--container-max)] overflow-hidden relative h-full flex items-center justify-center">
                <AnimatePresence mode="wait">
                    <motion.p
                        key={currentIndex}
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        transition={{ duration: 0.3 }}
                        className="absolute tracking-wide text-xs sm:text-sm"
                    >
                        {ANNOUNCEMENTS[currentIndex]}
                    </motion.p>
                </AnimatePresence>
            </div>

            <button
                onClick={handleDismiss}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-[var(--color-cream)]/70 hover:text-[var(--color-cream)] transition-colors"
                aria-label="Dismiss announcement"
            >
                <X size={16} weight="regular" />
            </button>
        </div>
    );
}
