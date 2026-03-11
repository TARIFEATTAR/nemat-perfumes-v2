import Link from "next/link";
import Image from "next/image";

const COLLECTIONS = [
    {
        title: "Perfume Oils",
        subtitle: "From $4.99 · 50+ Scents",
        image: "https://cdn.shopify.com/s/files/1/1739/0033/collections/Recommendations-emailer-1.jpg?v=1772726701",
        link: "/collections/perfume-oils"
    },
    {
        title: "Travel Sprays",
        subtitle: "9ml · Perfect for gifting",
        image: "https://cdn.shopify.com/s/files/1/1739/0033/collections/10mlBlack_2_grande_7196caae-b702-4c9e-8412-02cc7f78542d.jpg?v=1772647368",
        link: "/collections/travel-sprays"
    },
    {
        title: "Eau de Parfum",
        subtitle: "50ml · Signature sprays",
        image: "https://cdn.shopify.com/s/files/1/1739/0033/collections/Nemat_2.jpg?v=1772646378",
        link: "/collections/eau-de-parfum"
    },
    {
        title: "Discovery Kits",
        subtitle: "From $15 · Find your scent",
        image: "https://cdn.shopify.com/s/files/1/1739/0033/collections/2631733_03.png?v=1772652661",
        link: "/collections/discovery-kits"
    }
];

export function CollectionsGrid() {
    return (
        <section className="py-24 bg-[var(--color-cream)]">
            <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">

                {/* Section Header */}
                <div className="text-center mb-16">
                    <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-[var(--color-charcoal)]">
                        Our Collections
                    </h2>
                </div>

                {/* Collections Grid - 2x2 Desktop, Horizontal Scroll Mobile */}
                <div className="flex overflow-x-auto md:grid md:grid-cols-2 gap-4 md:gap-6 pb-8 md:pb-0 snap-x snap-mandatory hide-scrollbar">
                    {COLLECTIONS.map((item, index) => (
                        <Link
                            key={item.title}
                            href={item.link}
                            className="group relative w-[85vw] md:w-auto flex-shrink-0 snap-center aspect-[4/5] overflow-hidden rounded-xl block bg-[var(--color-charcoal)]"
                        >
                            {/* Image with zoom effect */}
                            <div className="absolute inset-0 z-0">
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    className="object-cover object-center transition-transform duration-[1.5s] ease-out group-hover:scale-105 opacity-80 group-hover:opacity-100"
                                    sizes="(max-width: 768px) 85vw, 50vw"
                                    priority={index < 2}
                                />
                            </div>

                            {/* Gradient overlay for text legibility */}
                            <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-60" />

                            {/* Content overlay */}
                            <div className="absolute inset-0 z-20 p-8 md:p-12 flex flex-col justify-end items-center text-center">
                                <h3 className="font-display text-3xl md:text-4xl text-[var(--color-cream)] mb-2 group-hover:-translate-y-2 transition-transform duration-300">
                                    {item.title}
                                </h3>
                                <p className="text-sm font-semibold tracking-widest uppercase text-[var(--color-amber-pale)] mb-6 group-hover:-translate-y-2 transition-transform duration-300 opacity-90">
                                    {item.subtitle}
                                </p>

                                {/* Shop Now CTA - Slides up on hover */}
                                <span className="inline-flex items-center gap-2 text-[var(--color-cream)] font-semibold tracking-wider uppercase text-sm opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                                    Shop Now <span className="text-[var(--color-amber-light)]">→</span>
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>

            </div>
        </section>
    );
}
