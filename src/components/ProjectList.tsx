"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ArrowDownUp, Images, MapPin, Calendar } from "lucide-react";
import type { Project } from "@/data/types";
import { useLanguage } from "./LanguageProvider";

interface ProjectListProps {
  projects: Project[];
}

export function ProjectList({ projects }: ProjectListProps) {
  const { lang } = useLanguage();
  const [selectedYear, setSelectedYear] = useState<string>("All");
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(
    projects[0]?.slug ?? null
  );

  const years = useMemo(() => {
    const uniq = Array.from(new Set(projects.map((p) => p.year))).sort((a, b) =>
      b.localeCompare(a)
    );
    return ["All", ...uniq];
  }, [projects]);

  const filtered = useMemo(() => {
    const list =
      selectedYear === "All"
        ? [...projects]
        : projects.filter((p) => p.year === selectedYear);
    list.sort((a, b) =>
      sortOrder === "newest"
        ? b.sortDate.localeCompare(a.sortDate)
        : a.sortDate.localeCompare(b.sortDate)
    );
    return list;
  }, [projects, selectedYear, sortOrder]);

  const activePreview =
    filtered.find((p) => p.slug === hoveredSlug) ?? filtered[0] ?? null;

  const totalPhotos = filtered.reduce((acc, p) => acc + p.mediaCount, 0);

  return (
    <section
      id="projects"
      className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28"
    >
      {/* Header + Filters */}
      <div className="flex flex-col justify-between gap-6 border-b border-stone-border pb-8 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-terracotta">
            {lang === "ta" ? "கட்டுமானப் பட்டியல்" : "Project Archive"}
          </p>
          <h2 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-ink-primary sm:text-5xl">
            {lang === "ta" ? "திட்டங்கள் பட்டியல்" : "Selected Works & Progress"}
          </h2>
          <p className="mt-2 text-sm text-ink-secondary">
            {lang === "ta"
              ? `${filtered.length} தொகுப்புகள் · ${totalPhotos} புகைப்படங்கள் & பதிவுகள். விவரங்களைப் பார்க்க எந்த வரிசையையும் தட்டவும்.`
              : `${filtered.length} collections · ${totalPhotos} photos & captures grouped by upload month. Click any row to explore the full gallery.`}
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap items-center gap-1.5 rounded-full border border-stone-border bg-stone-surface/70 p-1">
            {years.map((year) => {
              const active = selectedYear === year;
              return (
                <button
                  key={year}
                  type="button"
                  onClick={() => setSelectedYear(year)}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    active ? "text-stone-bg" : "text-ink-secondary hover:text-ink-primary"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="year-chip-active"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-ink-primary"
                    />
                  )}
                  <span className="relative z-10">
                    {year === "All" ? (lang === "ta" ? "அனைத்தும்" : "All") : year}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() =>
              setSortOrder((prev) => (prev === "newest" ? "oldest" : "newest"))
            }
            className="inline-flex items-center gap-1.5 rounded-full border border-stone-border bg-stone-bg px-3.5 py-2 text-xs font-semibold text-ink-primary transition-colors hover:border-terracotta/60 hover:text-terracotta"
          >
            <ArrowDownUp className="h-3.5 w-3.5" />
            <span>
              {sortOrder === "newest"
                ? lang === "ta"
                  ? "புதியது முதலில்"
                  : "Newest"
                : lang === "ta"
                  ? "பழையது முதலில்"
                  : "Oldest"}
            </span>
          </button>
        </div>
      </div>

      {/* Interactive Split Layout: List + Sticky Desktop Preview */}
      <div className="mt-6 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="divide-y divide-stone-border border-b border-stone-border">
            <AnimatePresence mode="popLayout">
              {filtered.map((project, idx) => {
                const isActive = activePreview?.slug === project.slug;
                const displayTitle =
                  lang === "ta" && project.titleTa ? project.titleTa : project.title;
                const displayCategory =
                  lang === "ta" && project.categoryTa
                    ? project.categoryTa
                    : project.category;

                return (
                  <motion.div
                    layout
                    key={project.slug}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, delay: Math.min(idx * 0.03, 0.2) }}
                  >
                    <Link
                      href={`/projects/${project.slug}`}
                      onMouseEnter={() => setHoveredSlug(project.slug)}
                      onFocus={() => setHoveredSlug(project.slug)}
                      className={`group flex flex-col gap-4 px-2 py-5 transition-colors sm:flex-row sm:items-center sm:justify-between sm:px-3 ${
                        isActive ? "bg-stone-surface/75" : "hover:bg-stone-surface/45"
                      }`}
                    >
                      <div className="flex items-start gap-4 sm:items-center">
                        {/* Mobile Thumbnail */}
                        <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-sm bg-stone-surface lg:hidden">
                          <img
                            src={project.cover}
                            alt={displayTitle}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        </div>

                        {/* Index Number (Desktop) */}
                        <span className="hidden w-7 shrink-0 font-mono text-xs text-ink-muted lg:inline-block">
                          {String(idx + 1).padStart(2, "0")}
                        </span>

                        <div>
                          <h3 className="font-serif text-xl font-semibold leading-snug text-ink-primary transition-colors group-hover:text-terracotta sm:text-2xl">
                            {displayTitle}
                          </h3>
                          <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-secondary">
                            <span className="inline-flex items-center gap-1">
                              <Calendar className="h-3 w-3 text-terracotta/80" />
                              {project.date}
                            </span>
                            <span className="text-stone-border">•</span>
                            <span className="inline-flex items-center gap-1">
                              <Images className="h-3 w-3 text-brass" />
                              {project.mediaCount}{" "}
                              {lang === "ta" ? "படங்கள்" : "items"}
                            </span>
                            <span className="hidden text-stone-border sm:inline">•</span>
                            <span className="hidden rounded-full bg-stone-surface px-2 py-0.5 text-[11px] font-medium text-ink-secondary sm:inline">
                              {displayCategory}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-end gap-2 pl-24 sm:pl-0">
                        <span className="text-xs font-medium text-terracotta opacity-0 transition-opacity group-hover:opacity-100">
                          {lang === "ta" ? "பார்க்க" : "Open"}
                        </span>
                        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-border bg-stone-bg text-ink-primary transition-all group-hover:border-terracotta group-hover:bg-terracotta group-hover:text-stone-bg">
                          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        {/* Sticky Live Preview Panel (Desktop) */}
        <div className="hidden lg:col-span-5 lg:block">
          <div className="sticky top-24">
            <AnimatePresence mode="wait">
              {activePreview && (
                <motion.div
                  key={activePreview.slug}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden rounded-sm border border-stone-border bg-stone-surface"
                >
                  <Link
                    href={`/projects/${activePreview.slug}`}
                    className="group block"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-ink-primary/5">
                      <img
                        src={activePreview.cover}
                        alt={activePreview.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink-primary/65 via-ink-primary/5 to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-stone-bg">
                        <div>
                          <span className="inline-block rounded-full bg-terracotta px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider">
                            {activePreview.date}
                          </span>
                          <p className="mt-1.5 font-serif text-xl font-semibold leading-tight">
                            {lang === "ta" && activePreview.titleTa
                              ? activePreview.titleTa
                              : activePreview.title}
                          </p>
                        </div>
                        <span className="rounded-full bg-stone-bg/20 px-2.5 py-1 text-xs font-medium backdrop-blur-sm">
                          {activePreview.mediaCount}{" "}
                          {lang === "ta" ? "படங்கள்" : "photos"}
                        </span>
                      </div>
                    </div>

                    <div className="p-5">
                      <p className="flex items-center gap-1.5 text-xs font-medium text-ink-secondary">
                        <MapPin className="h-3.5 w-3.5 text-terracotta" />
                        <span>
                          {lang === "ta" && activePreview.locationTa
                            ? activePreview.locationTa
                            : activePreview.location}
                        </span>
                      </p>
                      <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-ink-secondary">
                        {lang === "ta" && activePreview.summaryTa
                          ? activePreview.summaryTa
                          : activePreview.summary}
                      </p>
                      <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-terracotta">
                        <span>
                          {lang === "ta"
                            ? "முழுத் தொகுப்பைப் பார்க்க"
                            : "View Full Gallery"}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
