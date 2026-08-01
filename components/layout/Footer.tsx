import { site } from "@/content/cv";
import { SocialLinks } from "@/components/ui/SocialLinks";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-10">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-3 px-6 text-center text-sm text-muted">
        <SocialLinks className="justify-center" />
        <p>
          © {year} {site.name}
        </p>
        <a
          href={`mailto:${site.email}`}
          className="text-accent hover:underline"
        >
          {site.email}
        </a>
      </div>
    </footer>
  );
}
