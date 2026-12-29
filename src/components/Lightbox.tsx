"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Calendar, Film } from "lucide-react";
import type { ProjectMedia } from "@/data/types";
import { useLanguage } from "./LanguageProvider";

interface LightboxProps {
  items: ProjectMedia[];
  activeIndex: number | null;
  projectTitle: string;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function Lightbox({
  items,
  activeIndex,
  projectTitle,
  onClose,
  onNavigate,
}: LightboxProps) {
  const { lang } = useLanguage();
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const current = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate((activeIndex + 1) % items.length);
      if (e.key === "ArrowLeft")
        onNavigate((activeIndex - 1 + items.length) % items.length);
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, activeIndex, items.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {isOpen && current && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={projectTitle}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex flex-col bg-ink-primary/95 backdrop-blur-md"
          onClick={onClose}
        >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between px-4 py-3 text-stone-bg sm:px-6 sm:py-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <p className="truncate font-serif text-lg font-medium">{projectTitle}</p>
              <p className="font-mono text-xs text-stone-bg/65">
                {activeIndex + 1} / {items.length}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-bg/20 text-stone-bg transition-colors hover:bg-stone-bg hover:text-ink-primary"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Center Image Stage */}
          <div className="relative flex flex-1 items-center justify-center overflow-hidden px-4 pb-4 sm:px-16">
            <button
              type="button"
              aria-label="Previous image"
              onClick={(e) => {
                e.stopPropagation();
                onNavigate((activeIndex - 1 + items.length) % items.length);
              }}
              className="absolute left-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-stone-bg/25 bg-ink-primary/60 text-stone-bg backdrop-blur-sm transition-colors hover:bg-terracotta sm:left-6"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <motion.img
              key={current.id}
              src={current.src}
              alt={current.caption || `${projectTitle} photo ${activeIndex + 1}`}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[76vh] max-w-full rounded-sm object-contain shadow-2xl"
            />

            <button
              type="button"
              aria-label="Next image"
              onClick={(e) => {
                e.stopPropagation();
                onNavigate((activeIndex + 1) % items.length);
              }}
              className="absolute right-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-stone-bg/25 bg-ink-primary/60 text-stone-bg backdrop-blur-sm transition-colors hover:bg-terracotta sm:right-6"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>

          {/* Caption Bar */}
          <div
            className="border-t border-stone-bg/10 px-4 py-3 text-center text-stone-bg/85 sm:px-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs sm:text-sm">
              {current.type === "video" && (
                <span className="inline-flex items-center gap-1 rounded-full bg-terracotta px-2.5 py-0.5 text-[11px] font-semibold text-stone-bg">
                  <Film className="h-3 w-3" />
                  {lang === "ta" ? "காணொளி முன்னோட்டம்" : "Video Preview"}
                  {current.duration ? ` · ${current.duration}` : ""}
                </span>
              )}
              {current.caption && <span className="font-medium">{current.caption}</span>}
              {current.captureDate && (
                <span className="inline-flex items-center gap-1 text-stone-bg/60">
                  <Calendar className="h-3 w-3" />
                  {current.captureDate}
                </span>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
