
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Home, Briefcase, Sparkles, Truck, Check } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Our Services | PrimeClean',
    description: 'Explore our residential and commercial cleaning services. From deep cleaning to move-out services, we have you covered.',
};

const detailedServices = [
    {
        icon: Home,
        title: "Residential Cleaning",
        description: "Our core service for busy homeowners. We create a custom cleaning plan that fits your schedule and lifestyle.",
        features: [
            "Dusting all surfaces and fixtures",
            "Vacuuming and mopping floors",
            "Kitchen and bathroom sanitization",
            "Bed making and linen changing",
            "Trash removal and recycling"
        ],
        image: "/images/service_residential_1768838673922.png",
    },
    {
        icon: Briefcase,
        title: "Commercial & Office Cleaning",
        description: "A clean office is a productive office. We provide reliable cleaning for small businesses and corporate spaces.",
        features: [
            "Desk and workspace cleaning",
            "Breakroom and kitchen maintenance",
            "Restroom sanitization and restocking",
            "Floor care (carpet and hard surfaces)",
            "After-hours service available"
        ],
        image: "/images/service_office_1768838696436.png",
    },
    {
        icon: Sparkles,
        title: "Deep Cleaning Services",
        description: "For when your home needs a fresh start. Ideal for spring cleaning or homes that haven't been professionally cleaned in 3+ months.",
        features: [
            "Inside oven and fridge cleaning",
            "Baseboard and door frame detailing",
            "Interior window washing",
            "Grout scrubbing",
            "Light fixture and ceiling fan dusting"
        ],
        image: "/images/service_deep_1768838727947.png",
    },
    {
        icon: Truck,
        title: "Move-In / Move-Out",
        description: "Moving is stressful enough. Let us handle the cleaning so you can focus on settling into your new place.",
        features: [
            "Complete empty home cleaning",
            "Inside all cabinets and drawers",
            "Appliance deep cleaning",
            "Spot cleaning walls",
            "Guarantee for security deposit return"
        ],
        image: "/images/service_move_1768838746849.png",
    },
];

export default function ServicesPage() {
    return (
        <main className="min-h-screen bg-slate-50">
            <Navbar />

            {/* Header */}
            <Section className="pt-32 pb-16 text-center relative overflow-hidden bg-slate-900 text-white">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/images/hero_luxury_living_1768838653158.png"
                        alt="Background"
                        fill
                        className="object-cover opacity-20 blur-sm"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent" />
                </div>

                <div className="relative z-10">
                    <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">
                        Our Services
                    </h1>
                    <p className="text-lg text-slate-300 max-w-2xl mx-auto">
                        We offer a comprehensive range of cleaning solutions tailored to your specific needs.
                        Discover how we can make your space shine.
                    </p>
                </div>
            </Section>

            {/* Services List */}
            <Section>
                <div className="flex flex-col gap-12 sm:gap-20 md:gap-32">
                    {detailedServices.map((service, index) => (
                        <div key={index} className={`flex flex-col md:flex-row gap-8 md:gap-16 items-center ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>

                            {/* Image */}
                            <div className="w-full md:w-1/2 relative">
                                <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl relative group">
                                    <Image
                                        src={service.image}
                                        alt={service.title}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-tr from-black/40 to-transparent" />
                                </div>
                                {/* Floating Icon Badge */}
                                <div className="absolute -bottom-6 -right-6 md:right-8 w-20 h-20 bg-white rounded-2xl shadow-xl flex items-center justify-center text-primary z-10 hidden md:flex">
                                    <service.icon className="w-8 h-8" />
                                </div>
                            </div>

                            {/* Content */}
                            <div className="w-full md:w-1/2 flex flex-col justify-center">
                                <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-6">{service.title}</h2>
                                <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                                    {service.description}
                                </p>

                                <h3 className="font-semibold text-slate-900 mb-4 uppercase tracking-wider text-sm flex items-center gap-2">
                                    <span className="w-8 h-0.5 bg-primary rounded-full"></span>
                                    Key Inclusions
                                </h3>
                                <ul className="grid grid-cols-1 gap-3 mb-10">
                                    {service.features.map((feature, idx) => (
                                        <li key={idx} className="flex items-center gap-3 text-slate-700 text-base">
                                            <div className="w-6 h-6 rounded-full bg-teal-100 flex items-center justify-center flex-shrink-0 text-primary">
                                                <Check className="w-3.5 h-3.5" />
                                            </div>
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>

                                <Link href={`/contact?service=${encodeURIComponent(service.title)}`}>
                                    <Button variant="primary" size="lg" className="shadow-lg shadow-teal-900/10">
                                        Book {service.title}
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </Section>

            <Footer />
        </main>
    );
}
