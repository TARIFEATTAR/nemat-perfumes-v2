import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sparkle } from "@phosphor-icons/react/dist/ssr";

export function HeroSection() {
    return (
        <section className="relative h-screen min-h-[600px] max-h-[900px] w-full bg-[var(--color-charcoal)] overflow-hidden flex items-center justify-center">

            {/* Background Image Setup */}
            <div
                className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat opacity-60"
                style={{
                    backgroundImage: "url('https://cdn.shopify.com/s/files/1/1739/0033/collections/Collection-Banner_Perfume-Oil.jpg?v=1772645518')",
                }}
                aria-hidden="true"
            />

            {/* Gradient Overlay for Text Legibility */}
            <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[var(--color-charcoal)]/90 via-[var(--color-charcoal)]/40 to-transparent" />

            {/* Hero Content */}
            <div className="relative z-10 w-full max-w-[var(--container-wide)] mx-auto px-6 lg:px-12 flex flex-col justify-center items-start pt-[80px]">

                <div className="max-w-xl animate-fade-in-up">
                    {/* Eyebrow */}
                    <div className="flex items-center gap-3 mb-6 opacity-0 animate-[fadeInUp_0.8s_ease-out_0.2s_forwards]">
                        <Sparkle size={16} weight="fill" className="text-[var(--color-amber-light)]" />
                        <span className="text-[11px] font-semibold tracking-[0.15em] text-[var(--color-amber-light)] uppercase">
                            Since 1860 &middot; Union City, California
                        </span>
                    </div>

                    {/* Headline */}
                    <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] leading-[1.1] text-[var(--color-cream)] mb-6 opacity-0 animate-[fadeInUp_0.8s_ease-out_0.4s_forwards]">
                        Six Generations.<br />
                        <span className="italic font-light">One Signature Scent.</span>
                    </h1>

                    {/* Subheadline spacing */}
                    <p className="font-sans text-base md:text-lg text-[var(--color-cream)]/90 max-w-[480px] mb-10 leading-relaxed opacity-0 animate-[fadeInUp_0.8s_ease-out_0.6s_forwards]">
                        The Attarwala family has handcrafted authentic Indian attars for 160 years. Discover the fragrance that was made for you.
                    </p>

                    {/* CTA Group */}
                    <div className="flex flex-col sm:flex-row gap-4 opacity-0 animate-[fadeInUp_0.8s_ease-out_0.8s_forwards]">
                        <Button asChild size="lg" className="bg-[var(--color-amber-dark)] text-white hover:bg-[var(--color-amber-light)] rounded-none px-8 font-semibold tracking-wide uppercase text-xs h-14">
                            <Link href="/quiz">
                                Discover Your Signature Scent
                            </Link>
                        </Button>

                        <Button asChild variant="outline" size="lg" className="border-[var(--color-cream)] text-[var(--color-cream)] bg-transparent hover:bg-[var(--color-cream)]/10 rounded-none px-8 font-semibold tracking-wide uppercase text-xs h-14 backdrop-blur-sm">
                            <Link href="/collections/signature">
                                Shop Heritage Collection
                            </Link>
                        </Button>
                    </div>

                    {/* Trust Badges */}
                    <div className="mt-12 flex items-center gap-6 text-[10px] text-[var(--color-cream)]/70 font-semibold tracking-widest uppercase opacity-0 animate-[fadeInUp_0.8s_ease-out_1s_forwards]">
                        <span>PETA Certified</span>
                        <span className="w-1 h-1 rounded-full bg-[var(--color-amber-dark)]" />
                        <span>160 Years</span>
                        <span className="w-1 h-1 rounded-full bg-[var(--color-amber-dark)]" />
                        <span>Free Shipping $75+</span>
                    </div>
                </div>

            </div>

        </section>
    );
}
