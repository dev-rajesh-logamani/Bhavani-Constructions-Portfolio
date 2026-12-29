"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Phone, Globe } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { SITE } from "@/data/site";
import { useLanguage } from "./LanguageProvider";

export function Navbar() {
  const { lang, toggleLang } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { href: "/#projects", label: lang === "ta" ? "திட்டங்கள்" : "Projects" },
    { href: "/#about", label: lang === "ta" ? "எங்களை பற்றி" : "About" },
    { href: "/#location", label: lang === "ta" ? "அமைவிடம்" : "Location" },
  ];

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-stone-bg/92 backdrop-blur-md border-b border-stone-border shadow-[0_1px_12px_rgba(28,27,24,0.04)]"
          : "bg-stone-bg/80 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        {/* Brand */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-sm bg-ink-primary text-stone-bg transition-colors group-hover:bg-terracotta">
            <span className="font-serif text-lg font-semibold tracking-wider">BC</span>
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-lg font-semibold leading-none tracking-tight text-ink-primary">
              {lang === "ta" ? SITE.nameTa : SITE.name}
            </span>
            <span className="mt-0.5 text-[10px] uppercase tracking-[0.18em] text-ink-secondary">
              {lang === "ta" ? "வீரபாண்டியபட்டணம்" : "Virapandianpatanam"}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink-secondary transition-colors hover:text-terracotta"
            >
              {link.label}
            </Link>
          ))}

          <button
            type="button"
            onClick={toggleLang}
            aria-label="Toggle language"
            className="inline-flex items-center gap-1.5 rounded-full border border-stone-border bg-stone-surface/70 px-3 py-1.5 text-xs font-medium text-ink-primary transition-colors hover:border-terracotta/50 hover:text-terracotta"
          >
            <Globe className="h-3.5 w-3.5" />
            <span>{lang === "en" ? "தமிழ்" : "English"}</span>
          </button>

          <a
            href={SITE.phoneHref}
            className="inline-flex items-center gap-2 rounded-sm bg-ink-primary px-4 py-2 text-xs font-semibold uppercase tracking-wider text-stone-bg transition-colors hover:bg-terracotta"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>{SITE.phoneDisplay}</span>
          </a>
        </nav>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleLang}
            className="inline-flex items-center gap-1 rounded-full border border-stone-border bg-stone-surface px-2.5 py-1 text-xs font-medium text-ink-primary"
          >
            <Globe className="h-3 w-3" />
            <span>{lang === "en" ? "தமிழ்" : "EN"}</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-stone-border text-ink-primary"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-stone-border bg-stone-bg md:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-sm px-3 py-2.5 text-base font-medium text-ink-primary hover:bg-stone-surface"
                >
                  {link.label}
                </Link>
              ))}
              <a
                href={SITE.phoneHref}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-sm bg-ink-primary px-4 py-3 text-sm font-semibold text-stone-bg"
              >
                <Phone className="h-4 w-4" />
                <span>{SITE.phoneDisplay}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
