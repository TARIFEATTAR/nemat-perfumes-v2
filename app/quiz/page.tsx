import { QuizFlow } from "@/components/quiz/QuizFlow";

export const metadata = {
    title: "Fragrance Finder | Nemat Perfumes",
    description: "Discover your perfect signature scent with our personalized fragrance finder quiz.",
};

export default function QuizPage() {
    return (
        <div className="bg-[var(--color-surface)] min-h-screen py-16 md:py-24">
            <div className="mx-auto max-w-[var(--container-wide)] px-4 sm:px-6 lg:px-8">

                {/* Header Hero */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[var(--color-charcoal)] mb-6">
                        Find Your Signature Scent
                    </h1>
                    <p className="font-sans text-lg text-[var(--color-ink)] relaxed">
                        Answer a few questions about your aura and lifestyle, and our Master Perfumers will match you with a legacy scent crafted over generations.
                    </p>
                </div>

                {/* Quiz Container */}
                <div className="bg-white rounded-xl shadow-sm p-6 sm:p-12 mb-20 max-w-4xl mx-auto border border-[var(--color-sand)]">
                    <QuizFlow />
                </div>

            </div>
        </div>
    );
}
