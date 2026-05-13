import { Footer } from "../components/layout/Footer";
import { Navbar } from "../components/layout/Navbar";
import { Contact } from "../components/sections/Contact";
import FeaturedProject from "../components/sections/FeaturedProject.jsx";
import { Hero } from "../components/sections/Hero";
import { Hosting } from "../components/sections/Hosting";
import { Journey } from "../components/sections/Journey";
import { Projects } from "../components/sections/Projects";
import { Skills } from "../components/sections/Skills";
import { LanguageProvider } from "../hooks/useLanguage";
import { ThemeProvider } from "../hooks/useTheme";

export function PortfolioApp() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="page-shell">
          <div className="aurora-bg" />
          <div className="grid-overlay" />
          <Navbar />
          <main>
            <Hero />
            <FeaturedProject />
            <Skills />
            <Projects />
            <Hosting />
            <Journey />
            <Contact /> 
          </main>
          <Footer />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}
