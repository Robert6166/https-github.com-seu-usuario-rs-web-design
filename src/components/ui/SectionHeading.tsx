import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  children: ReactNode;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  children,
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={className}>
      {eyebrow && (
        <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-primary-glow">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl font-bold leading-tight sm:text-4xl">
        {children}
      </h2>
    </div>
  );
}
