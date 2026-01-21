
"use client";

import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function CtaSection() {
    return (
        <Section className="py-24 bg-primary text-white overflow-hidden relative">
            {/* Background decorative blobs */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

            <div className="relative z-10 text-center max-w-3xl mx-auto px-4">
                <h2 className="text-3xl md:text-5xl font-display font-bold mb-6 text-white leading-tight">
                    Ready for a Spotless Home?
                </h2>
                <p className="text-teal-100 text-lg md:text-xl mb-10 leading-relaxed">
                    Book your first cleaning today and get 20% off. No contracts, just great service.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <Link href="/contact">
                        <Button size="lg" className="bg-white text-teal-900 hover:bg-teal-50 shadow-xl w-full sm:w-auto font-bold">
                            Get Your Free Quote
                        </Button>
                    </Link>
                    <Link href="/services">
                        <Button size="lg" variant="outline" className="border-teal-200 text-teal-50 hover:bg-teal-800 hover:text-white hover:border-transparent w-full sm:w-auto">
                            Explore Services
                        </Button>
                    </Link>
                </div>
            </div>
        </Section>
    );
}
