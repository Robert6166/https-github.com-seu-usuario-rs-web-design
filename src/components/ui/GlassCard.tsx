import type { LucideIcon } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

interface GlassCardProps {
  icon: LucideIcon;
  title: string;
  desc: string;
  /** Rótulo opcional no topo (ex: passo "01"). */
  badge?: string;
  /** Atraso de entrada pra escalonar a grade. */
  delay?: number;
}

// Sombras: destaque de vidro (inset) sempre; glow âmbar no estado ativo.
const restShadow = "inset 0 1px 0 0 rgba(255,255,255,0.18)";
const activeShadow =
  "inset 0 1px 0 0 rgba(255,255,255,0.28), 0 0 44px -8px rgba(251,146,60,0.6)";

export function GlassCard({ icon: Icon, title, desc, badge, delay = 0 }: GlassCardProps) {
  const reduce = useReducedMotion();

  // "active" = hover (desktop) OU toque/pressão (mobile) — mesmo gesto.
  const cardVariants = {
    rest: { y: 0, boxShadow: restShadow },
    active: { y: -4, boxShadow: activeShadow },
  };
  const iconVariants = {
    rest: { rotate: 0, scale: 1 },
    active: { rotate: reduce ? 0 : 360, scale: 1.08 },
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay }}
      className="h-full"
    >
      <motion.div
        initial="rest"
        animate="rest"
        whileHover="active"
        whileTap="active"
        variants={cardVariants}
        transition={{ duration: 0.25 }}
        className="group relative h-full overflow-hidden rounded-2xl border border-white/12 bg-gradient-to-b from-white/[0.1] to-white/[0.02] p-6 backdrop-blur-md hover:border-primary/40 active:border-primary/40"
      >
        {/* Brilho superior (bevel de vidro) */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />

        {/* Degradê âmbar que preenche o card no toque/hover */}
        <motion.div
          variants={{ rest: { opacity: 0 }, active: { opacity: 1 } }}
          transition={{ duration: 0.35 }}
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(135deg, rgba(249,115,22,0.34) 0%, rgba(251,191,36,0.16) 100%)",
          }}
        />

        {/* Conteúdo (acima do degradê) */}
        <div className="relative">
          {badge && (
            <span className="mb-4 block font-display text-4xl font-bold text-primary/25">
              {badge}
            </span>
          )}

          <motion.div
            variants={iconVariants}
            transition={{ duration: 0.7, ease: "easeInOut" }}
            className="mb-5 grid h-12 w-12 place-items-center rounded-xl border border-primary/25 bg-gradient-to-b from-primary/25 to-primary/5 text-primary-glow"
            style={{
              boxShadow:
                "inset 0 1px 0 0 rgba(255,255,255,0.25), 0 0 24px -6px rgba(251,146,60,0.6)",
            }}
          >
            <Icon size={24} strokeWidth={2} />
          </motion.div>

          <h3 className="mb-2 font-display text-lg font-semibold">{title}</h3>
          <p className="text-sm text-text-muted">{desc}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}
