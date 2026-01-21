
import Link from "next/link";
import { Sparkles, Facebook, Instagram, Twitter } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-slate-50 border-t border-slate-200 pt-16 pb-8">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div className="col-span-1 md:col-span-1">
                        <Link href="/" className="flex items-center gap-2 mb-4">
                            <div className="bg-primary text-white p-1.5 rounded-lg">
                                <Sparkles className="h-4 w-4" />
                            </div>
                            <span className="font-display font-bold text-lg text-slate-900">
                                Prime<span className="text-primary">Clean</span>
                            </span>
                        </Link>
                        <p className="text-slate-500 text-sm leading-relaxed mb-6">
                            Professional cleaning services for homes and offices. We bring the sparkle back to your space with eco-friendly products and trusted staff.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="text-slate-400 hover:text-primary transition-colors"><Facebook className="h-5 w-5" /></a>
                            <a href="#" className="text-slate-400 hover:text-primary transition-colors"><Instagram className="h-5 w-5" /></a>
                            <a href="#" className="text-slate-400 hover:text-primary transition-colors"><Twitter className="h-5 w-5" /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-display font-semibold text-slate-900 mb-4">Company</h3>
                        <ul className="space-y-3 text-sm text-slate-500">
                            <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
                            <li><Link href="/services" className="hover:text-primary transition-colors">Services</Link></li>
                            <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
                            <li><Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="font-display font-semibold text-slate-900 mb-4">Services</h3>
                        <ul className="space-y-3 text-sm text-slate-500">
                            <li><Link href="/services" className="hover:text-primary transition-colors">Residential Cleaning</Link></li>
                            <li><Link href="/services" className="hover:text-primary transition-colors">Office Cleaning</Link></li>
                            <li><Link href="/services" className="hover:text-primary transition-colors">Deep Cleaning</Link></li>
                            <li><Link href="/services" className="hover:text-primary transition-colors">Move In/Out</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="font-display font-semibold text-slate-900 mb-4">Contact</h3>
                        <ul className="space-y-3 text-sm text-slate-500">
                            <li>123 Sparkling Way,<br />Clean City, ST 12345</li>
                            <li><a href="tel:+15551234567" className="hover:text-primary">(555) 123-4567</a></li>
                            <li><a href="mailto:hello@primeclean.com" className="hover:text-primary">hello@primeclean.com</a></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-slate-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400">
                    <p>© {new Date().getFullYear()} PrimeClean Services. All rights reserved.</p>
                    <p>Designed with care for clean spaces.</p>
                </div>
            </div>
        </footer>
    );
}
