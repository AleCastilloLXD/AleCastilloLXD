import React from 'react';
import { motion, useScroll, useTransform, useReducedMotion, MotionValue } from 'framer-motion';

/** Subtle film grain, drawn once as an SVG noise tile. */
const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .18 0 0 0 0 .09 0 0 0 0 .33 0 0 0 .55 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

const Blob: React.FC<{ y: MotionValue<number> | number; className: string }> = ({ y, className }) => (
  <motion.div aria-hidden="true" style={{ y }} className={`absolute rounded-full blur-3xl will-change-transform ${className}`} />
);

/**
 * Fixed background layer: a soft lavender/aqua gradient with blurred color fields that drift
 * at different speeds while the page scrolls (parallax). Static when the visitor prefers reduced motion.
 */
export const ParallaxBackground: React.FC = () => {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const slow = useTransform(scrollYProgress, [0, 1], [0, -220]);
  const mid = useTransform(scrollYProgress, [0, 1], [0, -480]);
  const fast = useTransform(scrollYProgress, [0, 1], [120, -760]);
  const down = useTransform(scrollYProgress, [0, 1], [-80, 260]);
  const pick = (v: MotionValue<number>) => (reduce ? 0 : v);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-gradient-to-b from-[#FBF8FE] via-[#F7F2FD] to-[#F1F8F9]">
      <Blob y={pick(slow)} className="w-[46rem] h-[46rem] -top-64 -right-48 bg-violet-200/60" />
      <Blob y={pick(mid)} className="w-[34rem] h-[34rem] top-[38%] -left-56 bg-aqua-light/45" />
      <Blob y={pick(fast)} className="w-[30rem] h-[30rem] top-[70%] right-[8%] bg-lavender/25" />
      <Blob y={pick(down)} className="w-[26rem] h-[26rem] top-[12%] left-[30%] bg-vteal-50/60" />
      <div className="absolute inset-0 opacity-[0.22] mix-blend-multiply" style={{ backgroundImage: GRAIN }} />
    </div>
  );
};
