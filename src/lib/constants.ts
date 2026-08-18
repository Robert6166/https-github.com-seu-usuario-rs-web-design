import type { LucideIcon } from "lucide-react";
import {
  Globe,
  Rocket,
  Sparkles,
  ShoppingCart,
  ClipboardList,
  PenTool,
  Code2,
  Send,
} from "lucide-react";

/** Número de destino dos leads (formato internacional, só dígitos). */
export const WHATSAPP_NUMBER = "5564984281071";

/** Redes / contato */
export const CONTACT = {
  instagram: "https://instagram.com/robertsilveira.ia",
  email: "robertpblank2@hotmail.com",
  location: "Brasil",
};

/** Bullets do "Quem somos". */
export const ABOUT_POINTS = [
  "Design moderno e exclusivo",
  "Performance e carregamento rápido",
  "Foco em conversão e vendas",
  "Otimizado para o Google (SEO)",
];

/** Problema → Solução. */
export const PROBLEMS = [
  "Site amador que passa desconfiança",
  "Lento — o visitante desiste antes de carregar",
  "Não aparece nas buscas do Google",
  "Bonito, mas não gera contato nem venda",
  "Quebrado ou difícil de usar no celular",
];

export const SOLUTIONS_RS = [
  "Design profissional que transmite autoridade",
  "Performance otimizada, carrega em segundos",
  "Estruturado para SEO desde a base",
  "Copy e layout pensados para converter",
  "100% responsivo, perfeito no celular",
];

/** O que criamos (soluções oferecidas). */
export const SOLUTIONS: { icon: LucideIcon; title: string; desc: string }[] = [
  {
    icon: Globe,
    title: "Sites institucionais",
    desc: "Presença profissional que fortalece sua marca e gera credibilidade.",
  },
  {
    icon: Rocket,
    title: "Landing pages",
    desc: "Páginas de vendas focadas em um objetivo: transformar visitante em cliente.",
  },
  {
    icon: Sparkles,
    title: "Animações & Motion",
    desc: "Animações e micro-interações que dão vida e sofisticação ao seu site.",
  },
  {
    icon: ShoppingCart,
    title: "E-commerce & Lojas",
    desc: "Lojas virtuais completas pra você vender online com segurança.",
  },
];

/** Tecnologias exibidas no carrossel. */
export const TECHNOLOGIES = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Vite",
  "Framer Motion",
  "GSAP",
  "Node.js",
  "Figma",
  "Vercel",
];

/** Mecanismo — como funciona (processo). */
export const PROCESS: { icon: LucideIcon; step: string; title: string; desc: string }[] = [
  {
    icon: ClipboardList,
    step: "01",
    title: "Briefing & Estratégia",
    desc: "Entendo seu negócio, objetivos e público antes de qualquer traço.",
  },
  {
    icon: PenTool,
    step: "02",
    title: "Design exclusivo",
    desc: "Crio o layout sob medida, focado em identidade e conversão.",
  },
  {
    icon: Code2,
    step: "03",
    title: "Desenvolvimento",
    desc: "Codifico com tecnologia de ponta: rápido, responsivo e seguro.",
  },
  {
    icon: Send,
    step: "04",
    title: "Lançamento & Otimização",
    desc: "Publico, otimizo para o Google e acompanho os resultados.",
  },
];

/** Dúvidas frequentes (quebra de objeções + educação). */
export const FAQ = [
  {
    q: "Por que eu preciso de uma página de vendas persuasiva?",
    a: "Um site bonito não basta. Uma página persuasiva guia o visitante até a ação — comprar ou entrar em contato — aumentando suas vendas sem precisar aumentar o tráfego. É o que separa um site que só 'existe' de um que trabalha por você.",
  },
  {
    q: "Quanto tempo leva pra ficar pronto?",
    a: "Depende do escopo. Uma landing page costuma sair em poucos dias; um site institucional completo leva um pouco mais. Passo o prazo exato no orçamento.",
  },
  {
    q: "Quanto custa um site?",
    a: "O valor varia conforme o tamanho e a complexidade do projeto. Me chama no WhatsApp que eu monto um orçamento sob medida, sem compromisso.",
  },
  {
    q: "Meu site vai aparecer no Google?",
    a: "Sim. Construo todos os projetos com boas práticas de SEO desde a base, pra você ter chance real de ranquear e ser encontrado.",
  },
  {
    q: "Funciona bem no celular?",
    a: "Sempre. Todos os sites são 100% responsivos e testados pra ficarem perfeitos em qualquer tela.",
  },
  {
    q: "Vou conseguir editar meu site depois?",
    a: "Sim. Entrego com orientação de uso e ofereço planos de manutenção caso você prefira que eu cuide das atualizações.",
  },
];
