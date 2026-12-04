import { createContext, useContext } from "react";
import type { Lang, UI } from "@/content/portfolio";

type I18nValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: UI;
};

export const I18nContext = createContext<I18nValue | null>(null);

export function useI18n() {
  const value = useContext(I18nContext);
  if (!value) throw new Error("useI18n must be used inside <I18nProvider>");
  return value;
}
