import React from 'react';
import { ArrowUpRight, Download, Mail } from 'lucide-react';
import { CONTACT } from '../constants';

/** One clear action (email), with LinkedIn and the CV as secondary links. No form: nothing that can fail silently. */
export const Contact: React.FC = () => (
  <section id="contact" aria-labelledby="contact-title" className="scroll-mt-16 bg-plum text-white">
    <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
      <h2 id="contact-title" className="font-display text-[2rem] md:text-[2.75rem] font-bold tracking-tight mb-3">
        Let's build learning that matters<span className="text-mint">.</span>
      </h2>
      <p className="text-lg text-white/90 mb-8">Open to full-time remote roles: Senior LXD, Senior Instructional Designer, Learning Design Lead and Sales Enablement.</p>
      <div className="flex flex-col sm:flex-row sm:items-center gap-x-8 gap-y-4">
        <a
          href={`mailto:${CONTACT.email}`}
          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-mint text-plum font-semibold hover:bg-[#C2F0E8] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-plum"
        >
          <Mail size={18} aria-hidden="true" /> Email me: {CONTACT.email}
        </a>
        <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-semibold underline underline-offset-4 hover:text-mint focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
          LinkedIn <ArrowUpRight size={16} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span>
        </a>
        <a href={CONTACT.cv} download className="inline-flex items-center gap-1.5 font-semibold underline underline-offset-4 hover:text-mint focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
          <Download size={16} aria-hidden="true" /> Download Resume (PDF)
        </a>
      </div>
    </div>
  </section>
);
