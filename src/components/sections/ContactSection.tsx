import { SocialLinks } from "@/components/SocialLinks";
import { profile } from "@/content/portfolio";
import { useI18n } from "@/lib/i18n";

export function ContactSection() {
  const { t } = useI18n();

  return (
    <section id="contact" className="flex min-h-svh flex-col px-5 pt-28 pb-10 md:px-10">
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center">
        <p className="mb-4 font-mono text-xs tracking-[0.2em] text-primary uppercase">
          {t.contact.kicker}
        </p>
        <h2 className="max-w-2xl font-display text-5xl leading-[0.92] font-semibold tracking-tighter md:text-8xl">
          {t.contact.heading}
        </h2>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
          {t.contact.text}
        </p>
        <a
          href={`mailto:${profile.email}`}
          className="mt-10 w-fit font-display text-2xl underline decoration-primary decoration-2 underline-offset-8 hover:text-secondary md:text-4xl"
        >
          {profile.email}
        </a>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="rounded-full bg-primary px-5 py-2.5 font-mono text-xs tracking-widest text-primary-foreground uppercase transition-transform hover:-translate-y-0.5"
          >
            {t.contact.email}
          </a>
          {profile.cvUrl && (
            <a
              href={profile.cvUrl}
              download
              className="rounded-full border border-primary px-5 py-2.5 font-mono text-xs tracking-widest uppercase hover:text-secondary"
            >
              {t.contact.cv} <span aria-hidden="true">↓</span>
            </a>
          )}
          <SocialLinks />
        </div>
        <SpeechBubble text={t.contact.bubble} />
      </div>

      <footer className="mx-auto flex w-full max-w-7xl flex-wrap justify-between gap-2 border-t border-border pt-5 font-mono text-xs text-muted-foreground">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span>{t.contact.footer}</span>
      </footer>
    </section>
  );
}

function SpeechBubble({ text }: { text: string }) {
  const line = "-".repeat(text.length + 2);
  const pad = " ".repeat(text.length + 2);
  const art = [` ${line}`, `< ${text} >`, ` ${line}`, `${pad}\\`, `${pad} \\`].join("\n");

  return (
    <pre
      aria-hidden="true"
      className="mt-14 hidden font-mono text-xs leading-tight text-secondary md:block"
    >
      {art}
    </pre>
  );
}
