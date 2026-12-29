"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type Lang = "en" | "ta";

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => {},
  toggleLang: () => {},
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("bhavani-lang");
      if (saved === "en" || saved === "ta") {
        setLangState(saved);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem("bhavani-lang", next);
    } catch {
      // ignore
    }
  };

  const toggleLang = () => setLang(lang === "en" ? "ta" : "en");

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang }}>
      <div className={lang === "ta" ? "font-tamil" : ""}>{children}</div>
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
