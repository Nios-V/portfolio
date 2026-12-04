import { useEffect, useState, type ReactNode } from "react";
import { ui, type Lang } from "@/content/portfolio";
import { I18nContext } from "@/lib/i18n";

const STORAGE_KEY = "lang";

function getInitialLang(): Lang {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === "en" || saved === "es") return saved;
  return navigator.language.startsWith("es") ? "es" : "en";
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(getInitialLang);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang;
  }, [lang]);

  return <I18nContext value={{ lang, setLang, t: ui[lang] }}>{children}</I18nContext>;
}
