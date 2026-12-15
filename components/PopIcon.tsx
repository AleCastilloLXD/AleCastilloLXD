import React from 'react';
import { motion } from 'framer-motion';

/** Icon that pops in once when it scrolls into view (no loop; off with reduced motion via MotionConfig). */
export const PopIcon: React.FC<{ children: React.ReactNode; className?: string; delay?: number }> = ({ children, className = '', delay = 0 }) => (
  <motion.span
    aria-hidden="true"
    className={`inline-flex items-center justify-center ${className}`}
    initial={{ scale: 0.5, rotate: -18, opacity: 0 }}
    whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
    viewport={{ once: true, margin: '-40px' }}
    transition={{ type: 'spring', stiffness: 260, damping: 14, delay }}
  >
    {children}
  </motion.span>
);
