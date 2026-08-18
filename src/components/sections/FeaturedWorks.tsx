import { motion } from "framer-motion";
import { SectionHeading } from "../ui/SectionHeading";

// Placeholder — troque por cases reais (imagem/vídeo em /public/backgrounds/).
const WORKS = [
  { title: "Luxury Fashion", tag: "Branding" },
  { title: "Tech Innovation", tag: "Web Design" },
  { title: "Travel the World", tag: "Social Media" },
  { title: "Beauty & Care", tag: "Landing Page" },
];

export function FeaturedWorks() {
  return (
    <section id="projetos" className="relative py-24">
      <div className="section-shell">
        <SectionHeading eyebrow="Trabalhos em destaque" className="mb-10">
          Marcas reais.{" "}
          <span className="text-primary-glow">Resultados reais.</span>
        </SectionHeading>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WORKS.map((w, i) => (
            <motion.div
              key={w.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group relative aspect-[3/4] overflow-hidden rounded-card border border-white/8 bg-surface"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent opacity-60 transition-opacity group-hover:opacity-90" />
              <div className="absolute bottom-4 left-4 right-4">
                <span className="text-[10px] uppercase tracking-widest text-primary-glow">
                  {w.tag}
                </span>
                <h3 className="text-sm font-semibold">{w.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
