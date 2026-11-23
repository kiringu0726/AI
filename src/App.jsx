import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedWorks from './components/FeaturedWorks';
import ProjectModal from './components/ProjectModal';
import AboutMe from './components/AboutMe';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedArtwork, setSelectedArtwork] = useState(null);

  useEffect(() => {
    const sections = ['home', 'works', 'about', 'contact'];
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-surface font-body-md text-on-surface antialiased overflow-x-hidden">
      {/* Background Cyber/Arcane Ambient Lighting */}
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_top_right,rgba(160,120,255,0.08),transparent_50%),radial-gradient(circle_at_bottom_left,rgba(255,176,205,0.06),transparent_50%)]"></div>

      {/* Navigation Bar */}
      <Navbar activeSection={activeSection} />

      {/* Main Content Sections */}
      <main className="relative z-10 w-full pt-20 bg-transparent min-h-screen flex flex-col">
        <Hero />
        <FeaturedWorks onInspectArtwork={(art) => setSelectedArtwork(art)} />
        <AboutMe />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Artwork Inspector Lightbox Modal */}
      {selectedArtwork && (
        <ProjectModal
          artwork={selectedArtwork}
          onClose={() => setSelectedArtwork(null)}
        />
      )}
    </div>
  );
}
