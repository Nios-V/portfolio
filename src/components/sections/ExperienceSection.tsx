import { SectionHeading } from "@/components/SectionHeading";
import { experience, type Job } from "@/content/experience";
import { useI18n } from "@/lib/i18n";

export function ExperienceSection() {
  const { t } = useI18n();

  return (
    <section id="experience" className="px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-7xl md:pl-[38%]">
        <SectionHeading kicker={t.experience.kicker} title={t.experience.heading} />
        <ol className="border-l border-border">
          {experience.map((job) => (
            <JobItem key={`${job.company}-${job.start}`} job={job} />
          ))}
        </ol>
      </div>
    </section>
  );
}

function JobItem({ job }: { job: Job }) {
  const { t, lang } = useI18n();

  return (
    <li className="relative pb-14 pl-8 last:pb-0 md:pl-12">
      <span
        aria-hidden="true"
        className="absolute top-2 -left-[5px] size-2.5 rounded-full bg-primary ring-4 ring-background"
      />
      <p className="font-mono text-xs tracking-[0.2em] text-secondary uppercase">
        {job.start === job.end ? job.start : `${job.start} — ${job.end ?? t.experience.present}`}
      </p>
      <h3 className="mt-2 font-display text-3xl font-semibold tracking-tight">{job.role[lang]}</h3>
      <p className="font-mono text-sm text-muted-foreground">@ {job.company}</p>
      <div className="mt-5 grid gap-6 sm:grid-cols-2">
        <List label={t.experience.responsibilities} items={job.responsibilities[lang]} />
        <List label={t.experience.contributions} items={job.contributions[lang]} />
      </div>
      {job.stack.length > 0 && (
        <p className="mt-5 font-mono text-xs text-muted-foreground">
          {job.stack.map((tech, i) => (
            <span key={tech}>
              {i > 0 && <span className="text-primary"> / </span>}
              {tech}
            </span>
          ))}
        </p>
      )}
    </li>
  );
}

function List({ label, items }: { label: string; items: string[] }) {
  return (
    <div>
      <h4 className="mb-2 font-mono text-[11px] tracking-[0.2em] uppercase">{label}</h4>
      <ul className="space-y-1.5 text-sm leading-relaxed text-muted-foreground">
        {items.map((item) => (
          <li key={item}>
            <span aria-hidden="true" className="text-primary">
              ~{" "}
            </span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
