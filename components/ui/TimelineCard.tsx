import type { ExperienceEntry } from "@/content/cv";

type TimelineCardProps = {
  entry: ExperienceEntry;
  isLast?: boolean;
};

export function TimelineCard({ entry, isLast }: TimelineCardProps) {
  return (
    <li className="relative pb-10 pl-8 last:pb-0">
      {!isLast && (
        <span
          className="absolute left-[7px] top-2 h-[calc(100%-0.5rem)] w-px bg-border"
          aria-hidden
        />
      )}
      <span
        className="absolute left-0 top-1.5 h-3.5 w-3.5 rounded-full border-2 border-accent bg-surface"
        aria-hidden
      />
      <div className="rounded-lg border border-border bg-surface p-5 shadow-sm">
        <div className="flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between">
          <h3 className="text-lg font-semibold text-foreground">{entry.title}</h3>
          <p className="font-mono text-xs text-muted">{entry.period}</p>
        </div>
        <p className="mt-1 text-sm font-medium text-foreground">
          {entry.company}
          <span className="font-normal text-muted"> · {entry.location}</span>
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted">
          {entry.bullets.map((bullet) => (
            <li key={bullet.slice(0, 48)}>{bullet}</li>
          ))}
        </ul>
      </div>
    </li>
  );
}
