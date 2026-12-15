import React, { useState } from 'react';
import { Section } from './Section';
import { CONTACT } from '../constants';
import { Mail, Linkedin, Send, Download } from 'lucide-react';
import { motion } from 'framer-motion';

export const Contact: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  // No backend: opens the visitor's email app with the message ready to send.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `Portfolio inquiry from ${name}`;
    const body = `${message}\n\n${name}\n${email}`;
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const inputClass =
    'w-full bg-white border border-violet-200 rounded-xl px-4 py-3 text-plum placeholder-ink-soft/70 focus:outline-none focus:border-violet focus:ring-2 focus:ring-violet/30 transition-all';

  return (
    <Section
      className="bg-gradient-to-b from-canvas via-violet-50 to-brandteal-50/60"
      id="contact"
      eyebrow="Let's connect"
      title="Hiring for enablement or instructional design?"
      subtitle="Sales enablement, GTM enablement or senior instructional design: I'd love to hear about the role."
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">

        {/* Info Column */}
        <div className="space-y-8">
          <p className="text-lg text-ink leading-relaxed">
            Based in Querétaro, Mexico, on <span className="text-plum font-semibold">US Central Time</span>,
            with years of experience working remotely with teams across the US and Europe.
          </p>

          <div className="space-y-6">
            <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-4 text-plum hover:text-violet transition-colors group rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-violet">
              <div className="w-12 h-12 bg-white text-violet rounded-full flex items-center justify-center border border-violet-200 shadow-sm group-hover:bg-violet group-hover:text-white transition-colors">
                <Mail size={20} aria-hidden="true" />
              </div>
              <span className="text-lg">{CONTACT.email}</span>
            </a>

            <a href={CONTACT.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-4 text-plum hover:text-violet transition-colors group rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-violet">
              <div className="w-12 h-12 bg-white text-violet rounded-full flex items-center justify-center border border-violet-200 shadow-sm group-hover:bg-violet group-hover:text-white transition-colors">
                <Linkedin size={20} aria-hidden="true" />
              </div>
              <span className="text-lg">LinkedIn profile</span>
            </a>

            <a href={CONTACT.cv} download className="flex items-center gap-4 text-plum hover:text-violet transition-colors group rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-violet">
              <div className="w-12 h-12 bg-white text-violet rounded-full flex items-center justify-center border border-violet-200 shadow-sm group-hover:bg-violet group-hover:text-white transition-colors">
                <Download size={20} aria-hidden="true" />
              </div>
              <span className="text-lg">Download CV (PDF)</span>
            </a>
          </div>
        </div>

        {/* Form Column */}
        <motion.form
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-white p-8 rounded-3xl border border-violet-100 shadow-lift"
          onSubmit={handleSubmit}
          aria-label="Contact form"
        >
          <div className="space-y-6">
            <div>
              <label htmlFor="contact-name" className="block text-sm font-semibold text-plum mb-2">Name</label>
              <input
                id="contact-name"
                type="text"
                required
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={inputClass}
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="block text-sm font-semibold text-plum mb-2">Email</label>
              <input
                id="contact-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass}
                placeholder="you@company.com"
              />
            </div>
            <div>
              <label htmlFor="contact-message" className="block text-sm font-semibold text-plum mb-2">Message</label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className={`${inputClass} resize-none`}
                placeholder="Tell me about the role or project"
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-violet hover:bg-violet-dark text-white font-semibold py-4 rounded-xl flex items-center justify-center gap-2 transition-all transform active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-2"
            >
              Send Message <Send size={18} aria-hidden="true" />
            </button>
            <p className="text-xs text-ink-soft text-center">Opens your email app with the message ready to send.</p>
          </div>
        </motion.form>

      </div>
    </Section>
  );
};
