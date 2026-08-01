import { about } from "@/content/cv";
import { Section } from "@/components/ui/Section";

export function About() {
  return (
    <Section id="about" title="About">
      <p className="text-lg leading-relaxed text-muted">{about}</p>
    </Section>
  );
}
