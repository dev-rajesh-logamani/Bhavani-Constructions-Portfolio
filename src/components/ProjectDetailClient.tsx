"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  MapPin,
  Images,
  MessageCircle,
  Tag,
} from "lucide-react";
import type { Project } from "@/data/types";
import { getWhatsAppUrl } from "@/data/site";
import { useLanguage } from "./LanguageProvider";
import { ProjectGallery } from "./ProjectGallery";

interface ProjectDetailClientProps {
  project: Project;
  prevProject: { slug: string; title: string; titleTa?: string } | null;
  nextProject: { slug: string; title: string; titleTa?: string } | null;
}

export function ProjectDetailClient({
  project,
  prevProject,
  nextProject,
}: ProjectDetailClientProps) {
  const { lang } = useLanguage();

  const displayTitle =
    lang === "ta" && project.titleTa ? project.titleTa : project.title;
  const displaySummary =
    lang === "ta" && project.summaryTa ? project.summaryTa : project.summary;
  const displayLocation =
    lang === "ta" && project.locationTa ? project.locationTa : project.location;
  const displayCategory =
    lang === "ta" && project.categoryTa ? project.categoryTa : project.category;

  const waMessage = `Hello Bhavani Constructions, I saw "${project.title}" (${project.date}) on your portfolio website and would like to inquire about a similar construction project.`;

  return (
    <article className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-16">
      {/* Breadcrumb Back */}
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-ink-secondary transition-colors hover:text-terracotta"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>
          {lang === "ta" ? "அனைத்து திட்டங்கள்" : "Back to Projects"}
        </span>
      </Link>

      {/* Project Header */}
      <motion.header
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="mt-6 grid gap-8 border-b border-stone-border pb-10 lg:grid-cols-12 lg:items-end"
      >
        <div className="lg:col-span-8">
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium text-ink-secondary">
            <span className="inline-flex items-center gap-1 rounded-full bg-terracotta/12 px-3 py-1 font-semibold text-terracotta">
              <Calendar className="h-3.5 w-3.5" />
              {project.date}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-stone-border bg-stone-surface px-3 py-1">
              <Tag className="h-3.5 w-3.5 text-brass" />
              {displayCategory}
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-terracotta" />
              {displayLocation}
            </span>
            <span className="inline-flex items-center gap-1">
              <Images className="h-3.5 w-3.5 text-ink-muted" />
              {project.mediaCount} {lang === "ta" ? "படங்கள்" : "items"}
            </span>
          </div>

          <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight tracking-tight text-ink-primary sm:text-5xl">
            {displayTitle}
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-base">
            {displaySummary}
          </p>
        </div>

        <div className="lg:col-span-4 lg:text-right">
          <a
            href={getWhatsAppUrl(waMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-sm bg-[#1E8E4A] px-5 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#19783E]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>
              {lang === "ta"
                ? "இதுபோன்ற திட்டம் குறித்து விசாரிக்க"
                : "Inquire on WhatsApp"}
            </span>
          </a>
        </div>
      </motion.header>

      {/* Gallery */}
      <section className="py-10 sm:py-12">
        <ProjectGallery media={project.media} projectTitle={displayTitle} />
      </section>

      {/* Prev / Next Navigation */}
      <nav className="mt-8 grid gap-4 border-t border-stone-border pt-8 sm:grid-cols-2">
        {prevProject ? (
          <Link
            href={`/projects/${prevProject.slug}`}
            className="group flex items-center gap-3 rounded-sm border border-stone-border bg-stone-surface/55 p-5 transition-colors hover:border-terracotta/50"
          >
            <ArrowLeft className="h-5 w-5 shrink-0 text-terracotta transition-transform group-hover:-translate-x-1" />
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                {lang === "ta" ? "முந்தைய திட்டம்" : "Previous Project"}
              </p>
              <p className="mt-1 truncate font-serif text-lg font-semibold text-ink-primary group-hover:text-terracotta">
                {lang === "ta" && prevProject.titleTa
                  ? prevProject.titleTa
                  : prevProject.title}
              </p>
            </div>
          </Link>
        ) : (
          <div />
        )}

        {nextProject ? (
          <Link
            href={`/projects/${nextProject.slug}`}
            className="group flex items-center justify-end gap-3 rounded-sm border border-stone-border bg-stone-surface/55 p-5 text-right transition-colors hover:border-terracotta/50"
          >
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                {lang === "ta" ? "அடுத்த திட்டம்" : "Next Project"}
              </p>
              <p className="mt-1 truncate font-serif text-lg font-semibold text-ink-primary group-hover:text-terracotta">
                {lang === "ta" && nextProject.titleTa
                  ? nextProject.titleTa
                  : nextProject.title}
              </p>
            </div>
            <ArrowRight className="h-5 w-5 shrink-0 text-terracotta transition-transform group-hover:translate-x-1" />
          </Link>
        ) : (
          <div />
        )}
      </nav>
    </article>
  );
}
