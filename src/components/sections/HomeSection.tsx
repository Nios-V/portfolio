import { SocialLinks } from "@/components/SocialLinks";
import { useI18n } from "@/lib/i18n";
import { profile } from "@/content/portfolio";

export function HomeSection() {
  const { t } = useI18n();

  return (
    <section
      id="home"
      className="flex min-h-svh items-end px-5 pt-28 pb-16 md:px-10 md:pb-20 relative"
    >
      <div className="pointer-events-none absolute inset-0 bg-linear-to-tr from-background via-background/30 to-transparent" />
      <div className="mx-auto w-full max-w-7xl relative">
        <p className="mb-3 font-mono text-sm text-muted-foreground">{t.home.kicker}</p>
        <h1 className="font-display text-6xl leading-[0.88] font-semibold tracking-tighter sm:text-7xl md:text-[8.5rem]">
          {profile.name.split(" ").map((word) => (
            <span key={word} className="block">
              {word}
            </span>
          ))}
        </h1>
        <p className="mt-5 font-mono text-sm tracking-[0.25em] text-primary uppercase">
          {t.home.title}
        </p>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-muted-foreground">
          {t.home.intro}
        </p>
        <div className="mt-8">
          <SocialLinks />
        </div>
        <a
          href="#projects"
          className="mt-14 inline-flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase hover:text-secondary"
        >
          <span
            aria-hidden="true"
            className="inline-block animate-cue text-primary motion-reduce:animate-none"
          >
            ↓
          </span>
          {t.home.scroll}
        </a>
      </div>
    </section>
  );
}
