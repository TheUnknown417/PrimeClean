
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Section } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { Check, Users, Heart, Shield } from "lucide-react";
import Image from "next/image";
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'About Us | PrimeClean',
    description: 'Learn about our mission to provide the most reliable and eco-friendly cleaning services in the area.',
};

const values = [
    {
        icon: Shield,
        title: "Trust & Safety First",
        description: "We treat your home with the same respect as our own. All staff are background-checked and insured."
    },
    {
        icon: Heart,
        title: "Eco-Friendly Cleaning",
        description: "We use products that are safe for your family, pets, and the planet, without compromising on power."
    },
    {
        icon: Users,
        title: "Community Focused",
        description: "We are a locally owned business, hiring locally and supporting our community."
    },
];

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            {/* Hero */}
            <Section background="muted" className="pt-40 pb-20 text-center">
                <h1 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6">
                    More Than Just A Cleaning Service
                </h1>
                <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
                    PrimeClean was founded with a simple mission: to provide a cleaning service that is as reliable as it is effective. We give you back the luxury of time.
                </p>
            </Section>

            {/* Story Section */}
            <Section>
                <div className="flex flex-col lg:flex-row gap-16 items-center">
                    <div className="w-full lg:w-1/2">
                        <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                            <Image
                                src="/images/team_smiling_1768838763538.png"
                                alt="Our professional cleaning team"
                                fill
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-tr from-teal-900/40 to-transparent" />
                            <div className="absolute bottom-8 left-8 right-8 p-6 bg-white/95 backdrop-blur-md rounded-2xl shadow-lg border border-white/50">
                                <p className="font-display font-bold text-slate-900 text-lg mb-1">Our Promise</p>
                                <p className="text-slate-600 text-sm">"We don't leave until it sparkles."</p>
                            </div>
                        </div>
                    </div>

                    <div className="w-full lg:w-1/2">
                        <h2 className="text-3xl font-display font-bold text-slate-900 mb-6">Our Story</h2>
                        <div className="space-y-4 text-lg text-slate-600 leading-relaxed">
                            <p>
                                It started with a realization: finding a reliable cleaner was harder than it should be. Missed appointments, lackluster results, and confusing pricing were the norm.
                            </p>
                            <p>
                                We set out to change that. PrimeClean brings professionalism to the cleaning industry. We believe in fair wages for our staff, transparent pricing for our clients, and a job well done, every single time.
                            </p>
                            <p>
                                Today, we serve hundreds of homes and offices, always staying true to our core values of integrity and excellence.
                            </p>
                        </div>
                    </div>
                </div>
            </Section>

            {/* Values Grid */}
            <Section background="muted">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-display font-bold text-slate-900 mb-4">Our Core Values</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {values.map((value, index) => (
                        <Card key={index} className="p-8 text-center border-none shadow-md hover:-translate-y-1 transition-transform">
                            <div className="w-16 h-16 mx-auto bg-teal-50 rounded-full flex items-center justify-center text-primary mb-6">
                                <value.icon className="w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">{value.title}</h3>
                            <p className="text-slate-600 leading-relaxed">{value.description}</p>
                        </Card>
                    ))}
                </div>
            </Section>

            <Footer />
        </main>
    );
}
