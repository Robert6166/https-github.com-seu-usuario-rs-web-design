import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { Button } from "../ui/Button";
import { openWhatsApp } from "../../lib/whatsapp";
import { useMediaQuery } from "../../lib/useMediaQuery";

export function Hero() {
  const isMobile = useMediaQuery("(max-width: 767px)");
  const src = isMobile ? "/hero/hero-mobile.mp4" : "/hero/hero.mp4";
  const poster = isMobile
    ? "/hero/hero-mobile-poster.jpg"
    : "/hero/hero-poster.jpg";

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden">
      {/* Vídeo full-bleed cobrindo toda a hero (Google Flow). */}
      <video
        key={src}
        className="absolute inset-0 -z-20 h-full w-full object-cover [object-position:60%_30%] md:[object-position:center_35%]"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster={poster}
        src={src}
      />

      {/* Overlay leve: escurece só o canto esquerdo (onde fica o texto) e
          deixa a figura/esfera à direita totalmente nítida. Fade sutil no
          rodapé só p/ emendar na próxima seção. */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-bg via-bg/60 to-transparent md:from-bg md:via-bg/50 md:to-transparent md:to-[70%]" />
      {/* Mobile: gradiente vertical forte cobrindo a área do texto (metade de
          baixo). Desktop: só um fade fino no rodapé. */}
      <div className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-gradient-to-t from-bg via-bg/70 to-transparent md:h-24 md:via-transparent" />

      {/* Conteúdo sobreposto, alinhado à esquerda. */}
      <div className="section-shell w-full pt-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-xl"
        >
          <h1 className="font-display text-[2rem] font-bold leading-[1.05] sm:text-6xl lg:text-7xl">
            SITES E
            <br />
            <span className="text-primary-glow drop-shadow-[0_0_25px_rgba(251,146,60,0.35)]">
              LANDING PAGES
            </span>
            <br />
            QUE VENDEM
          </h1>
          <p className="mt-4 text-sm font-medium uppercase tracking-wide text-text-muted">
            Design. Performance. Conversão.
          </p>
          <p className="mt-5 max-w-md text-text-muted">
            Criação de sites e landing pages modernos, rápidos e persuasivos —
            feitos pra transformar visitantes em clientes de verdade.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button onClick={() => openWhatsApp("Olá! Quero um site que venda. Pode me ajudar?")}>
              Quero meu site
            </Button>
            <a href="#projetos">
              <Button variant="ghost">
                <Play size={16} />
                Ver projetos
              </Button>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
