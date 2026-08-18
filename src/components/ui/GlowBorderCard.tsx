import type { ReactNode } from "react";

type Tone = "red" | "green";

interface GlowBorderCardProps {
  tone: Tone;
  children: ReactNode;
  className?: string;
}

const TONES: Record<
  Tone,
  { arc: string; glow: string; panel: string; tint: string }
> = {
  red: {
    arc: "#f87171",
    glow: "rgba(239,68,68,0.55)",
    panel: "#0d0706",
    tint: "linear-gradient(155deg, rgba(239,68,68,0.16) 0%, rgba(239,68,68,0.02) 45%, transparent 70%)",
  },
  green: {
    arc: "#34d399",
    glow: "rgba(16,185,129,0.5)",
    panel: "#060d0b",
    tint: "linear-gradient(155deg, rgba(16,185,129,0.14) 0%, rgba(16,185,129,0.02) 45%, transparent 70%)",
  },
};

/**
 * Card com uma luz que gira em volta da borda (border beam) + halo brilhante.
 * `tone` controla a cor (red = problema, green = solução).
 */
export function GlowBorderCard({ tone, children, className = "" }: GlowBorderCardProps) {
  const t = TONES[tone];
  const arcBg = `conic-gradient(from 0deg, transparent 0deg, ${t.arc} 25deg, transparent 80deg, transparent 200deg, ${t.arc} 230deg, transparent 285deg)`;
  const glowBg = `conic-gradient(from 0deg, transparent 0deg, ${t.glow} 40deg, transparent 110deg, transparent 210deg, ${t.glow} 260deg, transparent 320deg)`;

  return (
    <div className={`relative h-full ${className}`}>
      {/* Halo externo (borrado) */}
      <div className="pointer-events-none absolute -inset-1 -z-10 overflow-hidden rounded-[1.9rem]">
        <div
          className="border-spin absolute left-1/2 top-1/2 aspect-square w-[175%] opacity-70 blur-md"
          style={{ backgroundImage: glowBg }}
        />
      </div>

      {/* Borda giratória (nítida) */}
      <div className="relative isolate h-full overflow-hidden rounded-[1.75rem] p-[1.5px]">
        <div
          className="border-spin absolute left-1/2 top-1/2 -z-10 aspect-square w-[175%]"
          style={{ backgroundImage: arcBg }}
        />
        {/* Painel de conteúdo (opaco, esconde o giro no centro) */}
        <div
          className="relative h-full overflow-hidden rounded-[1.65rem] p-7"
          style={{ background: t.panel }}
        >
          {/* Tinta de cor sobre o painel */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{ backgroundImage: t.tint }}
          />
          <div className="relative">{children}</div>
        </div>
      </div>
    </div>
  );
}
