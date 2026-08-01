import { site } from "@/content/cv";

const links = [
  { href: site.github, label: "GitHub" },
  { href: site.linkedin, label: "LinkedIn" },
] as const;

export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul
      className={`flex flex-wrap items-center gap-4 ${className}`}
      aria-label="Social profiles"
    >
      {links.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-accent underline-offset-2 hover:underline"
          >
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
