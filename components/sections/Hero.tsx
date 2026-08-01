import { about, site } from "@/content/cv";
import { Button } from "@/components/ui/Button";
import { SocialLinks } from "@/components/ui/SocialLinks";

export function Hero() {
  return (
    <section className="border-b border-border bg-surface/50 py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-6">
        <p className="font-mono text-sm text-accent">{site.role}</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
          {site.name}
        </h1>
        <p className="mt-3 rounded-md border border-border bg-background px-3 py-2 text-sm leading-relaxed text-foreground">
          <span className="font-medium text-accent">Based in {site.location}.</span>{" "}
          {site.workAuthorization}.
        </p>
        <p className="mt-6 max-w-prose text-lg leading-relaxed text-muted">
          {about}
        </p>
        <SocialLinks className="mt-6" />
        <div className="mt-10 flex flex-wrap gap-4">
          <Button href={`mailto:${site.email}`}>Email me</Button>
          <Button href={site.cvPath} download={site.cvFileName} variant="secondary">
            Download CV
          </Button>
        </div>
      </div>
    </section>
  );
}
