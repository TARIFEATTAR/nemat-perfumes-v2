import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function HeritageSection() {
    return (
        <section className="bg-[var(--color-charcoal)] text-[var(--color-cream)] pt-24 pb-32">
            <div className="mx-auto max-w-[var(--container-wide)] px-4 sm:px-6 lg:px-8">

                {/* Block A: Image Left / Text Right */}
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20 mb-32">
                    {/* Image */}
                    <div className="w-full lg:w-1/2 relative aspect-square lg:aspect-[4/5] rounded-xl overflow-hidden shadow-2xl">
                        <Image
                            src="https://cdn.shopify.com/s/files/1/1739/0033/collections/Collection-Banner_Perfume-Oil.jpg?v=1772645518"
                            alt="The Attarwala Tradition"
                            fill
                            className="object-cover"
                            sizes="(max-width: 1024px) 100vw, 50vw"
                        />
                    </div>

                    {/* Text */}
                    <div className="w-full lg:w-1/2 flex flex-col items-start max-w-xl">
                        <span className="text-[var(--color-amber-dark)] font-semibold tracking-widest uppercase text-xs mb-4 block">
                            Our Story
                        </span>
                        <h2 className="font-display text-4xl md:text-5xl lg:text-6xl mb-6 leading-tight">
                            A Legacy Measured <br className="hidden md:block" />in Generations
                        </h2>
                        <p className="text-[var(--color-cream)]/80 text-lg leading-relaxed mb-8">
                            In 1860, the Attarwala family began a journey that would span six generations and two continents. What started as traditional Indian attar-making in the ancient deg-bhapka method has grown into a celebrated fragrance house serving customers across the globe — without ever forgetting where it began.
                        </p>

                        {/* Stat Callouts */}
                        <div className="flex flex-wrap gap-8 py-6 border-y border-[var(--color-cream)]/10 w-full mb-8">
                            <div className="flex flex-col gap-1">
                                <span className="font-display text-3xl text-[var(--color-amber-light)]">160</span>
                                <span className="text-xs tracking-wider uppercase text-[var(--color-cream)]/60 font-semibold">Years</span>
                            </div>
                            <div className="w-[1px] bg-[var(--color-cream)]/10" />
                            <div className="flex flex-col gap-1">
                                <span className="font-display text-3xl text-[var(--color-amber-light)]">6</span>
                                <span className="text-xs tracking-wider uppercase text-[var(--color-cream)]/60 font-semibold">Generations</span>
                            </div>
                            <div className="w-[1px] bg-[var(--color-cream)]/10" />
                            <div className="flex flex-col gap-1">
                                <span className="font-display text-3xl text-[var(--color-amber-light)]">50+</span>
                                <span className="text-xs tracking-wider uppercase text-[var(--color-cream)]/60 font-semibold">Signature Scents</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Block B: Text Left / Image Right */}
                <div className="flex flex-col lg:flex-row-reverse items-center gap-12 lg:gap-20">
                    {/* Image */}
                    <div className="w-full lg:w-1/2 relative aspect-square lg:aspect-[4/5] rounded-xl overflow-hidden shadow-2xl">
                        <Image
                            src="https://cdn.shopify.com/s/files/1/1739/0033/collections/Recommendations-emailer-1.jpg?v=1772726701"
                            alt="The Art of Attar"
                            fill
                            className="object-cover"
                            sizes="(max-width: 1024px) 100vw, 50vw"
                        />
                    </div>

                    {/* Text */}
                    <div className="w-full lg:w-1/2 flex flex-col items-start max-w-xl">
                        <h3 className="font-display text-4xl md:text-5xl mb-6">
                            The Art of the Attar
                        </h3>
                        <p className="text-[var(--color-cream)]/80 text-lg leading-relaxed mb-10">
                            Attar-making is not manufacturing. It is an art that requires years of sensory training, an intimate understanding of botanicals, and a patience that modernity rarely permits. Each Nemat fragrance is the result of that patience — and the six generations of Attarwala knowledge embedded in every drop.
                        </p>

                        {/* Block C embedded text logic */}
                        <div className="bg-[var(--color-charcoal)] border border-[var(--color-amber-dark)]/30 rounded-lg p-8 w-full">
                            <h4 className="font-display text-2xl text-[var(--color-amber-pale)] mb-3">
                                Where Tradition Meets Precision
                            </h4>
                            <p className="text-[var(--color-cream)]/70 text-sm leading-relaxed mb-6">
                                We believe the best fragrances are born when ancient wisdom meets modern rigor. Our completely cruelty-free formulations use carefully sourced natural ingredients, tested to the standards our customers — and our family name — demand.
                            </p>
                            <div className="inline-flex items-center gap-2 border border-[var(--color-amber-dark)]/50 px-3 py-1.5 rounded-sm">
                                <span className="text-xs uppercase tracking-widest text-[var(--color-amber-pale)] font-semibold">PETA Certified</span>
                            </div>
                        </div>

                        <Button asChild className="mt-12 bg-transparent border border-[var(--color-amber-dark)] text-[var(--color-amber-light)] hover:bg-[var(--color-amber-dark)] hover:text-white rounded-none px-8 font-semibold tracking-widest uppercase h-14">
                            <Link href="/heritage">
                                Read Our Full Story
                            </Link>
                        </Button>
                    </div>
                </div>

            </div>
        </section>
    );
}
