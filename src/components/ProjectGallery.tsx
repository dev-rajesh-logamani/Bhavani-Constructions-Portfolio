"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Expand, Film, Calendar } from "lucide-react";
import type { ProjectMedia } from "@/data/types";
import { Lightbox } from "./Lightbox";

interface ProjectGalleryProps {
  media: ProjectMedia[];
  projectTitle: string;
}

export function ProjectGallery({ media, projectTitle }: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <>
      <div className="columns-1 gap-4 space-y-4 sm:columns-2 lg:columns-3">
        {media.map((item, idx) => (
          <motion.button
            key={item.id}
            type="button"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.4, delay: Math.min((idx % 6) * 0.04, 0.2) }}
            onClick={() => setActiveIndex(idx)}
            className="group relative block w-full break-inside-avoid overflow-hidden rounded-sm border border-stone-border bg-stone-surface text-left focus:outline-none focus:ring-2 focus:ring-terracotta"
          >
            <img
              src={item.src}
              alt={item.caption || `${projectTitle} — ${idx + 1}`}
              loading={idx < 6 ? "eager" : "lazy"}
              className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />

            {/* Video badge */}
            {item.type === "video" && (
              <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-ink-primary/80 px-2.5 py-1 text-[11px] font-semibold text-stone-bg backdrop-blur-sm">
                <Film className="h-3 w-3 text-brass" />
                {item.duration || "Video"}
              </span>
            )}

            {/* Subtle hover overlay */}
            <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-ink-primary/70 via-ink-primary/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <div className="flex items-end justify-between gap-2 p-3 text-stone-bg">
                <div className="min-w-0">
                  {item.caption && (
                    <p className="truncate text-xs font-medium">{item.caption}</p>
                  )}
                  {item.captureDate && (
                    <p className="mt-0.5 flex items-center gap-1 text-[11px] text-stone-bg/80">
                      <Calendar className="h-3 w-3" />
                      {item.captureDate}
                    </p>
                  )}
                </div>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-stone-bg/20 backdrop-blur-sm">
                  <Expand className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      <Lightbox
        items={media}
        activeIndex={activeIndex}
        projectTitle={projectTitle}
        onClose={() => setActiveIndex(null)}
        onNavigate={(next) => setActiveIndex(next)}
      />
    </>
  );
}
