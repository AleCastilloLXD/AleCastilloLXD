import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, MapPin, Languages, Briefcase, Globe2 } from 'lucide-react';
import { PopIcon } from './PopIcon';
import { CONTACT } from '../constants';

const SPECIALTIES = ['Sales & GTM Enablement', 'Customer Education', 'AI-Powered Learning', 'Accessible by Default'];

const FACTS = [
  { icon: Languages, text: 'EN / ES bilingual', tone: 'teal' },
  { icon: MapPin, text: 'Querétaro, MX · US Central Time', tone: 'violet' },
  { icon: Globe2, text: 'Open to full-time remote roles', tone: 'teal' },
];

/** Small decorative "spark" mark used across the site, as in the brand mockup. */
export const Spark: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg aria-hidden="true" viewBox="0 0 40 40" className={className} fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round">
    <path d="M6 22 L15 26" />
    <path d="M12 10 L19 18" />
    <path d="M26 4 L25 15" />
  </svg>
);

export const Hero: React.FC = () => {
  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
      {/* Background decor */}
      <div aria-hidden="true" className="absolute -top-40 right-[-10%] w-[720px] h-[720px] rounded-full bg-violet-100 blur-3xl opacity-70 pointer-events-none" />
      <div aria-hidden="true" className="absolute bottom-[-20%] left-[-10%] w-[480px] h-[480px] rounded-full bg-brandteal-50 blur-3xl opacity-80 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid lg:grid-cols-12 items-center gap-12 lg:gap-8">

          {/* Text column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <p className="text-sm font-bold text-violet uppercase tracking-[0.14em] mb-5">
              Alejandra Castillo · Senior Learning Experience Designer
            </p>

            <h1 className="font-display text-[2.75rem] leading-[1.05] sm:text-6xl lg:text-[4.25rem] font-extrabold tracking-tight text-plum mb-7">
              Learning experiences that drive <span className="text-violet">performance.</span>
            </h1>

            <p className="text-lg md:text-xl text-ink leading-relaxed max-w-xl mb-9">
              I turn complex knowledge into practical learning experiences that help people make better decisions,
              build confidence, and perform at their best.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <a
                href="#work"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-violet hover:bg-violet-dark text-white font-semibold rounded-xl shadow-card transition-all hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
              >
                Explore my work <ArrowDown size={18} aria-hidden="true" />
              </a>
              <a
                href={CONTACT.cv}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-white hover:bg-violet-50 border-2 border-violet text-violet font-semibold rounded-xl transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
              >
                View resume <ArrowUpRight size={18} aria-hidden="true" />
                <span className="sr-only"> (PDF, opens in a new tab)</span>
              </a>
            </div>

            <div className="space-y-4">
              <p className="flex items-start gap-3 text-[0.95rem] font-bold text-plum">
                <PopIcon className="w-9 h-9 rounded-xl bg-vviolet-50 text-vviolet shrink-0"><Briefcase size={18} /></PopIcon>
                <span className="pt-1.5 flex flex-wrap gap-x-2 gap-y-1">
                  {SPECIALTIES.map((sp, i) => (
                    <span key={sp} className="whitespace-nowrap">{sp}{i < SPECIALTIES.length - 1 && <span className="text-vteal ml-2" aria-hidden="true">·</span>}</span>
                  ))}
                </span>
              </p>
              <ul className="flex flex-wrap gap-x-7 gap-y-3 text-sm text-ink font-medium">
                {FACTS.map(({ icon: Icon, text, tone }, i) => (
                  <li key={text} className="flex items-center gap-2.5">
                    <PopIcon delay={0.1 + i * 0.1} className={`w-8 h-8 rounded-lg ${tone === 'teal' ? 'bg-vteal-50 text-vteal' : 'bg-vviolet-50 text-vviolet'}`}>
                      <Icon size={16} />
                    </PopIcon>
                    {text}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Portrait column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-[300px] sm:w-[360px] lg:w-[400px]">
              <Spark className="absolute -top-8 -left-6 w-12 h-12 text-vviolet" />
              {/* Organic lavender blob behind the photo */}
              <div aria-hidden="true" className="absolute -inset-6 bg-gradient-to-br from-violet-200 via-violet-100 to-brandteal-50 rounded-[46%_54%_42%_58%/52%_44%_56%_48%]" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[44%_56%_40%_60%/50%_42%_58%_50%] ring-8 ring-white shadow-lift">
                <img
                  src="/alejandra-castillo-portrait.webp"
                  alt="Portrait of Alejandra Castillo"
                  width={800}
                  height={1000}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
