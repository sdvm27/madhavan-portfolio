import type { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "ghost";
  download?: string;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
};

const variants = {
  primary:
    "bg-accent text-white hover:bg-accent-hover dark:text-background",
  secondary:
    "border border-border bg-surface text-foreground hover:border-accent hover:text-accent",
  ghost: "text-foreground hover:text-accent",
};

export function Button({
  children,
  href,
  variant = "primary",
  download,
  className = "",
  onClick,
  type = "button",
  disabled,
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-md px-5 py-2.5 text-sm font-medium transition-colors disabled:opacity-50";

  if (href) {
    return (
      <a
        href={href}
        download={download}
        className={`${base} ${variants[variant]} ${className}`}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
