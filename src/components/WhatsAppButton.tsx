"use client";

import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { getWhatsAppUrl } from "@/data/site";
import { useLanguage } from "./LanguageProvider";

export function WhatsAppButton() {
  const { lang } = useLanguage();

  return (
    <motion.a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Connect on WhatsApp"
      initial={{ opacity: 0, scale: 0.85, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.4 }}
      whileHover={{ y: -3, scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#1E8E4A] px-4 py-3 text-sm font-medium text-white shadow-[0_8px_28px_rgba(28,27,24,0.22)] transition-colors hover:bg-[#19783E] sm:bottom-6 sm:right-6"
    >
      <MessageCircle className="h-5 w-5 fill-white/15" />
      <span className="hidden sm:inline">
        {lang === "ta" ? "WhatsApp தொடர்பு" : "WhatsApp Us"}
      </span>
    </motion.a>
  );
}
