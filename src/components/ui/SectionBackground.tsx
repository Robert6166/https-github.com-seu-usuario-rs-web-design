import { useMediaQuery } from "../../lib/useMediaQuery";

interface SectionBackgroundProps {
  /** Imagem landscape (desktop). Ex: /backgrounds/sobre-bg.webp */
  desktop: string;
  /** Imagem portrait (mobile). Ex: /backgrounds/sobre-bg-mobile.webp */
  mobile: string;
  /** Escurecimento geral p/ legibilidade (0–100). Padrão 50. */
  dim?: number;
}

/**
 * Fundo de seção com continuidade visual:
 * - Escolhe desktop/mobile conforme a tela (só um carrega).
 * - Gradiente no topo e na base p/ emendar com as seções vizinhas (sem corte).
 * - Overlay de escurecimento p/ o texto continuar legível.
 * Requer que a <section> pai seja `relative overflow-hidden`.
 */
export function SectionBackground({
  desktop,
  mobile,
  dim = 50,
}: SectionBackgroundProps) {
  const isMobile = useMediaQuery("(max-width: 767px)");
  const src = isMobile ? mobile : desktop;

  return (
    <>
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{ backgroundImage: `url(${src})` }}
      />
      {/* Emenda com a seção anterior (topo) e a seguinte (base) */}
      <div className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-bg to-transparent" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-bg to-transparent" />
      {/* Escurecimento geral */}
      <div
        className="absolute inset-0 -z-10 bg-bg"
        style={{ opacity: dim / 100 }}
      />
    </>
  );
}
