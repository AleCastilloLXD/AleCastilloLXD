import React from 'react';
import { ArrowUpRight, Download, Mail } from 'lucide-react';
import { CONTACT } from '../constants';

/** One clear action (email), with LinkedIn and the Resume as secondary links. No form. */
export const Contact: React.FC = () => (
  <section id="contact" aria-labelledby="contact-title" className="scroll-mt-16 bg-plum text-white">
    <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
      <h2 id="contact-title" className="font-display text-[2rem] md:text-5xl md:leading-[1.15] font-bold tracking-tight mb-4">
        Let's build learning that matters<span className="text-mint">.</span>
      </h2>
      <p className="text-base md:text-lg text-white/90 leading-relaxed max-w-[68ch] mb-8">
        Open to full-time remote opportunities as a Senior Learning Experience Designer, Senior Instructional Designer,
        Learning Design Lead, or in Sales Enablement. Based in Querétaro, Mexico.
      </p>
      <div className="flex flex-col sm:flex-row sm:items-center gap-x-8 gap-y-3">
        <a
          href={`mailto:${CONTACT.email}`}
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3.5 bg-mint text-plum text-[1.0625rem] font-semibold hover:bg-[#C2F0E8] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-plum"
        >
          <Mail size={18} aria-hidden="true" /> Get in touch
        </a>
        <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 min-h-[44px] text-[1.0625rem] font-semibold underline underline-offset-4 hover:text-mint focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
          LinkedIn <ArrowUpRight size={16} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span>
        </a>
        <a href={CONTACT.cv} download className="inline-flex items-center gap-1.5 min-h-[44px] text-[1.0625rem] font-semibold underline underline-offset-4 hover:text-mint focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
          <Download size={16} aria-hidden="true" /> Download Resume
        </a>
      </div>
      <p className="mt-5 text-[0.9375rem] text-white/80">
        Email: <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center min-h-[44px] underline underline-offset-4 hover:text-mint">{CONTACT.email}</a>
      </p>
    </div>
  </section>
);
