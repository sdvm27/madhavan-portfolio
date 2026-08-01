import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  title: string;
  children: ReactNode;
  className?: string;
};

export function Section({ id, title, children, className = "" }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`scroll-mt-24 py-16 md:py-20 ${className}`}
    >
      <div className="mx-auto max-w-3xl px-6">
        <h2
          id={`${id}-heading`}
          className="font-mono text-sm font-medium uppercase tracking-widest text-accent"
        >
          {title}
        </h2>
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}
