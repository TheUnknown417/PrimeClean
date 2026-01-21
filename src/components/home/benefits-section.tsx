
"use client";

import { Section } from "@/components/ui/section";
import { UserCheck, Leaf, Clock, ShieldCheck } from "lucide-react";

const benefits = [
    {
        icon: UserCheck,
        title: "Vetted & Trained Staff",
        description: "Every cleaner undergoes a strict background check and rigorous training program.",
    },
    {
        icon: Leaf,
        title: "Eco-Friendly Products",
        description: "Safe for pets and children. We use biodegradable products that actually work.",
    },
    {
        icon: Clock,
        title: "Always On Time",
        description: "We value your time. If we're late, we credit your account. Reliability is our promise.",
    },
    {
        icon: ShieldCheck,
        title: "Satisfaction Guaranteed",
        description: "Not happy? Let us know within 24 hours and we'll re-clean for free.",
    },
];

export function BenefitsSection() {
    return (
        <Section className="py-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="order-2 lg:order-1 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {benefits.map((benefit, index) => (
                        <div key={index} className="flex gap-4 p-6 bg-slate-50 rounded-3xl hover:bg-white hover:shadow-lg hover:shadow-slate-200/50 transition-all duration-300 border border-transparent hover:border-slate-100">
                            <div className="flex-shrink-0">
                                <div className="w-12 h-12 rounded-2xl bg-teal-100 flex items-center justify-center text-teal-700">
                                    <benefit.icon className="w-6 h-6" />
                                </div>
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-900 mb-2">{benefit.title}</h3>
                                <p className="text-sm text-slate-600 leading-relaxed">
                                    {benefit.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="order-1 lg:order-2 px-4 md:px-0 text-center lg:text-left">
                    <div className="inline-block px-3 py-1 bg-teal-50 text-teal-700 rounded-full text-sm font-semibold mb-4">
                        WHY CHOOSE PRIMECLEAN
                    </div>
                    <h2 className="text-3xl md:text-5xl font-display font-bold text-slate-900 mb-6 leading-tight">
                        We Don't Just Clean,<br /> We Care.
                    </h2>
                    <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                        Inviting someone into your home requires trust. That's why we've built our business on transparency, reliability, and outstanding results.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                        <div className="flex flex-col">
                            <span className="text-3xl font-bold text-slate-900">1,500+</span>
                            <span className="text-slate-500 text-sm">Cleans Completed</span>
                        </div>
                        <div className="w-px h-12 bg-slate-200 hidden sm:block" />
                        <div className="flex flex-col">
                            <span className="text-3xl font-bold text-slate-900">4.9/5</span>
                            <span className="text-slate-500 text-sm">Average Rating</span>
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    );
}
