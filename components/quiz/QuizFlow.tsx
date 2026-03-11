"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Sparkle, ArrowLeft } from "@phosphor-icons/react";
import Link from "next/link";

type Question = {
    id: string;
    title: string;
    subtitle: string;
    options: { label: string; value: string; icon?: React.ReactNode }[];
};

const QUIZ_QUESTIONS: Question[] = [
    {
        id: "vibe",
        title: "How do you want to feel?",
        subtitle: "Select the mood that best captures your desired aura.",
        options: [
            { label: "Relaxed & Grounded", value: "grounded" },
            { label: "Bold & Confident", value: "bold" },
            { label: "Fresh & Energized", value: "fresh" },
            { label: "Romantic & Soft", value: "romantic" },
        ],
    },
    {
        id: "environment",
        title: "Where are you wearing this?",
        subtitle: "Fragrances adapt to your surroundings.",
        options: [
            { label: "Everyday Office", value: "office" },
            { label: "Evening Out", value: "evening" },
            { label: "Cozy at Home", value: "home" },
            { label: "Vacation / Travel", value: "travel" },
        ],
    },
    {
        id: "scent",
        title: "Which scent notes draw you in?",
        subtitle: "Don't overthink it, just go with your instinct.",
        options: [
            { label: "Vanilla, Amber, Caramel", value: "amber" },
            { label: "Sandalwood, Cedar, Earth", value: "woody" },
            { label: "Jasmine, Rose, Gardenia", value: "floral" },
            { label: "Musk, Clean Linen", value: "musk" },
        ],
    },
];

export function QuizFlow() {
    const [currentStep, setCurrentStep] = useState(0);
    const [answers, setAnswers] = useState<Record<string, string>>({});
    const [isComputing, setIsComputing] = useState(false);
    const [resultReady, setResultReady] = useState(false);

    // Derive top scent family purely from question #3 for mock simplicity
    const topScentFamily = answers["scent"] || "amber";

    const handleSelect = (questionId: string, value: string) => {
        setAnswers((prev) => ({ ...prev, [questionId]: value }));

        if (currentStep < QUIZ_QUESTIONS.length - 1) {
            setTimeout(() => setCurrentStep((prev) => prev + 1), 300); // Small delay for visual click feedback
        } else {
            // Finished
            setIsComputing(true);
            setTimeout(() => {
                setIsComputing(false);
                setResultReady(true);
            }, 2500); // 2.5s dramatic loading
        }
    };

    const handleBack = () => {
        if (currentStep > 0) {
            setCurrentStep((prev) => prev - 1);
        }
    };

    if (resultReady) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="max-w-2xl mx-auto text-center"
            >
                <div className="w-16 h-16 mx-auto mb-6 bg-[var(--color-amber-dark)] rounded-full flex items-center justify-center text-white">
                    <Sparkle size={32} weight="fill" />
                </div>
                <h2 className="font-display text-4xl text-[var(--color-charcoal)] mb-4">Your Signature Scent Awaits</h2>
                <p className="text-[var(--color-ink)] mb-10 text-lg">
                    Based on your aura, we&apos;ve matched you with our exquisite <strong>{topScentFamily.charAt(0).toUpperCase() + topScentFamily.slice(1)}</strong> collection.
                </p>

                <Link
                    href={`/collections/all?scentFamily=${topScentFamily}`}
                    className="inline-flex items-center justify-center gap-2 bg-[var(--color-charcoal)] text-white px-8 py-4 uppercase tracking-widest text-sm font-semibold hover:bg-[var(--color-amber-dark)] transition-colors rounded-none"
                >
                    View Your Matches
                    <ArrowRight size={18} />
                </Link>
            </motion.div>
        );
    }

    if (isComputing) {
        return (
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="max-w-2xl mx-auto text-center flex flex-col items-center justify-center min-h-[40vh]"
            >
                <div className="w-12 h-12 border-4 border-[var(--color-amber-dark)] border-t-transparent rounded-full animate-spin mb-6" />
                <h3 className="font-display text-2xl text-[var(--color-charcoal)]">Analyzing your aura...</h3>
                <p className="text-[var(--color-muted)] mt-2">Finding the perfect fragrance matches</p>
            </motion.div>
        );
    }

    const question = QUIZ_QUESTIONS[currentStep];

    return (
        <div className="max-w-2xl mx-auto relative min-h-[50vh] flex flex-col">
            {/* Progress Bar */}
            <div className="w-full bg-[var(--color-sand)] h-1 mb-12">
                <motion.div
                    className="h-full bg-[var(--color-amber-dark)]"
                    initial={{ width: 0 }}
                    animate={{ width: `${((currentStep) / QUIZ_QUESTIONS.length) * 100}%` }}
                    transition={{ duration: 0.4 }}
                />
            </div>

            {currentStep > 0 && (
                <button
                    onClick={handleBack}
                    className="absolute -top-4 left-0 text-[var(--color-muted)] hover:text-[var(--color-charcoal)] transition-colors flex items-center gap-2 text-sm uppercase tracking-wider font-semibold"
                >
                    <ArrowLeft size={16} />
                    Back
                </button>
            )}

            <div className="flex-1 flex flex-col justify-center">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentStep}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                        className="w-full"
                    >
                        <h2 className="font-display text-3xl md:text-5xl text-[var(--color-charcoal)] mb-4 text-center">
                            {question.title}
                        </h2>
                        <p className="text-center text-[var(--color-ink)] mb-10">{question.subtitle}</p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {question.options.map((option) => {
                                const isSelected = answers[question.id] === option.value;
                                return (
                                    <button
                                        key={option.value}
                                        onClick={() => handleSelect(question.id, option.value)}
                                        className={`p-6 border transition-all text-left flex flex-col items-center text-center justify-center gap-2 group
                      ${isSelected
                                                ? "border-[var(--color-amber-dark)] bg-[var(--color-cream)] shadow-md"
                                                : "border-[var(--color-sand)] hover:border-[var(--color-amber-dark)] hover:shadow-sm"
                                            }
                    `}
                                    >
                                        <span className={`font-sans font-medium ${isSelected ? "text-[var(--color-charcoal)]" : "text-[var(--color-ink)]"}`}>
                                            {option.label}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
}
