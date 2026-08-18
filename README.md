# RS Web Design — Landing (Marketing Digital)

Landing page dark/roxo inspirada no mockup "Digital Marketing Solutions".
Leads via **WhatsApp** (sem backend). Baseada no `PRD-digital-marketing-site.md`.

## Stack
Vite + React 18 + TypeScript · Tailwind CSS · Framer Motion · React Hook Form + Zod · lucide-react

## Rodar localmente
```bash
npm install
npm run dev
```
Abre em http://localhost:5200

## Build
```bash
npm run build
npm run preview
```

## Estrutura
```
src/
├── components/
│   ├── layout/     Navbar, Footer
│   ├── sections/   Hero, StatsBar, About, Services, Results, FeaturedWorks, FinalCTA
│   └── ui/         Button, Card, SectionHeading, LeadForm, WhatsAppFloat
├── lib/            constants, whatsapp (deep link), validation (zod)
└── styles/         globals.css
public/
├── hero/           animação do hero (Google Flow)
└── backgrounds/    artes das seções (GPT)
```

## Segurança (resumo do PRD §5)
- Sem backend / sem armazenamento → leads vão direto ao WhatsApp.
- Form validado com Zod + honeypot anti-bot.
- Deep link montado com `encodeURIComponent`, destino fixo, `noopener noreferrer`.
- Headers de segurança em `vercel.json` (CSP, HSTS, X-Frame-Options, etc).

## Configurar
- Número do WhatsApp: `src/lib/constants.ts` → `WHATSAPP_NUMBER`
- Textos/serviços/métricas: `src/lib/constants.ts`
- Assets: `public/hero/` e `public/backgrounds/` (ver READMEs dentro)

## Deploy
Vercel (importar o repo). `vercel.json` já aplica os headers de segurança.
```

