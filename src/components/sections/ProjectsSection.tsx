import type { ReactNode } from "react";
import { SectionHeading } from "@/components/SectionHeading";
import { projects, type Project } from "@/content/projects";
import { useI18n } from "@/lib/i18n";

export function ProjectsSection() {
  const { t } = useI18n();

  return (
    <section id="projects" className="px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-7xl">
        <SectionHeading kicker={t.projects.kicker} title={t.projects.heading} />
        <div className="space-y-24 md:space-y-36">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} number={index + 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, number }: { project: Project; number: number }) {
  const { t, lang } = useI18n();

  return (
    <article className="grid grid-cols-1 gap-10 border-t border-border pt-10 md:grid-cols-12 md:gap-12">
      <header className="md:col-span-5">
        <p className="font-mono text-xs text-muted-foreground">
          <span className="text-primary">{String(number).padStart(2, "0")}</span> — {project.year}
        </p>
        <h3 className="mt-4 font-display text-5xl font-semibold tracking-tighter md:text-6xl">
          {project.title}
        </h3>
        <p className="mt-5 text-lg leading-relaxed text-foreground/85">{project.summary[lang]}</p>
        <ul aria-label={t.projects.stack} className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-full bg-card px-3 py-1 font-mono text-xs text-secondary"
            >
              {tech}
            </li>
          ))}
        </ul>
        <div className="mt-7 flex gap-5 font-mono text-xs tracking-widest uppercase">
          {project.repo && <ExternalLink href={project.repo}>{t.projects.repo}</ExternalLink>}
          {project.demo && <ExternalLink href={project.demo}>{t.projects.demo}</ExternalLink>}
        </div>
      </header>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:col-span-7">
        <Block label={t.projects.problem}>
          <p>{project.problem[lang]}</p>
        </Block>
        <Block label={t.projects.role}>
          <p>{project.role[lang]}</p>
        </Block>
        <div className="sm:col-span-2">
          <Block label={t.projects.decisions}>
            <ol className="list-decimal space-y-3 pl-5 marker:font-mono marker:text-xs marker:text-primary">
              {project.decisions[lang].map((decision) => (
                <li key={decision}>{decision}</li>
              ))}
            </ol>
          </Block>
        </div>
        {project.diagram && (
          <div className="sm:col-span-2">
            <Block label={t.projects.architecture}>
              <pre className="overflow-x-auto rounded-lg border border-border bg-card/80 p-5 font-mono text-[11px] leading-relaxed text-secondary md:text-xs">
                {project.diagram}
              </pre>
            </Block>
          </div>
        )}
      </div>
    </article>
  );
}

function Block({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <h4 className="mb-3 font-mono text-[11px] tracking-[0.2em] uppercase">{label}</h4>
      <div className="leading-relaxed text-muted-foreground">{children}</div>
    </div>
  );
}

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  const { t } = useI18n();

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="underline decoration-primary underline-offset-4 hover:text-secondary"
    >
      {children} <span aria-hidden="true">↗</span>
      <span className="sr-only">({t.a11y.external})</span>
    </a>
  );
}
