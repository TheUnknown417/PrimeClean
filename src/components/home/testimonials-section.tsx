
"use client";

import { Section } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
    {
        name: "Sarah Jenkins",
        role: "Homeowner",
        content: "I've tried several cleaning services in the area, but PrimeClean is by far the best. The team was professional, thorough, and left my house smelling amazing.",
        rating: 5,
    },
    {
        name: "Michael Ross",
        role: "Office Manager",
        content: "Reliability was our biggest issue with previous cleaners. PrimeClean hasn't missed a day in 6 months. Our office has never looked better.",
        rating: 5,
    },
    {
        name: "Emily Chen",
        role: "Studio Apartment",
        content: "Booking was super easy, and the price was very reasonable for the quality of work. I love coming home to a clean apartment!",
        rating: 5,
    },
];

export function TestimonialsSection() {
    return (
        <Section background="muted">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-4">
                    What Our Clients Say
                </h2>
                <p className="text-slate-600 max-w-2xl mx-auto">
                    Don't just take our word for it. See why our customers rate us 5 stars.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
                {testimonials.map((testimonial, index) => (
                    <Card key={index} className="p-8 border-none shadow-md">
                        <div className="flex gap-1 mb-4 text-amber-400">
                            {[...Array(testimonial.rating)].map((_, i) => (
                                <Star key={i} className="w-4 h-4 fill-current" />
                            ))}
                        </div>
                        <p className="text-slate-600 italic mb-6 leading-relaxed">
                            "{testimonial.content}"
                        </p>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 font-bold text-sm">
                                {testimonial.name.charAt(0)}
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-900 text-sm">{testimonial.name}</h4>
                                <p className="text-slate-400 text-xs uppercase tracking-wide">{testimonial.role}</p>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </Section>
    );
}
