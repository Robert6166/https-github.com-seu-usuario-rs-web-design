import type { IconType } from "react-icons";
import {
  TbBrandReact,
  TbBrandNextjs,
  TbBrandTypescript,
  TbBrandTailwind,
  TbBrandVite,
  TbBrandFramerMotion,
  TbBrandNodejs,
  TbBrandFigma,
  TbBrandVercel,
} from "react-icons/tb";
import { SectionHeading } from "../ui/SectionHeading";

// Todas em contorno (Tabler) pra um visual uniforme de traço glow.
const TECHS: { name: string; Icon: IconType }[] = [
  { name: "React", Icon: TbBrandReact },
  { name: "Next.js", Icon: TbBrandNextjs },
  { name: "TypeScript", Icon: TbBrandTypescript },
  { name: "Tailwind", Icon: TbBrandTailwind },
  { name: "Vite", Icon: TbBrandVite },
  { name: "Framer", Icon: TbBrandFramerMotion },
  { name: "Node.js", Icon: TbBrandNodejs },
  { name: "Figma", Icon: TbBrandFigma },
  { name: "Vercel", Icon: TbBrandVercel },
];

export function Technologies() {
  // Duplicamos pra o track sempre transbordar (o vaivém precisa de espaço).
  const loop = [...TECHS, ...TECHS];

  return (
    <section id="tecnologias" className="relative py-24">
      <div className="section-shell mb-12 text-center">
        <SectionHeading eyebrow="Tecnologias">
          Construído com o que há de{" "}
          <span className="text-primary-glow">mais moderno</span>
        </SectionHeading>
        <p className="mx-auto mt-4 max-w-xl text-text-muted">
          Uso as mesmas ferramentas das big techs pra entregar sites rápidos,
          seguros e escaláveis.
        </p>
      </div>

      {/* Faixa com fade nas bordas */}
      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="tech-scroll flex w-max gap-8 px-8">
          {loop.map((t, i) => (
            <div
              key={`${t.name}-${i}`}
              className="group flex shrink-0 flex-col items-center gap-3"
            >
              <span className="text-[11px] font-medium uppercase tracking-[0.15em] text-text-muted/70 transition-colors duration-300 group-hover:text-text">
                {t.name}
              </span>
              <div className="grid h-20 w-20 place-items-center rounded-2xl border border-white/12 bg-gradient-to-b from-white/[0.09] to-white/[0.02] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.15)] backdrop-blur-md transition-[transform,box-shadow,border-color] duration-300 group-hover:scale-110 group-hover:border-primary/40 group-hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.25),0_0_34px_-6px_rgba(251,146,60,0.7)]">
                <t.Icon className="h-9 w-9 text-[#f3ece0] drop-shadow-[0_0_6px_rgba(251,146,60,0.45)] transition-all duration-300 group-hover:text-white group-hover:drop-shadow-[0_0_16px_rgba(251,146,60,0.95)]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
