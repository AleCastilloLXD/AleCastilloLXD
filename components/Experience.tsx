import React from 'react';
import { motion } from 'framer-motion';
import { Search as SearchCheck, Lightbulb, Layers, BarChart3 as ChartNoAxesCombined } from 'lucide-react';

const PROCESS = [
  { Icon: SearchCheck, title: 'Diagnose', text: 'Identify the performance gap through data, stakeholder input and real work.', tone: 'violet' },
  { Icon: Lightbulb, title: 'Design', text: 'Turn insights into targeted learning and realistic practice.', tone: 'teal' },
  { Icon: Layers, title: 'Build & Scale', text: 'Create accessible, reusable learning experiences and resources.', tone: 'violet' },
  { Icon: ChartNoAxesCombined, title: 'Evaluate', text: 'Use available evidence and feedback to refine the solution.', tone: 'teal' },
];

export const Experience: React.FC = () => {
  return (
    <>
    {/* Process: high-contrast plum band */}
    <section id="experience" aria-labelledby="approach-title" className="scroll-mt-16 bg-plum text-white">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        <p className="text-sm md:text-base font-bold uppercase tracking-[0.22em] text-lilac-strong">My approach</p>
        <h2 id="approach-title" className="mt-3 mb-12 font-display text-[2rem] md:text-[2.75rem] md:leading-[1.2] font-bold tracking-tight text-white">
          How I work<span className="text-mint">.</span>
        </h2>
        <ol className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-7 sm:gap-y-12">
          {/* Timeline line behind the step circles (desktop) */}
          <span aria-hidden="true" className="hidden lg:block absolute left-10 right-0 top-10 h-[3px] bg-lilac-strong" />
          {PROCESS.map(({ Icon, title, text }, i) => (
            <motion.li
              key={title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative flex gap-5 sm:block"
            >
              <span aria-hidden="true" className="keep-round relative shrink-0 sm:mb-8 w-14 h-14 sm:w-20 sm:h-20 border-[3px] border-lilac-strong bg-plum text-lilac-strong flex items-center justify-center">
                <Icon size={30} strokeWidth={1.75} />
              </span>
              <div>
                <span className="block text-lg font-bold tracking-wide text-mint mb-1 sm:mb-2">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="font-display font-bold text-2xl mb-2">{title}</h3>
                <p className="text-base text-[#EDE6F7] leading-relaxed max-w-[18rem]">{text}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>

    </>
  );
};
