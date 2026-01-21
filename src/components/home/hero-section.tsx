
"use client";

import { Button } from "@/components/ui/button";
import { CheckCircle, ArrowRight, Star } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

export function HeroSection() {
    return (
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
            {/* Background Image - Photorealistic & Immersive */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/images/hero_luxury_living_1768838653158.png"
                    alt="Pristine luxury living room with natural light"
                    fill
                    className="object-cover"
                    priority
                    quality={90}
                />
                {/* Soft Gradient Overlay for Text Readability - "Stitch" vibe (Teal tint) */}
                <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-slate-900/60 to-transparent md:from-slate-900/70 md:to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-transparent to-transparent" />
            </div>

            <div className="relative z-10 container mx-auto px-4 md:px-6 flex flex-col items-start text-left max-w-6xl">

                {/* Headline */}
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-white tracking-tight leading-[1] mb-8 max-w-4xl drop-shadow-sm"
                >
                    Experience the <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-200 to-cyan-200">Luxury of Clean.</span>
                </motion.h1>

                {/* Subheadline */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="text-lg md:text-2xl text-slate-100 max-w-2xl mb-12 leading-relaxed font-light"
                >
                    Immaculate homes. Pristine offices. Peace of mind. <br className="hidden md:block" />
                    We transform chaos into calm with hospital-grade hygiene standards.
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
                >
                    <Button size="lg" className="h-14 px-10 text-lg bg-teal-500 hover:bg-teal-400 text-white border-none shadow-xl shadow-teal-900/20">
                        Get a Free Quote
                    </Button>
                    <Button size="lg" variant="outline" className="h-14 px-10 text-lg border-white/30 text-white hover:bg-white/10 hover:text-white backdrop-blur-sm">
                        View Stats
                    </Button>
                </motion.div>

                {/* Features List (Trust Indicators) */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="flex flex-wrap gap-x-8 gap-y-4 mt-16 text-sm font-medium text-slate-300"
                >
                    <div className="flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-teal-400" />
                        <span>Fully Insured & Bonded</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-teal-400" />
                        <span>Eco-Friendly Products</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-teal-400" />
                        <span>100% Satisfaction Guarantee</span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
