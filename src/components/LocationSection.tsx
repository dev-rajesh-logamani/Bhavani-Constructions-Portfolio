"use client";

import { MapPin, Clock, Phone, ExternalLink, Navigation, Compass } from "lucide-react";
import { SITE } from "@/data/site";
import { useLanguage } from "./LanguageProvider";
import { Reveal } from "./Reveal";

export function LocationSection() {
  const { lang } = useLanguage();

  return (
    <section
      id="location"
      className="border-t border-stone-border bg-stone-surface/55 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-terracotta">
                {lang === "ta" ? "அலுவலகத்தை அணுக" : "Visit Our Office"}
              </p>
              <h2 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-ink-primary sm:text-5xl">
                {lang === "ta" ? "அமைவிடம் & வரைபடம்" : "Find Us on the Map"}
              </h2>
            </div>

            <a
              href={SITE.mapsShortUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 self-start rounded-sm bg-ink-primary px-5 py-3 text-xs font-semibold uppercase tracking-wider text-stone-bg transition-colors hover:bg-terracotta sm:self-auto"
            >
              <Navigation className="h-4 w-4" />
              <span>
                {lang === "ta"
                  ? "Google Maps இல் திறக்க"
                  : "Open in Google Maps"}
              </span>
              <ExternalLink className="h-3.5 w-3.5 opacity-75" />
            </a>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Embedded Map */}
          <Reveal className="lg:col-span-8">
            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-sm border border-stone-border bg-stone-surface shadow-sm sm:aspect-[16/10] lg:h-full lg:aspect-auto lg:min-h-[460px]">
              <iframe
                title="Bhavani Constructions Location Map"
                src={SITE.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
                allowFullScreen
              />
            </div>
          </Reveal>

          {/* Details + Street View Card */}
          <Reveal delay={0.1} className="flex flex-col gap-6 lg:col-span-4">
            {/* Address & Info Card */}
            <div className="rounded-sm border border-stone-border bg-stone-bg p-6">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-terracotta" />
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
                    {lang === "ta" ? "முகவரி" : "Address"}
                  </h3>
                  <p className="mt-1 text-sm font-medium leading-relaxed text-ink-primary">
                    {lang === "ta" ? SITE.addressTa : SITE.address}
                  </p>
                  <p className="mt-1.5 font-mono text-[11px] text-ink-secondary">
                    {SITE.plusCode}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-ink-muted">
                    {SITE.coordinates.lat.toFixed(6)}, {SITE.coordinates.lng.toFixed(6)}
                  </p>
                </div>
              </div>

              <div className="my-5 border-t border-stone-border" />

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-terracotta" />
                <div className="w-full">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
                    {lang === "ta" ? "அலுவலக நேரம்" : "Office Hours"}
                  </h3>
                  <div className="mt-2 space-y-1.5 text-sm">
                    {SITE.hours.map((h) => (
                      <div
                        key={h.day}
                        className="flex items-center justify-between gap-4"
                      >
                        <span className="text-ink-secondary">
                          {lang === "ta" ? h.dayTa : h.day}
                        </span>
                        <span className="font-medium text-ink-primary">
                          {lang === "ta" && h.timeTa ? h.timeTa : h.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="my-5 border-t border-stone-border" />

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-terracotta" />
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
                    {lang === "ta" ? "தொலைபேசி" : "Phone"}
                  </h3>
                  <a
                    href={SITE.phoneHref}
                    className="mt-1 inline-block text-base font-semibold text-ink-primary transition-colors hover:text-terracotta"
                  >
                    +91 {SITE.phoneDisplay.replace(/^0/, "")}
                  </a>
                </div>
              </div>
            </div>

            {/* Street View 360° Preview */}
            <a
              href={SITE.streetViewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block overflow-hidden rounded-sm border border-stone-border bg-ink-primary"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <img
                  src={SITE.streetViewImage}
                  alt="Street View near Bhavani Constructions, Virapandianpatanam"
                  loading="lazy"
                  className="h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-primary/80 via-ink-primary/20 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-stone-bg">
                  <div className="flex items-center gap-2">
                    <Compass className="h-4 w-4 text-brass" />
                    <div>
                      <p className="text-xs font-semibold">
                        {lang === "ta" ? "Street View 360°" : "Street View 360°"}
                      </p>
                      <p className="text-[11px] text-stone-bg/75">
                        {lang === "ta" ? "பிப்ரவரி 2023 பதிவு" : "Captured Feb 2023"}
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-stone-bg/85 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
