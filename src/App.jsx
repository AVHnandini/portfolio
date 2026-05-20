import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ThemeToggle from './components/ThemeToggle';
import ParticleBg from './components/ParticleBg';
import LoadingScreen from './components/LoadingScreen';

function App() {
  const [loading, setLoading] = useState(true);
  const [isDark, setIsDark] = useState(true); // Premium dark mode by default

  useEffect(() => {
    // Synchronize HTML element classes with theme selection
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
  }, [isDark]);

  if (loading) {
    return <LoadingScreen onComplete={() => setLoading(false)} />;
  }

  return (
    <div className="relative min-h-screen transition-colors duration-500 overflow-x-hidden selection:bg-blue-500 selection:text-white bg-slate-50 dark:bg-[#030209]">
      {/* High-Performance Canvas Particles Background */}
      <ParticleBg isDark={isDark} />

      {/* Floating Theme Sunshine/Moon Switch */}
      <ThemeToggle isDark={isDark} setIsDark={setIsDark} />

      {/* Navigation Bar */}
      <Navbar />
      
      {/* Core Portfolio Sections */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Achievements />
        <Certifications />
        <Contact />
      </main>

      {/* Footer Section */}
      <Footer />
    </div>
  );
}

export default App;
