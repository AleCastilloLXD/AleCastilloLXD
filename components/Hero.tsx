import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, MapPin, Languages, Briefcase, Target, Sparkles, Accessibility } from 'lucide-react';
import { CONTACT } from '../constants';

const FACTS = [
  { icon: Briefcase, text: 'Sales Enablement · Customer Education · AI-Powered Learning' },
  { icon: Languages, text: 'EN / ES bilingual' },
  { icon: MapPin, text: 'Querétaro, MX · US Central Time' },
];

const CHIPS = [
  { icon: Target, label: 'Sales & GTM Enablement', pos: 'top-[10%] -right-4' },
  { icon: Sparkles, label: 'AI-Accelerated Content', pos: 'top-[40%] -right-6' },
  { icon: Accessibility, label: 'Accessible by Default', pos: 'top-[70%] -right-2' },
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
      <svg aria-hidden="true" className="absolute left-4 bottom-24 hidden lg:block text-lavender/60" width="40" height="80" viewBox="0 0 40 80">
        {Array.from({ length: 24 }).map((_, i) => (
          <circle key={i} cx={4 + (i % 4) * 10} cy={4 + Math.floor(i / 4) * 12} r="2" fill="currentColor" />
        ))}
      </svg>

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
                View résumé <ArrowUpRight size={18} aria-hidden="true" />
                <span className="sr-only"> (PDF, opens in a new tab)</span>
              </a>
            </div>

            <ul className="flex flex-wrap gap-x-8 gap-y-4 text-sm text-ink font-medium">
              {FACTS.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-2.5">
                  <Icon size={20} className="text-violet shrink-0" aria-hidden="true" /> {text}
                </li>
              ))}
              <li className="flex items-center gap-2.5">
                <span aria-hidden="true" className="relative flex w-2.5 h-2.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-brandteal opacity-60 animate-ping" />
                  <span className="relative inline-flex w-2.5 h-2.5 rounded-full bg-brandteal" />
                </span>
                Open to full-time remote roles
              </li>
            </ul>
          </motion.div>

          {/* Portrait column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-[300px] sm:w-[360px] lg:w-[400px]">
              <Spark className="absolute -top-8 -left-6 w-12 h-12 text-violet" />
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

              {/* Specialty chips (desktop only, decorative restatement of the Approach section) */}
              <ul aria-label="Specialties" className="hidden lg:block">
                {CHIPS.map(({ icon: Icon, label, pos }, i) => (
                  <motion.li
                    key={label}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.12 }}
                    className={`absolute ${pos} flex items-center gap-2.5 bg-white/95 backdrop-blur px-4 py-3 rounded-2xl shadow-card border border-violet-100 text-sm font-semibold text-plum whitespace-nowrap`}
                  >
                    <Icon size={18} className="text-violet" aria-hidden="true" /> {label}
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
