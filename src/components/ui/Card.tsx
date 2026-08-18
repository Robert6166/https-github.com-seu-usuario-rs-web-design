import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`rounded-card border border-white/8 bg-surface/70 p-6 backdrop-blur-sm transition-colors duration-200 hover:border-primary/40 ${className}`}
    >
      {children}
    </div>
  );
}
