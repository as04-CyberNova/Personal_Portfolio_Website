import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import BentoGrid from './components/BentoGrid';
import './App.css';

export default function App() {
  useEffect(() => {
    // Smooth Scroll Setup & Link Click Handler
    const handleAnchorClick = (e) => {
      const link = e.target.closest('a');
      if (link && link.hash && link.hash.startsWith('#')) {
        e.preventDefault();
        if (link.hash === '#home') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          window.history.pushState(null, null, link.hash);
          return;
        }
        const targetElement = document.querySelector(link.hash);
        if (targetElement) {
          const headerOffset = 100;
          const elementPosition = targetElement.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

          window.scrollTo({
            top: Math.max(0, offsetPosition),
            behavior: 'smooth'
          });

          window.history.pushState(null, null, link.hash);
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
    };
  }, []);

  return (
    <div className="portfolio-app-root">
      {/* Background Subtle Grid Accent */}
      <div className="bg-grid-overlay" />

      {/* Navigation Bar */}
      <Navbar />

      {/* Main Content */}
      <div className="layout-content-wrapper">
        <BentoGrid />
      </div>
    </div>
  );
}

