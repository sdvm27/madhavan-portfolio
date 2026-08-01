import { education } from "@/content/cv";
import { Section } from "@/components/ui/Section";

export function Education() {
  return (
    <Section id="education" title="Education">
      <ul className="space-y-6">
        {education.map((item) => (
          <li
            key={item.degree + item.period}
            className="rounded-lg border border-border bg-surface p-5"
          >
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="font-semibold text-foreground">{item.degree}</h3>
              {item.grade && (
                <p className="font-mono text-sm text-accent">{item.grade}</p>
              )}
            </div>
            <p className="mt-1 text-sm text-foreground">{item.institution}</p>
            <p className="font-mono text-xs text-muted">
              {item.period} · {item.location}
            </p>
            {item.details.length > 0 && (
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted">
                {item.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
