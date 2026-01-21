
"use client";

import { Section } from "@/components/ui/section";
import { CalendarCheck, Sparkles, Coffee } from "lucide-react";

const steps = [
    {
        icon: CalendarCheck,
        title: "1. Book Online",
        description: "Select your service and preferred time in just 60 seconds. Our secure booking system makes it easy.",
    },
    {
        icon: Sparkles,
        title: "2. We Clean",
        description: "Our fully vetting and trained professionals arrive on time and make your home sparkle.",
    },
    {
        icon: Coffee,
        title: "3. You Relax",
        description: "Enjoy your free time and a spotless home. We handle the mess so you don't have to.",
    },
];

export function ProcessSection() {
    return (
        <Section background="muted">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-4">
                    How It Works
                </h2>
                <p className="text-slate-600 max-w-2xl mx-auto">
                    Getting a clean home shouldn't be complicated. We've simplified the process to just three steps.
                </p>
            </div>

            <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8 text-center px-4">
                {/* Connecting Line (Hidden on mobile) */}
                <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-slate-200 -z-10" />

                {steps.map((step, index) => (
                    <div key={index} className="flex flex-col items-center group">
                        <div className="w-24 h-24 bg-white rounded-full border border-slate-200 flex items-center justify-center mb-6 shadow-sm group-hover:scale-105 transition-transform duration-300">
                            <step.icon className="w-10 h-10 text-primary" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
                        <p className="text-slate-600 leading-relaxed max-w-xs mx-auto">
                            {step.description}
                        </p>
                    </div>
                ))}
            </div>
        </Section>
    );
}
