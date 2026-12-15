import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { NAV_ITEMS, CONTACT } from '../constants';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      aria-label="Main"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || isOpen ? 'bg-canvas/90 backdrop-blur-md border-b border-violet-100 py-3' : 'bg-transparent py-5'
      }`}
    >
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[60] focus:bg-violet focus:text-white focus:px-4 focus:py-2 focus:rounded-lg"
      >
        Skip to work
      </a>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Wordmark */}
        <a
          href="#home"
          aria-label="Alejandra Castillo, home"
          className="font-display text-2xl md:text-[1.7rem] font-extrabold tracking-tight text-plum lowercase rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-4 focus-visible:ring-offset-canvas"
        >
          ale castillo<span className="text-violet" aria-hidden="true">.</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-[0.95rem] font-medium text-plum hover:text-violet transition-colors rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-4 focus-visible:ring-offset-canvas"
            >
              {item.label}
            </a>
          ))}
          <a
            href={CONTACT.cv}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-white bg-violet hover:bg-violet-dark shadow-card transition-all rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
          >
            Resume <ArrowUpRight size={16} aria-hidden="true" />
            <span className="sr-only"> (PDF, opens in a new tab)</span>
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          className="md:hidden text-plum p-2 -mr-2 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-violet"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          {isOpen ? <X size={28} aria-hidden="true" /> : <Menu size={28} aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div id="mobile-menu" className="md:hidden absolute top-full left-0 w-full bg-canvas border-b border-violet-100 p-6 flex flex-col gap-5 shadow-lift">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-lg font-medium text-plum hover:text-violet"
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href={CONTACT.cv}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-5 py-3 font-semibold text-white bg-violet rounded-xl"
            onClick={() => setIsOpen(false)}
          >
            Resume <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      )}
    </nav>
  );
};
