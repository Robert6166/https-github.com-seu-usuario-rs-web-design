import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { Hero } from "./components/sections/Hero";
import { About } from "./components/sections/About";
import { ProblemSolution } from "./components/sections/ProblemSolution";
import { Services } from "./components/sections/Services";
import { Technologies } from "./components/sections/Technologies";
import { Process } from "./components/sections/Process";
import { FeaturedWorks } from "./components/sections/FeaturedWorks";
import { FinalCTA } from "./components/sections/FinalCTA";
import { FAQ } from "./components/sections/FAQ";
import { WhatsAppFloat } from "./components/ui/WhatsAppFloat";
import { BackgroundGroup } from "./components/ui/BackgroundGroup";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />

        {/* Fundo contínuo: apresentação → problema/solução */}
        <BackgroundGroup
          desktop="/backgrounds/sobre-bg.webp"
          mobile="/backgrounds/sobre-bg-mobile.webp"
        >
          <About />
          <ProblemSolution />
        </BackgroundGroup>

        {/* Fundo contínuo: o que criamos → tecnologias */}
        <BackgroundGroup
          desktop="/backgrounds/servicos-bg.webp"
          mobile="/backgrounds/servicos-bg-mobile.webp"
        >
          <Services />
          <Technologies />
        </BackgroundGroup>

        {/* Fundo contínuo: como funciona → projetos */}
        <BackgroundGroup
          desktop="/backgrounds/projetos-bg.webp"
          mobile="/backgrounds/projetos-bg-mobile.webp"
        >
          <Process />
          <FeaturedWorks />
        </BackgroundGroup>

        <FinalCTA />
        <FAQ />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
