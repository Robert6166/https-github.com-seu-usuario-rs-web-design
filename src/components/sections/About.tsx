import { motion } from "framer-motion";
import { CheckCircle2, Image as ImageIcon } from "lucide-react";
import { ABOUT_POINTS } from "../../lib/constants";
import { SectionHeading } from "../ui/SectionHeading";
import { Button } from "../ui/Button";
import { openWhatsApp } from "../../lib/whatsapp";

export function About() {
  return (
    <section id="sobre" className="relative py-24">
      <div className="section-shell grid items-center gap-12 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid aspect-[4/3] place-items-center overflow-hidden rounded-card border border-white/8 bg-gradient-to-br from-surface-2 to-surface"
        >
          {/* Placeholder da foto (entra depois em /backgrounds/sobre-foto.webp) */}
          <div className="flex flex-col items-center gap-2 text-text-muted/50">
            <ImageIcon size={40} />
            <span className="text-xs">Sua foto aqui</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeading eyebrow="Quem somos">
            Sites feitos pra{" "}
            <span className="text-primary-glow">vender</span>
          </SectionHeading>
          <p className="mt-4 text-text-muted">
            A RS Web Design é o estúdio de Robert Silveira, especializado em criar
            sites e landing pages que unem design de alto nível, performance e
            persuasão — pra sua marca não só aparecer, mas converter.
          </p>

          <ul className="mt-6 space-y-3">
            {ABOUT_POINTS.map((p) => (
              <li key={p} className="flex items-center gap-3 text-sm">
                <CheckCircle2 size={18} className="text-primary-glow" />
                {p}
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <Button onClick={() => openWhatsApp("Olá, Robert! Vi seu site e quero conversar sobre um projeto.")}>
              Fale comigo
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
