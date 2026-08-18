import { SOLUTIONS } from "../../lib/constants";
import { SectionHeading } from "../ui/SectionHeading";
import { GlassCard } from "../ui/GlassCard";

export function Services() {
  return (
    <section id="servicos" className="relative py-24">
      <div className="section-shell">
        <SectionHeading eyebrow="O que criamos" className="mb-10 text-center">
          Soluções sob medida pra{" "}
          <span className="text-primary-glow">sua marca vender</span>
        </SectionHeading>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SOLUTIONS.map((s, i) => (
            <GlassCard
              key={s.title}
              icon={s.icon}
              title={s.title}
              desc={s.desc}
              delay={i * 0.05}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
