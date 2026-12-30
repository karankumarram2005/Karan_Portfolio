import { useState } from 'react';
import Navbar from './components/layout/Navbar';
import CustomCursor from './components/layout/CustomCursor';
import Footer from './components/layout/Footer';
import Hero from './sections/Hero';
import Skills from './sections/Skills';
import Services from './sections/Services';
import Terminal from './sections/Terminal';
import Projects from './sections/Projects';
import Contact from './sections/Contact';
import { useTheme } from './context/ThemeContext';
import ScrollToTop from './components/layout/ScrollToTop';

function App() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { isDark } = useTheme();

  const handleSelectService = (categoryId) => {
    setSelectedCategory(categoryId);

    // Smooth scroll down to the Projects section
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      const navbarOffset = 64; // Account for fixed navbar height
      const elementPosition = projectsSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navbarOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className={`min-h-screen antialiased transition-colors duration-300 ${
      isDark
        ? 'bg-[#0a0e17] text-white selection:bg-[#00f2fe]/30 selection:text-[#00f2fe]'
        : 'bg-[#f8fafc] text-slate-900 selection:bg-cyan-500/20 selection:text-cyan-700'
    }`}>
      <CustomCursor />
      {/* Structural Layer: Navigation (Always on top) */}
      <Navbar />

      {/* Main Layout Container */}
      <main className="relative pt-16 z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-screen">
        {/* Render sections */}
        <Hero />
        <Skills />
        <Services onSelectService={handleSelectService} />
        <Terminal />
        <Projects
          activeCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop isDark={isDark} />
    </div>
  );
}

export default App;