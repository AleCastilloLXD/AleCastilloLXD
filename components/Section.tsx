import React, { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface SectionProps {
  id: string;
  children: ReactNode;
  className?: string;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  aside?: ReactNode;
}

export const Section: React.FC<SectionProps> = ({ id, children, className = "", eyebrow, title, subtitle, aside }) => {
  return (
    <section id={id} className={`scroll-mt-20 py-20 md:py-24 px-6 md:px-12 ${className}`}>
      <div className="max-w-7xl mx-auto">
        {(title || subtitle) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12 md:mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
          >
            <div>
              {eyebrow && (
                <p className="text-sm font-bold text-violet uppercase tracking-[0.14em] mb-3">{eyebrow}</p>
              )}
              {title && (
                <h2 className="font-display text-3xl md:text-[2.75rem] md:leading-[1.1] font-extrabold tracking-tight text-plum">
                  {title}
                </h2>
              )}
              {subtitle && (
                <p className="mt-4 text-ink max-w-2xl text-lg leading-relaxed">{subtitle}</p>
              )}
            </div>
            {aside}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
};
