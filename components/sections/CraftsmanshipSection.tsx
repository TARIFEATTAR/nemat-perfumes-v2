import Link from "next/link";
import { Button } from "@/components/ui/button";

export function CraftsmanshipSection() {
    return (
        <section className="relative h-[70vh] min-h-[500px] w-full bg-[var(--color-charcoal)] overflow-hidden flex items-center justify-center">

            {/* Background Image Setup */}
            <div
                className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: "url('https://cdn.shopify.com/s/files/1/1739/0033/collections/Collection-Banner_Perfume-Oil.jpg?v=1772645518')",
                }}
                aria-hidden="true"
            />

            {/* Dark Overlay (rgba(28,21,16,0.7) closely maps to charcoal/70) */}
            <div className="absolute inset-0 bg-[var(--color-charcoal)]/70" />

            {/* Hero Content */}
            <div className="relative z-10 w-full max-w-[680px] mx-auto px-6 text-center flex flex-col items-center">

                {/* Eyebrow */}
                <span className="text-[var(--color-amber-light)] font-semibold tracking-[0.15em] text-xs uppercase mb-4">
                    The Attarwala Method
                </span>

                {/* Headline */}
                <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-[var(--color-cream)] mb-6">
                    Crafted the Way It Has Always Been Done
                </h2>

                {/* Body */}
                <p className="font-sans text-base md:text-lg text-[var(--color-cream)]/90 mb-8 leading-relaxed">
                    Through the ancient deg-bhapka distillation process, we capture the pure essence of nature&apos;s finest botanicals. A painstaking art form where time, pressure, and temperature must align perfectly.
                </p>

                {/* Pull Quote */}
                <p className="font-display italic text-[var(--color-amber-pale)] text-2xl md:text-3xl mb-12">
                    &quot;Each drop carries the wisdom of six generations.&quot;
                </p>

                {/* CTA Group */}
                <Button asChild className="bg-transparent border border-[var(--color-cream)] text-[var(--color-cream)] hover:bg-[var(--color-cream)] hover:text-[var(--color-charcoal)] rounded-none px-10 font-semibold tracking-widest uppercase h-14 transition-colors">
                    <Link href="/heritage#process">
                        Discover the Process
                    </Link>
                </Button>

            </div>

        </section>
    );
}
