"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  MessageCircle,
  Star,
  MapPin,
  ShieldCheck,
  Images,
  Clock,
} from "lucide-react";
import type { Project } from "@/data/types";
import { SITE, getWhatsAppUrl } from "@/data/site";
import { useLanguage } from "./LanguageProvider";
import { Reveal } from "./Reveal";
import { ProjectList } from "./ProjectList";
import { LocationSection } from "./LocationSection";

interface HomeClientProps {
  projects: Project[];
}

export function HomeClient({ projects }: HomeClientProps) {
  const { lang } = useLanguage();
  const totalPhotos = projects.reduce((sum, p) => sum + p.mediaCount, 0);
  const heroPrimary =
    projects.find((p) => p.slug === "2026-11-recent-builds")?.cover ??
    projects[0]?.cover;
  const heroSecondary =
    projects.find((p) => p.slug === "2022-10-office-and-sites")?.cover ??
    projects[1]?.cover;

  return (
    <div>
      {/* Hero Section */}
      <section className="arch-grid relative overflow-hidden border-b border-stone-border">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-12 lg:py-28">
          {/* Copy */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 rounded-full border border-stone-border bg-stone-bg px-3.5 py-1.5 text-xs font-medium text-ink-secondary shadow-sm"
            >
              <Star className="h-3.5 w-3.5 fill-brass text-brass" />
              <span className="font-semibold text-ink-primary">
                {SITE.rating.toFixed(1)}
              </span>
              <span>
                ({SITE.reviewCount}{" "}
                {lang === "ta" ? "மதிப்பீடுகள்" : "5-star reviews"})
              </span>
              <span className="text-stone-border">•</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3 w-3 text-terracotta" />
                {lang === "ta" ? "வீரபாண்டியபட்டணம்" : "Virapandianpatanam"}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 font-serif text-5xl font-semibold leading-[1.06] tracking-tight text-ink-primary sm:text-6xl lg:text-7xl"
            >
              {lang === "ta" ? (
                <>
                  உங்கள் கனவு இல்லத்தை{" "}
                  <span className="text-terracotta">உறுதியுடன்</span>{" "}
                  உருவாக்குகிறோம்.
                </>
              ) : (
                <>
                  Building enduring homes with{" "}
                  <span className="italic text-terracotta">engineering</span>{" "}
                  precision.
                </>
              )}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg"
            >
              {lang === "ta"
                ? "அஸ்திவாரம் முதல் இறுதிப் பூச்சு வரை பொறியாளர் மேற்பார்வையில் முழுமையான கட்டுமான சேவைகள் — வீரபாண்டியபட்டணம் மற்றும் திருச்செந்தூர் சுற்றுவட்டாரப் பகுதிகளில்."
                : "From foundation to final handover, Bhavani Constructions delivers transparent, engineer-supervised residential builds across Virapandianpatanam & Tiruchendur."}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-sm bg-ink-primary px-6 py-3.5 text-sm font-semibold text-stone-bg transition-all hover:-translate-y-0.5 hover:bg-terracotta"
              >
                <span>
                  {lang === "ta" ? "திட்டங்களைப் பார்க்க" : "Explore Projects"}
                </span>
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm border border-stone-border bg-stone-bg px-6 py-3.5 text-sm font-semibold text-ink-primary transition-all hover:-translate-y-0.5 hover:border-[#1E8E4A] hover:text-[#1E8E4A]"
              >
                <MessageCircle className="h-4 w-4 text-[#1E8E4A]" />
                <span>
                  {lang === "ta" ? "WhatsApp இல் பேச" : "Connect on WhatsApp"}
                </span>
              </a>
            </motion.div>

            {/* Trust Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.34 }}
              className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-stone-border pt-6"
            >
              <div>
                <p className="font-serif text-3xl font-semibold text-ink-primary">
                  {totalPhotos}+
                </p>
                <p className="mt-0.5 flex items-center gap-1 text-xs text-ink-secondary">
                  <Images className="h-3 w-3 text-brass" />
                  {lang === "ta" ? "தளப் படங்கள்" : "Site Captures"}
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl font-semibold text-ink-primary">
                  {projects.length}
                </p>
                <p className="mt-0.5 flex items-center gap-1 text-xs text-ink-secondary">
                  <Clock className="h-3 w-3 text-terracotta" />
                  {lang === "ta" ? "தொகுப்புகள்" : "Collections"}
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl font-semibold text-ink-primary">
                  5.0★
                </p>
                <p className="mt-0.5 flex items-center gap-1 text-xs text-ink-secondary">
                  <ShieldCheck className="h-3 w-3 text-terracotta" />
                  {lang === "ta" ? "நம்பிக்கை" : "36 Reviews"}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Visual Collage */}
          <div className="relative lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              {heroPrimary && (
                <Link
                  href="/projects/2026-11-recent-builds"
                  className="group block overflow-hidden rounded-sm border border-stone-border bg-stone-surface shadow-[0_24px_60px_rgba(28,27,24,0.12)]"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <img
                      src={heroPrimary}
                      alt="Bhavani Constructions featured modern home elevation"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </Link>
              )}

              {heroSecondary && (
                <motion.div
                  initial={{ opacity: 0, x: -20, y: 20 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.36 }}
                  className="absolute -bottom-7 -left-4 hidden w-48 overflow-hidden rounded-sm border-4 border-stone-bg bg-stone-surface shadow-xl sm:block md:-left-8 md:w-56"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <img
                      src={heroSecondary}
                      alt="R. Bhavani Constructions Office Exterior"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </motion.div>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Interactive Project List */}
      <ProjectList projects={projects} />

      {/* About & Construction Process */}
      <section
        id="about"
        className="border-t border-stone-border bg-stone-bg py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-terracotta">
                {lang === "ta" ? "எங்கள் நோக்கம்" : "From the Builder"}
              </p>
              <h2 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-ink-primary sm:text-5xl">
                {lang === "ta"
                  ? "நேர்மையான திட்டமிடல். நீடித்த தரம்."
                  : "Transparent process. Built to last."}
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {lang === "ta" ? SITE.ownerMessageTa : SITE.ownerMessageEn}
              </p>
              {lang === "en" && (
                <p className="mt-4 border-l-2 border-brass pl-4 font-tamil text-sm leading-relaxed text-ink-muted">
                  “அஸ்திவாரம் முதல் இறுதிப் பூச்சு வரை பொறியாளர் மேற்பார்வையில் முழுமையான கட்டுமான சேவைகள்.”
                </p>
              )}
            </Reveal>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {SITE.processSteps.map((step, i) => (
                <Reveal key={step.num} delay={i * 0.08}>
                  <div className="h-full rounded-sm border border-stone-border bg-stone-surface/55 p-6 transition-colors hover:border-terracotta/45">
                    <span className="font-mono text-xs font-semibold tracking-widest text-terracotta">
                      {step.num}
                    </span>
                    <h3 className="mt-3 font-serif text-2xl font-semibold text-ink-primary">
                      {lang === "ta" ? step.titleTa : step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {lang === "ta" ? step.descTa : step.desc}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Location & Google Maps */}
      <LocationSection />

      {/* Closing WhatsApp Banner */}
      <section className="border-t border-stone-border bg-stone-bg py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 rounded-sm border border-stone-border bg-stone-surface p-8 sm:flex-row sm:items-center sm:p-12">
              <div className="max-w-lg">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-terracotta">
                  {lang === "ta" ? "ஆலோசனை பெற" : "Start a Conversation"}
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-ink-primary sm:text-4xl">
                  {lang === "ta"
                    ? "உங்கள் புதிய இல்லம் கட்ட திட்டமா?"
                    : "Planning a new home or renovation?"}
                </h2>
                <p className="mt-2 text-sm text-ink-secondary">
                  {lang === "ta"
                    ? "உங்கள் மனை அளவு மற்றும் தேவைகளை WhatsApp இல் பகிரவும் — நேரில் சந்தித்து திட்டமிடலாம்."
                    : "Share your plot location, approximate size, or design ideas directly on WhatsApp for a consultation."}
                </p>
              </div>
              <a
                href={getWhatsAppUrl(
                  "Hello Bhavani Constructions, I would like to schedule a consultation for a new construction project."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2.5 rounded-sm bg-[#1E8E4A] px-6 py-4 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#19783E]"
              >
                <MessageCircle className="h-5 w-5" />
                <span>
                  {lang === "ta" ? "WhatsApp இல் செய்தி அனுப்ப" : "Message on WhatsApp"}
                </span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
