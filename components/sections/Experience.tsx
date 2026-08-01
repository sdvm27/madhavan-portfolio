import { experience } from "@/content/cv";
import { Section } from "@/components/ui/Section";
import { TimelineCard } from "@/components/ui/TimelineCard";

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="list-none">
        {experience.map((entry, i) => (
          <TimelineCard
            key={`${entry.period}-${entry.title}`}
            entry={entry}
            isLast={i === experience.length - 1}
          />
        ))}
      </ol>
    </Section>
  );
}
