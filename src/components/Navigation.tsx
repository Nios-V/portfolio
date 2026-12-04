import { useState } from "react";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { profile, SECTIONS, type SectionId } from "@/content/portfolio";
import { useI18n } from "@/lib/i18n";

export function Navigation({ active }: { active: SectionId }) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);

  const links = SECTIONS.map((id, i) => {
    const current = id === active;
    return (
      <li key={id}>
        <a
          href={`#${id}`}
          onClick={() => setOpen(false)}
          aria-current={current ? "true" : undefined}
          className={`flex items-baseline gap-1.5 font-mono text-xs tracking-[0.18em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-secondary ${
            current ? "text-foreground" : "text-muted-foreground hover:text-secondary"
          }`}
        >
          <span className={current ? "text-primary" : "text-muted-foreground/60"}>0{i}</span>
          {t.nav[id]}
        </a>
      </li>
    );
  });

  return (
    <header className="fixed inset-x-0 top-0 z-30 bg-linear-to-b from-background via-background/80 to-transparent">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 md:px-10 md:py-6">
        <a href="#home" className="font-mono text-sm">
          <span className="text-primary">{profile.handle}</span>
          <span className="animate-blink text-secondary motion-reduce:animate-none">_</span>
        </a>

        <ul className="hidden items-center gap-7 md:flex">{links}</ul>

        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.a11y.close : t.a11y.menu}
            onClick={() => setOpen((wasOpen) => !wasOpen)}
            className="font-mono text-xs tracking-widest uppercase md:hidden"
          >
            {open ? "[ x ]" : "[ ≡ ]"}
          </button>
        </div>
      </nav>

      {open && (
        <ul
          id="mobile-menu"
          className="flex flex-col gap-5 border-y border-border bg-background px-5 py-6 md:hidden"
        >
          {links}
        </ul>
      )}
    </header>
  );
}
