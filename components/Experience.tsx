import React from 'react';
import { Section } from './Section';
import { EXPERIENCE_CARDS } from '../constants';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { Spark } from './Hero';
import { PopIcon } from './PopIcon';

/* Two-tone step icons, drawn to match the brand illustration (plum line + vivid accent). */
const IconDiagnose = () => (
  <svg viewBox="0 0 64 64" width="64" height="64" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="26" cy="28" r="13" stroke="#2D1754" strokeWidth="4" />
    <path d="M36 38 L47 49" stroke="#7444D4" strokeWidth="6" />
    <path d="M43 9 v5 M49 12 l-3 4 M51 20 h-5" stroke="#9B7BE8" strokeWidth="3" />
  </svg>
);
const IconDesign = () => (
  <svg viewBox="0 0 64 64" width="64" height="64" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M32 18 a12 12 0 0 1 7 21.7 c-1.6 1.2 -2.5 3 -2.5 5 v1.3 h-9 v-1.3 c0 -2 -.9 -3.8 -2.5 -5 A12 12 0 0 1 32 18 z" stroke="#0B8F96" strokeWidth="4" />
    <path d="M27 51 h10 M28.5 56 h7" stroke="#0B8F96" strokeWidth="4" />
    <path d="M32 5 v6 M18 9 l3.5 4.5 M46 9 l-3.5 4.5" stroke="#3FD6C9" strokeWidth="4" />
  </svg>
);
const IconBuild = () => (
  <svg viewBox="0 0 64 64" width="64" height="64" fill="none" strokeLinejoin="round" strokeLinecap="round">
    <path d="M12 41 L32 51 L52 41" stroke="#2D1754" strokeWidth="4" />
    <path d="M12 32 L32 42 L52 32" stroke="#9B7BE8" strokeWidth="4" />
    <path d="M32 13 L52 23 L32 33 L12 23 Z" fill="#B9A2F2" stroke="#7444D4" strokeWidth="4" />
  </svg>
);
const IconEvaluate = () => (
  <svg viewBox="0 0 64 64" width="64" height="64" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <rect x="12" y="42" width="8" height="12" rx="2" fill="#3FD6C9" />
    <rect x="27" y="34" width="8" height="20" rx="2" fill="#2BC4B8" />
    <rect x="42" y="24" width="8" height="30" rx="2" fill="#22B2A8" />
    <path d="M11 28 C 24 26, 34 20, 50 9 M42 9 h8 v8" stroke="#0B8F96" strokeWidth="4" />
  </svg>
);

const PROCESS = [
  { Icon: IconDiagnose, title: 'Diagnose', text: 'Understand the real performance need.', tone: 'violet' },
  { Icon: IconDesign, title: 'Design', text: 'Turn insights into a strategic learning solution.', tone: 'teal' },
  { Icon: IconBuild, title: 'Build & Scale', text: 'Create engaging, scalable and accessible experiences.', tone: 'violet' },
  { Icon: IconEvaluate, title: 'Evaluate', text: 'Measure impact and refine.', tone: 'teal' },
];

const tile = {
  violet: 'bg-gradient-to-b from-[#F6F1FE] to-[#E3D6FA] shadow-[0_18px_36px_-14px_rgba(116,68,212,.45),inset_0_2px_0_rgba(255,255,255,.9)]',
  teal: 'bg-gradient-to-b from-[#ECFBF9] to-[#C6F1EC] shadow-[0_18px_36px_-14px_rgba(11,143,150,.40),inset_0_2px_0_rgba(255,255,255,.9)]',
};

export const Experience: React.FC = () => {
  return (
    <Section
      id="experience"
      eyebrow="My approach"
      title="Learning that changes what people do."
      subtitle="Turning complex products and processes into practical, business-aligned learning."
    >
      {/* Intro quote */}
      <div className="flex items-start gap-3 max-w-3xl mb-10">
        <Spark className="w-8 h-8 text-vviolet shrink-0 -mt-1" />
        <p className="text-lg text-plum font-bold italic leading-relaxed">
          "I'm a Learning Experience Designer with 10 years turning complex SaaS products into learning that sellers and customers actually use, from enterprise instructional design to GTM enablement."
        </p>
      </div>

      {/* Process strip */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative overflow-hidden rounded-[2rem] bg-[#FCFAFF] border border-violet-100 px-6 py-12 md:px-10 md:py-14 mb-12"
      >
        <div aria-hidden="true" className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-violet-100/70" />
        <div aria-hidden="true" className="absolute -bottom-32 -right-20 w-96 h-64 rounded-[50%] bg-violet-100/70" />
        <ol className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-6">
          {PROCESS.map(({ Icon, title, text, tone }, i) => (
            <li key={title} className="relative text-center">
              <PopIcon
                delay={i * 0.15}
                className={`mx-auto mb-7 w-28 h-28 rounded-[2.25rem] ${tile[tone as 'violet' | 'teal']}`}
              >
                <Icon />
              </PopIcon>
              {i < PROCESS.length - 1 && (
                <svg aria-hidden="true" viewBox="0 0 64 16" className="hidden lg:block absolute top-[50px] -right-[38px] w-14 text-[#9B7BE8]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 8 H60 M52 2 L60 8 L52 14" />
                </svg>
              )}
              <h3 className="font-display font-extrabold text-plum text-2xl mb-2">{title}</h3>
              <p className="text-ink leading-relaxed max-w-[16rem] mx-auto">{text}</p>
            </li>
          ))}
        </ol>
      </motion.div>

      {/* Specialty cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        {EXPERIENCE_CARDS.map((card, index) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="flex flex-col h-full bg-white border border-violet-100 rounded-2xl overflow-hidden shadow-card hover:shadow-lift transition-shadow duration-300"
          >
            <div className="p-8 pb-4">
              <PopIcon delay={index * 0.1} className={`w-12 h-12 rounded-xl mb-6 ${index % 2 ? 'bg-vteal-50 text-vteal' : 'bg-vviolet-50 text-vviolet'}`}>
                <card.icon size={24} />
              </PopIcon>
              <h3 className="font-display text-xl font-bold text-plum leading-snug mb-2">{card.title}</h3>
            </div>

            <div className="flex-1 p-8 pt-0 space-y-6">
              <div>
                <p className="text-xs font-bold text-ink-soft uppercase tracking-wider mb-2">Problem</p>
                <p className="text-ink text-[0.95rem] leading-relaxed border-l-2 border-violet-100 pl-3">{card.problem}</p>
              </div>
              <div>
                <p className="text-xs font-bold text-plum uppercase tracking-wider mb-2">Solution</p>
                <p className="text-ink text-[0.95rem] leading-relaxed border-l-2 border-lavender pl-3">{card.solution}</p>
              </div>
            </div>

            <div className="bg-brandteal-50 p-6 border-t border-brandteal-100">
              <div className="flex items-center gap-2 mb-2 text-brandteal-ink">
                <CheckCircle2 size={16} aria-hidden="true" />
                <span className="text-xs font-bold uppercase tracking-wider">Impact</span>
              </div>
              <p className="text-plum text-[0.95rem] font-medium leading-relaxed">{card.benefit}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};
