"use client";

import Link from "next/link";
import { MapPin, Phone, MessageCircle, Star, ExternalLink } from "lucide-react";
import { SITE, getWhatsAppUrl } from "@/data/site";
import { useLanguage } from "./LanguageProvider";

export function Footer() {
  const { lang } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-stone-border bg-ink-primary text-stone-bg">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-terracotta text-stone-bg">
                <span className="font-serif text-xl font-semibold">BC</span>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold tracking-tight">
                  {lang === "ta" ? SITE.nameTa : SITE.name}
                </p>
                <p className="text-xs text-stone-bg/65">
                  {lang === "ta" ? SITE.categoryTa : SITE.category}
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-stone-bg/75">
              {lang === "ta"
                ? "அஸ்திவாரம் முதல் இறுதிப் பூச்சு வரை பொறியாளர் மேற்பார்வையில் தரமான கட்டுமான சேவைகள்."
                : "Engineering-supervised residential and commercial construction from foundation to final handover across Virapandianpatanam and Tiruchendur."}
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-stone-bg/15 bg-stone-bg/5 px-3.5 py-1.5 text-xs">
              <Star className="h-3.5 w-3.5 fill-brass text-brass" />
              <span className="font-semibold text-stone-bg">{SITE.rating.toFixed(1)}</span>
              <span className="text-stone-bg/65">
                ({SITE.reviewCount} {lang === "ta" ? "Google மதிப்பீடுகள்" : "Google Reviews"})
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-brass">
              {lang === "ta" ? "பக்கங்கள்" : "Navigation"}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-stone-bg/80">
              <li>
                <Link href="/#projects" className="transition-colors hover:text-brass">
                  {lang === "ta" ? "திட்டங்கள் பட்டியல்" : "Projects Index"}
                </Link>
              </li>
              <li>
                <Link href="/#about" className="transition-colors hover:text-brass">
                  {lang === "ta" ? "எங்கள் செயல்முறை" : "About & Process"}
                </Link>
              </li>
              <li>
                <Link href="/#location" className="transition-colors hover:text-brass">
                  {lang === "ta" ? "அலுவலக அமைவிடம்" : "Office & Map"}
                </Link>
              </li>
              <li>
                <a
                  href={SITE.mapsShortUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-brass"
                >
                  <span>Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-brass">
              {lang === "ta" ? "தொடர்பு கொள்ள" : "Contact Office"}
            </h3>
            <div className="mt-4 space-y-3 text-sm text-stone-bg/80">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                <span>{lang === "ta" ? SITE.addressTa : SITE.address}</span>
              </p>
              <a
                href={SITE.phoneHref}
                className="flex items-center gap-2.5 transition-colors hover:text-brass"
              >
                <Phone className="h-4 w-4 shrink-0 text-terracotta" />
                <span>+91 {SITE.phoneDisplay.replace(/^0/, "")}</span>
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 rounded-sm bg-[#25D366] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-transform hover:-translate-y-0.5"
              >
                <MessageCircle className="h-4 w-4" />
                <span>
                  {lang === "ta" ? "WhatsApp இல் தொடர்பு கொள்ள" : "Chat on WhatsApp"}
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-stone-bg/12 pt-6 text-xs text-stone-bg/50 sm:flex-row sm:items-center">
          <p>
            © {year} {SITE.name}. {lang === "ta" ? "அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை." : "All rights reserved."}
          </p>
          <p className="font-mono text-[11px]">{SITE.plusCode}</p>
        </div>
      </div>
    </footer>
  );
}
