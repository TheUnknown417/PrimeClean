
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Section } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import Image from "next/image"; // Import Image
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Get a Quote | PrimeClean',
    description: 'Contact us today for a free, no-obligation quote. We reply within 2 hours.',
};

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-slate-50">
            <Navbar />

            <Section className="relative pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden">

                {/* Background Image with blur */}
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/images/service_office_1768838696436.png"
                        alt="Office background"
                        fill
                        className="object-cover blur-md scale-105 opacity-30"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-slate-50/80 via-slate-50/50 to-slate-50" />
                </div>

                <div className="relative z-10 text-center mb-16 px-4">
                    <h1 className="text-4xl md:text-6xl font-display font-bold text-slate-900 mb-6 drop-shadow-sm">
                        Get a Free Quote
                    </h1>
                    <p className="text-xl text-slate-600 max-w-2xl mx-auto font-light leading-relaxed">
                        Tell us about your space and we'll send you a personalized estimate.
                        No hidden fees, just honest pricing.
                    </p>
                </div>

                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto px-4">
                    {/* Contact Info */}
                    <div className="space-y-6 lg:space-y-8">
                        <Card className="p-8 lg:p-10 border-none shadow-2xl bg-teal-800 text-white relative overflow-hidden group">
                            {/* Abstract decorative elements */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-teal-600/30 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 group-hover:scale-110 transition-transform duration-700" />
                            <div className="absolute bottom-0 left-0 w-48 h-48 bg-cyan-500/20 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />

                            <h2 className="text-3xl font-bold mb-8 relative z-10 font-display">Contact Information</h2>
                            <div className="space-y-8 relative z-10">
                                <div className="flex items-start gap-5">
                                    <div className="p-3 bg-white/10 rounded-xl backdrop-blur-md">
                                        <Phone className="w-6 h-6 text-teal-200" />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-teal-100 text-sm mb-1 uppercase tracking-wide">Call Us</p>
                                        <p className="text-2xl font-bold font-display tracking-tight">(555) 123-4567</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-5">
                                    <div className="p-3 bg-white/10 rounded-xl backdrop-blur-md">
                                        <Mail className="w-6 h-6 text-teal-200" />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-teal-100 text-sm mb-1 uppercase tracking-wide">Email Us</p>
                                        <p className="text-xl font-medium">hello@primeclean.com</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-5">
                                    <div className="p-3 bg-white/10 rounded-xl backdrop-blur-md">
                                        <MapPin className="w-6 h-6 text-teal-200" />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-teal-100 text-sm mb-1 uppercase tracking-wide">Visit Us</p>
                                        <p className="text-lg leading-relaxed">123 Sparkling Way<br />Clean City, ST 12345</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-5">
                                    <div className="p-3 bg-white/10 rounded-xl backdrop-blur-md">
                                        <Clock className="w-6 h-6 text-teal-200" />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-teal-100 text-sm mb-1 uppercase tracking-wide">Business Hours</p>
                                        <p className="text-lg leading-relaxed">Mon - Fri: 8am - 6pm<br />Sat: 9am - 4pm</p>
                                    </div>
                                </div>
                            </div>
                        </Card>

                        <div className="p-8 bg-white/60 backdrop-blur-md rounded-3xl border border-white/50 shadow-sm">
                            <h3 className="font-bold text-slate-900 mb-3 text-lg">Our Privacy Promise</h3>
                            <p className="text-slate-600 leading-relaxed">
                                We respect your privacy. Your information is only used to provide your quote. We never spam or sell your data.
                            </p>
                        </div>
                    </div>

                    {/* Form */}
                    <Card className="p-8 lg:p-10 shadow-2xl border-slate-100 bg-white">
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label htmlFor="firstName" className="text-sm font-semibold text-slate-700 ml-1">First Name</label>
                                    <Input id="firstName" placeholder="Jane" className="bg-slate-50 border-slate-200 focus:bg-white transition-colors" />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="lastName" className="text-sm font-semibold text-slate-700 ml-1">Last Name</label>
                                    <Input id="lastName" placeholder="Doe" className="bg-slate-50 border-slate-200 focus:bg-white transition-colors" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="email" className="text-sm font-semibold text-slate-700 ml-1">Email Address</label>
                                <Input id="email" type="email" placeholder="jane@example.com" className="bg-slate-50 border-slate-200 focus:bg-white transition-colors" />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="phone" className="text-sm font-semibold text-slate-700 ml-1">Phone Number</label>
                                <Input id="phone" type="tel" placeholder="(555) 123-4567" className="bg-slate-50 border-slate-200 focus:bg-white transition-colors" />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="service" className="text-sm font-semibold text-slate-700 ml-1">Service Needed</label>
                                <div className="relative">
                                    <select id="service" className="flex h-12 w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm ring-offset-white focus:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-colors">
                                        <option value="">Select a service...</option>
                                        <option value="residential">Residential Cleaning</option>
                                        <option value="office">Office Cleaning</option>
                                        <option value="deep">Deep Cleaning</option>
                                        <option value="move">Move In / Move Out</option>
                                    </select>
                                    {/* Chevron Icon */}
                                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                                        <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="message" className="text-sm font-semibold text-slate-700 ml-1">Message (Optional)</label>
                                <textarea
                                    id="message"
                                    rows={4}
                                    className="flex w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm ring-offset-white placeholder:text-slate-400 focus:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none transition-colors"
                                    placeholder="Tell us about the size of your home or any specific requirements..."
                                />
                            </div>

                            <Button type="submit" size="lg" fullWidth className="h-14 text-base font-bold text-white shadow-xl shadow-teal-500/20 hover:shadow-teal-500/30 transition-shadow">
                                Send Request
                            </Button>
                        </form>
                    </Card>
                </div>
            </Section>

            <Footer />
        </main>
    );
}
