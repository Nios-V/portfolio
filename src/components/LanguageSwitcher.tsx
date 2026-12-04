import type { Lang } from "@/content/portfolio";
import { useI18n } from "@/lib/i18n";

const OPTIONS: { value: Lang; label: string; name: string }[] = [
  { value: "en", label: "EN", name: "English" },
  { value: "es", label: "ES", name: "Español" },
];

export function LanguageSwitcher() {
  const { lang, setLang, t } = useI18n();

  return (
    <div
      role="group"
      aria-label={t.a11y.language}
      className="flex items-center gap-1 rounded-full border border-border p-0.5 font-mono text-xs"
    >
      {OPTIONS.map((option) => {
        const active = option.value === lang;
        return (
          <button
            key={option.value}
            type="button"
            lang={option.value}
            aria-label={option.name}
            aria-pressed={active}
            onClick={() => setLang(option.value)}
            className={`rounded-full px-2.5 py-1 transition-colors focus-visible:outline-secondary focus-visible:outline-neutral-100 ${
              active
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
