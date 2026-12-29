import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans, Noto_Sans_Tamil } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { SITE } from "@/data/site";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const notoTamil = Noto_Sans_Tamil({
  subsets: ["tamil"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-tamil",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${SITE.name} — Portfolio | Virapandianpatanam & Tiruchendur`,
  description:
    "Interactive construction portfolio of Bhavani Constructions, Virapandianpatanam. Explore residential builds, elevations, site progress galleries, office location, and connect on WhatsApp.",
  keywords: [
    "Bhavani Constructions",
    "Virapandianpatanam",
    "Tiruchendur",
    "Builders",
    "Construction Company",
    "Residential Construction",
    "Tamil Nadu",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} ${notoTamil.variable}`}
    >
      <body className="font-sans antialiased bg-stone-bg text-ink-primary">
        <LanguageProvider>
          <Navbar />
          <main className="min-h-[calc(100vh-4rem)]">{children}</main>
          <Footer />
          <WhatsAppButton />
        </LanguageProvider>
      </body>
    </html>
  );
}
