import type { ReactNode } from "react";
import { useMediaQuery } from "../../lib/useMediaQuery";

interface BackgroundGroupProps {
  /** Imagem landscape (desktop). */
  desktop: string;
  /** Imagem portrait (mobile). */
  mobile: string;
  /** Escurecimento geral p/ legibilidade (0–100). Padrão 55. */
  dim?: number;
  children: ReactNode;
}

/**
 * Agrupa DUAS ou mais seções sob UM único fundo contínuo.
 * Assim a mesma imagem cobre o par sem "corte" no meio — a emenda some.
 * Só há gradiente de transição no topo e na base do grupo (não entre as seções).
 */
export function BackgroundGroup({
  desktop,
  mobile,
  dim = 55,
  children,
}: BackgroundGroupProps) {
  const isMobile = useMediaQuery("(max-width: 767px)");
  const src = isMobile ? mobile : desktop;

  // Desktop: uma imagem cobre o grupo (cover).
  // Mobile: preenche a largura e repete na vertical — as brasas aparecem ao
  // longo de toda a altura e a emenda some (topo/base das artes são escuros).
  const bgStyle = isMobile
    ? {
        backgroundImage: `url(${src})`,
        backgroundSize: "100% auto",
        backgroundRepeat: "repeat-y",
        backgroundPosition: "top center",
      }
    : {
        backgroundImage: `url(${src})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      };

  return (
    <div className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-20" style={bgStyle} />
      {/* Emenda com a seção anterior (topo) e a seguinte (base) do grupo */}
      <div className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-bg to-transparent" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-bg to-transparent" />
      {/* Escurecimento geral */}
      <div
        className="absolute inset-0 -z-10 bg-bg"
        style={{ opacity: dim / 100 }}
      />
      {children}
    </div>
  );
}
