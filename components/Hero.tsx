import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { CONTACT } from '../constants';

/** Hero: 60/40, message and actions on the left, portrait on the right. Short enough for Selected Work to peek through. */
export const Hero: React.FC = () => (
  <section id="home" aria-labelledby="hero-title" className="scroll-mt-16 bg-plum text-white">
    <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 grid gap-10 md:grid-cols-5 md:items-center">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="md:col-span-3"
      >
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-mint mb-4">Senior Learning Experience Designer</p>
        <h1 id="hero-title" className="font-display font-bold tracking-tight text-[2.5rem] leading-[1.1] sm:text-5xl lg:text-[4.25rem] lg:leading-[1.08] mb-5 [text-wrap:balance]">
          Learning that changes what people do<span className="text-mint">.</span>
        </h1>
        <p className="text-lg md:text-xl leading-normal text-white/90 max-w-[60ch] mb-8">
          I design performance-focused learning for global teams, with experience in B2B SaaS sales enablement and regulated
          industries. I turn complex knowledge into practical tools, scenarios and learning programs.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 mb-5">
          <a
            href="#work"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-mint hover:bg-[#C2F0E8] text-plum text-[1.0625rem] font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-plum"
          >
            Explore my work <ArrowDown size={18} aria-hidden="true" />
          </a>
          <a
            href={CONTACT.cv}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border-2 border-lilac-strong text-white hover:bg-white/10 text-[1.0625rem] font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-plum"
          >
            View Resume <ArrowUpRight size={18} aria-hidden="true" />
            <span className="sr-only"> (PDF, opens in a new tab)</span>
          </a>
        </div>
        <p className="text-[0.9375rem] text-white/80">Based in Mexico. Open to full-time remote roles.</p>
      </motion.div>

      <div className="md:col-span-2">
        <div className="relative mx-auto max-w-[220px] sm:max-w-[260px] md:max-w-[340px] aspect-[4/5] bg-lilac border border-lilac-strong overflow-hidden">
          <img
            src="/alejandra-castillo-portrait-2026.webp"
            alt="Portrait of Alejandra Castillo wearing cat-eye glasses."
            width={800}
            height={1000}
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  </section>
);
