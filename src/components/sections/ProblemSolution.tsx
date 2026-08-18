import { motion } from "framer-motion";
import { X, Check } from "lucide-react";
import { PROBLEMS, SOLUTIONS_RS } from "../../lib/constants";
import { SectionHeading } from "../ui/SectionHeading";
import { GlowBorderCard } from "../ui/GlowBorderCard";

export function ProblemSolution() {
  return (
    <section id="solucao" className="relative py-24">
      <div className="section-shell">
        <SectionHeading eyebrow="Problema & Solução" className="mb-12 max-w-2xl">
          Seu site atual está{" "}
          <span className="text-primary-glow">te fazendo perder clientes?</span>
        </SectionHeading>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Problema */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <GlowBorderCard tone="red">
              <h3 className="mb-5 text-lg font-semibold text-red-300">
                O problema
              </h3>
              <ul className="space-y-4">
                {PROBLEMS.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-sm text-text-muted">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-red-500/15 text-red-400">
                      <X size={13} />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </GlowBorderCard>
          </motion.div>

          {/* Solução */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <GlowBorderCard tone="green">
              <h3 className="mb-5 text-lg font-semibold text-emerald-300">
                A solução RS Web Design
              </h3>
              <ul className="space-y-4">
                {SOLUTIONS_RS.map((s) => (
                  <li key={s} className="flex items-start gap-3 text-sm">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-500/15 text-emerald-400">
                      <Check size={13} />
                    </span>
                    {s}
                  </li>
                ))}
              </ul>
            </GlowBorderCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
