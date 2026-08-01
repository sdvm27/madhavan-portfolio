import { projects } from "@/content/cv";
import { Section } from "@/components/ui/Section";

export function Projects() {
  return (
    <Section id="projects" title="Projects">
      <ul className="space-y-6">
        {projects.map((project) => (
          <li
            key={project.name}
            className="rounded-lg border border-border bg-surface p-5 shadow-sm"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-lg font-semibold">{project.name}</h3>
                {project.proprietary && (
                  <span className="rounded-full border border-border bg-background px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide text-muted">
                    Proprietary
                  </span>
                )}
              </div>
              <p className="font-mono text-xs text-muted">{project.period}</p>
            </div>
            <p className="mt-2 text-sm text-muted">{project.description}</p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted">
              {project.bullets.map((bullet) => (
                <li key={bullet.slice(0, 48)}>{bullet}</li>
              ))}
            </ul>
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
              {project.tech.map((t) => (
                <li
                  key={t}
                  className="rounded-full border border-border bg-background px-3 py-0.5 font-mono text-xs text-foreground"
                >
                  {t}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
  );
}
