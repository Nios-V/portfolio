import { Navigation } from "@/components/Navigation";
import { SectionHeading } from "@/components/SectionHeading";
import { profile, type SectionId } from "@/content/portfolio";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useI18n } from "@/lib/i18n";

function App() {
  const { t } = useI18n();
  const active = useActiveSection();

  return (
    <>
      <Navigation active={active} />
      <main>
        <section id="home" className="flex min-h-svh items-end px-5 pt-28 pb-16 md:px-10 md:pb-20">
          <div className="mx-auto w-full max-w-7xl">
            <p className="mb-3 font-mono text-sm text-muted-foreground">{t.home.kicker}</p>
            <h1 className="font-display text-6xl font-semibold tracking-tighter md:text-8xl">
              {profile.name}
            </h1>
            <p className="mt-5 font-mono text-sm tracking-[0.25em] text-primary uppercase">
              {t.home.title}
            </p>
          </div>
        </section>
        <PlaceholderSection id="projects" kicker={t.projects.kicker} title={t.projects.heading} />
        <PlaceholderSection
          id="experience"
          kicker={t.experience.kicker}
          title={t.experience.heading}
        />
        <PlaceholderSection id="about" kicker={t.about.kicker} title={t.about.heading} />
        <PlaceholderSection id="contact" kicker={t.contact.kicker} title={t.contact.heading} />
      </main>
    </>
  );
}

function PlaceholderSection({
  id,
  kicker,
  title,
}: {
  id: SectionId;
  kicker: string;
  title: string;
}) {
  return (
    <section id={id} className="min-h-svh px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-7xl">
        <SectionHeading kicker={kicker} title={title} />
      </div>
    </section>
  );
}

export default App;
