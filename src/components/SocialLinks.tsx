import { profile } from "@/content/portfolio";
import { useI18n } from "@/lib/i18n";

const LINKS = [
  { label: "GitHub", href: profile.github },
  { label: "LinkedIn", href: profile.linkedin },
];

export function SocialLinks() {
  const { t } = useI18n();

  return (
    <ul className="flex flex-wrap gap-3">
      {LINKS.map((link) => (
        <li key={link.label}>
          <a
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 font-mono text-xs tracking-widest uppercase transition-colors hover:border-primary hover:text-secondary"
          >
            {link.label}
            <span aria-hidden="true" className="text-primary">
              ↗
            </span>
            <span className="sr-only">({t.a11y.external})</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
