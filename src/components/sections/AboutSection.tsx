import type { ReactNode } from "react";
import { SectionHeading } from "@/components/SectionHeading";
import { profile } from "@/content/portfolio";
import { useI18n } from "@/lib/i18n";

export function AboutSection() {
  const { t } = useI18n();
  const about = t.about;

  return (
    <section id="about" className="px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-7xl">
        <SectionHeading kicker={about.kicker} title={about.heading} />
        <p className="max-w-3xl font-display text-2xl leading-snug md:text-4xl">
          {about.background}
        </p>

        <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-3">
          <Item label={about.labels.approach}>
            <p>{about.approach}</p>
          </Item>
          <Item label={about.labels.interests}>
            <Tags items={about.interests} />
          </Item>
          <Item label={about.labels.tools}>
            <Tags items={profile.tools} />
          </Item>
          <Item label={about.labels.explore}>
            <Tags items={about.explore} />
          </Item>
          <div className="md:col-span-2">
            <Item label={about.labels.looking}>
              <p className="text-lg text-foreground/85">{about.looking}</p>
            </Item>
          </div>
        </div>
      </div>
    </section>
  );
}

function Item({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="border-t border-border pt-5">
      <h3 className="mb-4 font-mono text-[11px] tracking-[0.2em] text-primary uppercase">
        {label}
      </h3>
      <div className="leading-relaxed text-muted-foreground">{children}</div>
    </div>
  );
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full border border-border bg-card/70 px-3 py-1 text-sm text-foreground"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
