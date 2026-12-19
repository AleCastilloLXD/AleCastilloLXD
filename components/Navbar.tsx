import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { NAV_ITEMS, CONTACT } from '../constants';

/** Compact sticky header: logo, Work / About / Contact and the Resume link. */
export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setIsOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen]);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-lilac">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[60] focus:bg-plum focus:text-white focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <nav aria-label="Main" className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a
          href="#home"
          aria-label="Alejandra Castillo, home"
          className="inline-flex items-center min-h-[44px] font-display text-2xl font-bold tracking-tight text-plum lowercase focus:outline-none focus-visible:ring-2 focus-visible:ring-plum focus-visible:ring-offset-4"
        >
          ale castillo<span className="text-mint-ink" aria-hidden="true">.</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="inline-flex items-center min-h-[44px] text-base font-semibold text-plum hover:text-mint-ink underline-offset-8 hover:underline transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-plum focus-visible:ring-offset-4"
            >
              {item.label}
            </a>
          ))}
          <a
            href={CONTACT.cv}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 text-base font-semibold text-white bg-plum hover:bg-plum-700 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-plum focus-visible:ring-offset-2"
          >
            Resume <ArrowUpRight size={16} aria-hidden="true" />
            <span className="sr-only"> (PDF, opens in a new tab)</span>
          </a>
        </div>

        <button
          type="button"
          className="md:hidden text-plum w-11 h-11 -mr-2 flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-plum"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          {isOpen ? <X size={26} aria-hidden="true" /> : <Menu size={26} aria-hidden="true" />}
        </button>
      </nav>

      {isOpen && (
        <div id="mobile-menu" className="md:hidden border-t border-lilac bg-white px-4 py-4 flex flex-col">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="py-3 text-lg font-semibold text-plum border-b border-mist2 focus:outline-none focus-visible:ring-2 focus-visible:ring-plum"
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href={CONTACT.cv}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center justify-center gap-1.5 px-5 py-3 font-semibold text-white bg-plum"
            onClick={() => setIsOpen(false)}
          >
            Resume <ArrowUpRight size={16} aria-hidden="true" />
            <span className="sr-only"> (PDF, opens in a new tab)</span>
          </a>
        </div>
      )}
    </header>
  );
};
