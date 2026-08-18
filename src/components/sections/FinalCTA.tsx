import { motion } from "framer-motion";
import { SectionHeading } from "../ui/SectionHeading";
import { LeadForm } from "../ui/LeadForm";

export function FinalCTA() {
  return (
    <section className="relative py-24">
      <div className="section-shell">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid gap-10 rounded-card border border-primary/30 bg-gradient-to-br from-surface-2 to-surface p-8 shadow-glow sm:p-12 lg:grid-cols-2 lg:items-center"
        >
          <div>
            <SectionHeading>
              Pronto pra ter um site que{" "}
              <span className="text-primary-glow">vende?</span>
            </SectionHeading>
            <p className="mt-4 text-text-muted">
              Me conta sua ideia e eu te respondo no WhatsApp com um caminho pra
              tirar seu projeto do papel. Sem compromisso.
            </p>
          </div>

          <LeadForm />
        </motion.div>
      </div>
    </section>
  );
}
