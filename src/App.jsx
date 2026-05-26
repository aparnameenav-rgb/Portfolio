import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import ParticleBackground from "./components/ParticleBackground";
import LoadingScreen from "./components/LoadingScreen";
import { useDarkMode } from "./hooks/useDarkMode";

export default function App() {
  const [theme, toggleTheme] = useDarkMode();
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {isLoading ? (
        <LoadingScreen onComplete={() => setIsLoading(false)} />
      ) : (
        <div className="relative min-h-screen">
          {/* Global Canvas Particle System */}
          <ParticleBackground />

          {/* Fixed Layout Components */}
          <Navbar theme={theme} toggleTheme={toggleTheme} />

          {/* Main Portfolio Sections */}
          <main className="relative z-10">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Contact />
          </main>

          {/* Footer & Global Scroll to Top */}
          <Footer />
          <ScrollToTop />
        </div>
      )}
    </>
  );
}
