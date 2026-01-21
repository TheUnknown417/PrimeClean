import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google"; // Changed from Geist
import "./globals.css";

// Configure Outfit for headings (Display/Sans)
const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

// Configure Inter for body text
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "PrimeClean Services | Professional Cleaning You Can Trust",
  description: "Top-rated local cleaning service for homes and offices. Trusted, eco-friendly, and reliable. Get a free quote today.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable}`}>
      <body className="font-sans antialiased bg-slate-50 text-slate-900">
        {children}
      </body>
    </html>
  );
}
