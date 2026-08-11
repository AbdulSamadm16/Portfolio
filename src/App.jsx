import React from "react";
import { ThemeProvider } from "./context/ThemeContext";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const App = () => {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-slate-950 text-slate-100 bg-grid-pattern relative selection:bg-cyan-500/30 selection:text-cyan-200 transition-colors duration-300">
        
        {/* Navbar Header */}
        <Navbar />

        {/* Main Content Sections */}
        <main>
          <Hero />
          <About />
          <Projects />
          <Skills />
          <Experience />
          <Contact />
        </main>

        {/* Footer */}
        <Footer />

      </div>
    </ThemeProvider>
  );
};

export default App;
