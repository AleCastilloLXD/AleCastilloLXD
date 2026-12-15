import React from 'react';
import { Section } from './Section';
import { EXPERIENCE_CARDS } from '../constants';
import { motion } from 'framer-motion';
import { CheckCircle2, Search, Lightbulb, Layers, BarChart3, ArrowRight } from 'lucide-react';
import { Spark } from './Hero';
import { PopIcon } from './PopIcon';

const PROCESS = [
  { icon: Search, title: 'Diagnose', text: 'Understand the real performance need.', tone: 'violet' },
  { icon: Lightbulb, title: 'Design', text: 'Turn insights into a strategic learning solution.', tone: 'teal' },
  { icon: Layers, title: 'Build & Scale', text: 'Create engaging, scalable and accessible experiences.', tone: 'violet' },
  { icon: BarChart3, title: 'Evaluate', text: 'Measure impact and refine.', tone: 'teal' },
];

export const Experience: React.FC = () => {
  return (
    <Section
      id="experience"
      eyebrow="My approach"
      title="Learning that changes what people do."
      subtitle="Turning complex products and processes into practical, business-aligned learning."
    >
      {/* Process strip */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative rounded-3xl bg-gradient-to-br from-violet-50 to-white border border-violet-100 p-8 md:p-10 mb-12 grid lg:grid-cols-12 gap-8 items-center"
      >
        <div className="lg:col-span-4 lg:pr-8 lg:border-r lg:border-violet-200">
          <Spark className="w-8 h-8 text-vviolet mb-2" />
          <p className="text-lg text-ink leading-relaxed">
            "I'm a Learning Experience Designer with 15+ years in e-learning and 7+ years leading enterprise instructional design and GTM enablement for SaaS companies."
          </p>
        </div>
        <ol className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4">
          {PROCESS.map(({ icon: Icon, title, text, tone }, i) => (
            <li key={title} className="relative text-center">
              <PopIcon
                delay={i * 0.12}
                className={`mx-auto mb-4 w-16 h-16 rounded-full ${
                  tone === 'violet' ? 'bg-vviolet-50 text-vviolet' : 'bg-vteal-50 text-vteal'
                }`}
              >
                <Icon size={28} />
              </PopIcon>
              {i < PROCESS.length - 1 && (
                <ArrowRight aria-hidden="true" size={20} className="hidden md:block absolute top-6 -right-3 text-lavender" />
              )}
              <h3 className="font-display font-bold text-plum text-lg mb-1">{title}</h3>
              <p className="text-sm text-ink leading-relaxed">{text}</p>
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
