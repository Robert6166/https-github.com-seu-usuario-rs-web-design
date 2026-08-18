import { PROCESS } from "../../lib/constants";
import { SectionHeading } from "../ui/SectionHeading";
import { GlassCard } from "../ui/GlassCard";

export function Process() {
  return (
    <section id="mecanismo" className="relative py-24">
      <div className="section-shell">
        <SectionHeading eyebrow="Como funciona" className="mb-12 max-w-2xl">
          Do briefing ao ar,{" "}
          <span className="text-primary-glow">um processo claro</span>
        </SectionHeading>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((p, i) => (
            <GlassCard
              key={p.step}
              icon={p.icon}
              title={p.title}
              desc={p.desc}
              badge={p.step}
              delay={i * 0.08}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
