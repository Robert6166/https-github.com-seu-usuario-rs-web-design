Coloque aqui os arquivos da animação do HERO (exportada do Google Flow):

  hero.webm         → versão comprimida (preferencial, menor peso)
  hero.mp4          → fallback para navegadores sem suporte a webm
  hero-poster.jpg   → 1º frame estático (evita tela preta enquanto carrega)

O componente src/components/sections/Hero.tsx já referencia esses nomes.
Otimize o peso: o hero animado é o maior risco de LCP.
