"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Sparkle, X } from "@phosphor-icons/react";
import { useGrace } from "@/components/grace/GraceProvider";

export function GraceWidget() {
    const { productContext, isOpen, setIsOpen } = useGrace();

    return (
        <>
            {/* Floating trigger button */}
            <button
                onClick={() => setIsOpen(true)}
                className="fixed bottom-6 right-6 z-[100] flex items-center gap-2 rounded-full bg-[var(--color-amber-dark)] px-4 py-3 text-white shadow-xl hover:bg-[var(--color-amber-light)] transition-colors"
                aria-label="Chat with Grace, our AI fragrance advisor"
            >
                <span className="font-sans text-sm font-semibold tracking-wider uppercase">Ask Grace</span>
                <Sparkle size={20} weight="fill" />
            </button>

            {/* Grace chat panel */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 0.5 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-[110] bg-black"
                            onClick={() => setIsOpen(false)}
                        />

                        {/* Chat slide-over */}
                        <motion.aside
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ type: "spring", damping: 30, stiffness: 300 }}
                            className="fixed bottom-0 right-0 top-0 z-[120] w-full max-w-md bg-[var(--color-charcoal)] shadow-2xl flex flex-col"
                            aria-label="Grace AI Fragrance Advisor"
                        >
                            {/* Header */}
                            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-[var(--color-amber-dark)]/20 flex items-center justify-center">
                                        <Sparkle size={24} className="text-[var(--color-amber-dark)]" />
                                    </div>
                                    <div>
                                        <h2 className="font-display text-2xl text-[var(--color-cream)]">Grace</h2>
                                        <p className="font-sans text-xs text-white/60 uppercase tracking-widest font-semibold mt-0.5">Fragrance Advisor</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="text-white/60 hover:text-white transition-colors p-2"
                                    aria-label="Close Grace chat"
                                >
                                    <X size={24} />
                                </button>
                            </div>

                            {/* Grace iframe embed placeholder (normally loads actual AI chat UI) */}
                            <div className="flex-1 relative bg-[var(--color-surface)] flex flex-col items-center justify-center">
                                {/* Visual mock of iframe loading success */}
                                <div className="text-center p-8">
                                    <Sparkle size={48} className="mx-auto text-[var(--color-amber-dark)] mb-4" />
                                    <h3 className="font-display text-2xl text-[var(--color-charcoal)] mb-2">Hello! I&apos;m Grace.</h3>
                                    <p className="text-[var(--color-ink)] text-sm mb-4">
                                        I can help you find your perfect fragrance, learn about our ingredients, or answer questions about your order.
                                    </p>
                                    {productContext && (
                                        <div className="mt-6 p-4 bg-[var(--color-cream)] border border-[var(--color-sand)] rounded-lg text-left">
                                            <span className="block text-xs uppercase tracking-widest text-[var(--color-muted)] font-semibold mb-1">Context Passed:</span>
                                            <strong className="text-[var(--color-charcoal)]">{productContext.title}</strong>
                                            <p className="text-sm text-[var(--color-ink)] mt-1">{productContext.notes}</p>
                                        </div>
                                    )}
                                    {/* Real implementation would use: */}
                                    {/* <iframe src={buildGraceUrl()} className="absolute inset-0 h-full w-full border-0" onLoad={() => setIsLoaded(true)} title="Grace - Nemat Fragrance Advisor" allow="microphone" sandbox="allow-scripts allow-same-origin allow-forms allow-popups" /> */}
                                </div>
                            </div>
                        </motion.aside>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
