
"use client";

import { Section } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { Home, Briefcase, Sparkles, Truck, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const services = [
    {
        icon: Home,
        title: "Residential Cleaning",
        description: "Recurring cleaning for busy homes. We handle the dust and grime.",
        image: "/images/service_residential_1768838673922.png",
    },
    {
        icon: Briefcase,
        title: "Office Cleaning",
        description: "Reliable commercial cleaning that keeps your workspace professional.",
        image: "/images/service_office_1768838696436.png",
    },
    {
        icon: Sparkles,
        title: "Deep Cleaning",
        description: "A thorough top-to-bottom clean. Perfect for a fresh start.",
        image: "/images/service_deep_1768838727947.png",
    },
    {
        icon: Truck,
        title: "Move In / Move Out",
        description: "Ensure you get your deposit back or move into a sanitized home.",
        image: "/images/service_move_1768838746849.png",
    },
];

export function ServicesSection() {
    return (
        <Section>
            <div className="text-center mb-16 px-4">
                <h2 className="text-3xl md:text-5xl font-display font-bold text-slate-900 mb-6">
                    Our Cleaning Services
                </h2>
                <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                    Tailored cleaning solutions for every need. Visualizing the perfection we bring to your space.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {services.map((service, index) => (
                    <Card key={index} className="group overflow-hidden border-none shadow-lg hover:shadow-xl transition-all duration-300">
                        <div className="relative h-64 md:h-80 w-full overflow-hidden">
                            <Image
                                src={service.image}
                                alt={service.title}
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                            <div className="absolute bottom-6 left-6 text-white">
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="p-2 bg-white/20 backdrop-blur-md rounded-lg">
                                        <service.icon className="w-5 h-5 text-white" />
                                    </div>
                                    <h3 className="text-2xl font-bold">{service.title}</h3>
                                </div>
                            </div>
                        </div>

                        <div className="p-8 bg-white flex flex-col items-start gap-4">
                            <p className="text-slate-600 text-base leading-relaxed">
                                {service.description}
                            </p>
                            <Link href="/services">
                                <Button variant="ghost" className="p-0 h-auto hover:bg-transparent text-primary hover:text-teal-800 font-semibold group/btn">
                                    See Details <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                                </Button>
                            </Link>
                        </div>
                    </Card>
                ))}
            </div>
        </Section>
    );
}
