import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Section } from './Section';
import { PROJECTS } from '../constants';
import { Project } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Calendar, Wrench, User, ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';

const imgFit = (src: string) => (src.endsWith('.svg') ? 'object-contain' : 'object-cover');

/** URL-friendly id for each case: the part of the title before the colon. */
export const caseSlug = (p: Project) =>
  p.title.split(':')[0].toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const CASE_PREFIX = '#case/';
const idFromHash = (hash: string): number | null => {
  if (!hash.startsWith(CASE_PREFIX)) return null;
  const slug = decodeURIComponent(hash.slice(CASE_PREFIX.length));
  return PROJECTS.find(p => caseSlug(p) === slug)?.id ?? null;
};

/** Category pill colors: alternate the two brand families so the grid is easy to scan. */
const pillTone = (category: string) => {
  const c = category.toLowerCase();
  if (c.includes('sales') || c.includes('scenario')) return 'bg-violet-100 text-violet-dark';
  if (c.includes('governance')) return 'bg-brandteal-100 text-brandteal-ink';
  if (c.includes('microlearning')) return 'bg-violet-50 text-violet-dark ring-1 ring-violet-200';
  return 'bg-brandteal-50 text-brandteal-ink ring-1 ring-brandteal-100';
};

/** Full-width category band for the cards: same color families as the pills, without the outline. */
const bandTone = (category: string) => {
  const c = category.toLowerCase();
  if (c.includes('sales') || c.includes('scenario')) return 'bg-violet-100 text-violet-dark';
  if (c.includes('governance')) return 'bg-brandteal-100 text-brandteal-ink';
  if (c.includes('microlearning')) return 'bg-vviolet-50 text-violet-dark';
  return 'bg-vteal-50 text-brandteal-ink';
};

const BackButton = React.forwardRef<HTMLButtonElement, { onClick: () => void; className?: string }>(
  ({ onClick, className = '' }, ref) => (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brandteal-ink hover:bg-[#0E5C60] text-white font-semibold text-sm transition-colors shadow-card focus:outline-none focus-visible:ring-2 focus-visible:ring-brandteal-ink focus-visible:ring-offset-2 ${className}`}
    >
      <ArrowLeft size={18} aria-hidden="true" /> Back to portfolio
    </button>
  )
);

export const Portfolio: React.FC = () => {
  const [selectedId, setSelectedId] = useState<number | null>(() => idFromHash(window.location.hash));
  const closeRef = useRef<HTMLButtonElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);
  const openedInApp = useRef(false);

  // Keep the open case in sync with the URL (#case/slug), so the browser Back button,
  // shared links and the "Back to portfolio" links in the simulations all work.
  useEffect(() => {
    const onHash = () => setSelectedId(idFromHash(window.location.hash));
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const close = useCallback(() => {
    if (openedInApp.current) {
      openedInApp.current = false;
      window.history.back(); // hashchange closes the view and restores scroll
      return;
    }
    // Arrived from a shared link or a simulation: go to the Work section instead of leaving the site.
    window.history.replaceState(null, '', '#work');
    setSelectedId(null);
    window.setTimeout(() => document.getElementById('work')?.scrollIntoView(), 0);
  }, []);

  // Lock body scroll, focus the back button, close on Escape
  useEffect(() => {
    if (selectedId === null) {
      document.body.style.overflow = '';
      lastTrigger.current?.focus();
      return;
    }
    document.body.style.overflow = 'hidden';
    const t = window.setTimeout(() => closeRef.current?.focus(), 50);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [selectedId, close]);

  const index = PROJECTS.findIndex(p => p.id === selectedId);
  const selectedProject = index >= 0 ? PROJECTS[index] : undefined;
  const prev = index >= 0 ? PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length] : undefined;
  const next = index >= 0 ? PROJECTS[(index + 1) % PROJECTS.length] : undefined;

  const open = (p: Project, el: HTMLElement) => {
    lastTrigger.current = el;
    openedInApp.current = true;
    window.location.hash = CASE_PREFIX.slice(1) + caseSlug(p);
  };

  // Moving between cases replaces the entry, so one Back always returns to the portfolio.
  const goTo = (p: Project) => {
    window.history.replaceState(null, '', CASE_PREFIX + caseSlug(p));
    lastTrigger.current = document.querySelector<HTMLElement>(`[data-case="${caseSlug(p)}"]`);
    setSelectedId(p.id);
    scrollerRef.current?.scrollTo({ top: 0 });
    window.setTimeout(() => closeRef.current?.focus(), 50);
  };

  // When the page loads straight into a case, return focus to its card on close.
  useEffect(() => {
    if (selectedProject && !lastTrigger.current) {
      lastTrigger.current = document.querySelector<HTMLElement>(`[data-case="${caseSlug(selectedProject)}"]`);
    }
  }, [selectedProject]);

  return (
    <Section
      id="work"
      eyebrow="Selected work"
      title="Real problems. Designed solutions."
      subtitle="Case studies in sales enablement, content governance and compliance training: the problem, what I designed, and what changed."
    >
      {/* 1. Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {PROJECTS.map((project, i) => (
          <motion.button
            type="button"
            key={project.id}
            data-case={caseSlug(project)}
            onClick={(e) => open(project, e.currentTarget)}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: (i % 3) * 0.08 }}
            className="group text-left flex flex-col bg-white rounded-2xl border border-violet-100 shadow-card hover:shadow-lift hover:-translate-y-1 transition-all duration-300 overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-4 focus-visible:ring-offset-canvas"
            aria-label={`Open case study: ${project.title}`}
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-violet-50 to-brandteal-50">
              <img
                src={project.image}
                alt=""
                loading="lazy"
                className={`w-full h-full ${imgFit(project.image)} transition-transform duration-700 group-hover:scale-[1.04]`}
              />
            </div>

            <span className={`block w-full px-6 py-2.5 text-xs font-bold uppercase tracking-wider ${bandTone(project.category)}`}>
              {project.category}
            </span>
            <div className="flex-1 flex flex-col p-6">
              <h3 className="font-display text-xl font-bold text-plum leading-snug mb-3 group-hover:text-violet transition-colors">
                {project.title}
              </h3>
              <p className="text-ink text-[0.95rem] leading-relaxed mb-6">{project.description}</p>
              <div className="mt-auto flex items-center justify-between gap-4">
                <span className="text-sm text-ink-soft">{project.year}</span>
                <span aria-hidden="true" className="shrink-0 w-10 h-10 rounded-full bg-violet-50 text-violet flex items-center justify-center group-hover:bg-violet group-hover:text-white transition-colors">
                  <ArrowRight size={18} />
                </span>
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      {/* 2. Case study view */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            ref={scrollerRef}
            key="case"
            className="fixed inset-0 z-[100] bg-canvas overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Top bar */}
            <div className="sticky top-0 z-10 bg-canvas/90 backdrop-blur-md border-b border-violet-100 px-6 py-3">
              <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
                <BackButton ref={closeRef} onClick={close} />
                <nav aria-label="Case studies" className="flex items-center gap-2">
                  <span className="hidden sm:inline text-sm text-ink-soft mr-2">
                    Case {index + 1} of {PROJECTS.length}
                  </span>
                  {prev && (
                    <button
                      type="button"
                      onClick={() => goTo(prev)}
                      aria-label={`Previous case: ${prev.title}`}
                      className="w-10 h-10 rounded-full bg-white border border-violet-200 text-plum hover:text-violet hover:border-violet flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-violet"
                    >
                      <ChevronLeft size={20} aria-hidden="true" />
                    </button>
                  )}
                  {next && (
                    <button
                      type="button"
                      onClick={() => goTo(next)}
                      aria-label={`Next case: ${next.title}`}
                      className="w-10 h-10 rounded-full bg-white border border-violet-200 text-plum hover:text-violet hover:border-violet flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-violet"
                    >
                      <ChevronRight size={20} aria-hidden="true" />
                    </button>
                  )}
                </nav>
              </div>
            </div>

            <article className="max-w-7xl mx-auto px-6 py-12 md:py-16">
              {/* Header */}
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-5 ${pillTone(selectedProject.category)}`}>
                {selectedProject.category}
              </span>
              <h1 id="case-title" className="font-display text-4xl md:text-[3.5rem] md:leading-[1.08] font-extrabold tracking-tight text-plum mb-4 max-w-4xl">
                {selectedProject.title}
              </h1>
              <p className="text-ink-soft mb-10">{selectedProject.year}</p>

              {selectedProject.link && (
                <a
                  href={selectedProject.link.href}
                  className="group/cta inline-flex items-center gap-2 px-7 py-4 bg-brandteal-ink text-white font-semibold rounded-xl shadow-card transition-all duration-200 hover:bg-[#0B5357] hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-10px_rgba(18,111,116,.65)] hover:ring-4 hover:ring-vteal-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-vteal focus-visible:ring-offset-2 mb-12"
                >
                  {selectedProject.link.label} <ArrowUpRight size={20} aria-hidden="true" className="transition-transform duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
                </a>
              )}

              {/* Hero image */}
              <div className="w-full aspect-video md:aspect-[21/9] rounded-3xl overflow-hidden mb-16 border border-violet-100 bg-gradient-to-br from-violet-50 to-brandteal-50 shadow-card">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt}
                  className={`w-full h-full ${imgFit(selectedProject.image)}`}
                />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
                {/* Sidebar */}
                <aside className="lg:col-span-4">
                  <div className="lg:sticky lg:top-24 space-y-10 bg-white rounded-2xl border border-violet-100 p-7 shadow-card">
                    <div>
                      <h2 className="text-xs font-bold text-violet uppercase tracking-wider mb-3 flex items-center gap-2">
                        <User size={14} aria-hidden="true" /> Role
                      </h2>
                      <p className="text-plum font-medium leading-relaxed">{selectedProject.role}</p>
                    </div>
                    <div>
                      <h2 className="text-xs font-bold text-violet uppercase tracking-wider mb-3 flex items-center gap-2">
                        <Calendar size={14} aria-hidden="true" /> Timeline
                      </h2>
                      <p className="text-plum font-medium">{selectedProject.timeline}</p>
                    </div>
                    <div>
                      <h2 className="text-xs font-bold text-violet uppercase tracking-wider mb-3 flex items-center gap-2">
                        <Wrench size={14} aria-hidden="true" /> Tools
                      </h2>
                      <ul className="flex flex-wrap gap-2">
                        {selectedProject.tools.map(tool => (
                          <li key={tool} className="px-3 py-1 bg-violet-50 border border-violet-100 rounded-full text-sm text-plum">
                            {tool}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </aside>

                {/* Main content */}
                <div className="lg:col-span-8 space-y-16">
                  <section>
                    <h2 className="font-display text-2xl font-bold text-plum mb-5">Overview</h2>
                    <p className="text-lg text-ink leading-relaxed">{selectedProject.overview}</p>
                  </section>

                  {selectedProject.link && (
                    <section className="rounded-2xl border border-vteal/30 bg-vteal-50/60 p-6 md:p-8">
                      <a
                        href={selectedProject.link.href}
                        className="group/cta inline-flex items-center gap-2 px-7 py-4 bg-brandteal-ink text-white font-semibold rounded-xl shadow-card transition-all duration-200 hover:bg-[#0B5357] hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-10px_rgba(18,111,116,.65)] hover:ring-4 hover:ring-vteal-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-vteal focus-visible:ring-offset-2"
                      >
                        {selectedProject.link.label} <ArrowUpRight size={20} aria-hidden="true" className="transition-transform duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
                      </a>
                      {selectedProject.link.note && (
                        <p className="mt-4 text-base text-ink leading-relaxed">{selectedProject.link.note}</p>
                      )}
                    </section>
                  )}

                  {selectedProject.decisions && (
                    <section>
                      <p className="text-xs font-bold text-violet uppercase tracking-wider mb-3">{selectedProject.decisions.eyebrow}</p>
                      <h2 className="font-display text-2xl font-bold text-plum mb-8">{selectedProject.decisions.heading}</h2>
                      <ol className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        {selectedProject.decisions.items.map((d, idx) => (
                          <li key={idx} className="bg-white p-6 rounded-2xl border border-violet-100 shadow-card">
                            <span className="block font-display font-extrabold text-2xl text-lavender mb-3" aria-hidden="true">{String(idx + 1).padStart(2, '0')}</span>
                            <h3 className="font-display text-plum font-bold mb-3">{d.title}</h3>
                            <p className="text-ink text-base leading-relaxed">{d.description}</p>
                          </li>
                        ))}
                      </ol>
                    </section>
                  )}

                  <section>
                    <h2 className="font-display text-2xl font-bold text-plum mb-8">The Challenge</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      {selectedProject.challenges.map((challenge, idx) => (
                        <div key={idx} className="bg-white p-6 rounded-2xl border border-violet-100 shadow-card">
                          <h3 className="font-display text-plum font-bold mb-3">{challenge.title}</h3>
                          <p className="text-ink text-base leading-relaxed">{challenge.description}</p>
                        </div>
                      ))}
                    </div>
                  </section>

                  {selectedProject.solution && (
                    <section>
                      <h2 className="font-display text-2xl font-bold text-plum mb-5">The Solution</h2>
                      <p className="text-lg text-ink leading-relaxed">{selectedProject.solution}</p>
                    </section>
                  )}

                  {selectedProject.outcome && (
                    <section className="rounded-2xl bg-brandteal-50 border-l-4 border-brandteal p-6 md:p-8">
                      <h2 className="font-display text-2xl font-bold text-plum mb-4">The Outcome</h2>
                      <p className="text-lg text-plum leading-relaxed">{selectedProject.outcome}</p>
                    </section>
                  )}

                  {selectedProject.accessibility && (
                    <section>
                      <h2 className="font-display text-2xl font-bold text-plum mb-8">Accessibility testing</h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div className="bg-white p-6 rounded-2xl border border-violet-100 shadow-card">
                          <h3 className="font-display text-plum font-bold mb-4">Completed</h3>
                          <ul className="space-y-3 list-disc pl-5 text-ink text-base leading-relaxed marker:text-brandteal">
                            {selectedProject.accessibility.done.map(item => <li key={item}>{item}</li>)}
                          </ul>
                        </div>
                        <div className="bg-white p-6 rounded-2xl border border-violet-100 shadow-card">
                          <h3 className="font-display text-plum font-bold mb-4">Next</h3>
                          <ul className="space-y-3 list-disc pl-5 text-ink text-base leading-relaxed marker:text-lavender">
                            {selectedProject.accessibility.next.map(item => <li key={item}>{item}</li>)}
                          </ul>
                        </div>
                      </div>
                    </section>
                  )}

                  {selectedProject.detailImages.length > 0 && (
                    <section>
                      <h2 className="font-display text-2xl font-bold text-plum mb-8">Visual Design</h2>
                      <div className="grid grid-cols-1 gap-8">
                        {selectedProject.detailImages.map((img, idx) => (
                          <figure key={img} className="bg-white p-2 md:p-4 rounded-2xl border border-violet-100 shadow-card">
                            <a href={img} target="_blank" rel="noopener noreferrer" className="block rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-violet">
                              <img
                                src={img}
                                alt={selectedProject.detailCaptions?.[idx] ?? `${selectedProject.title}: design detail ${idx + 1}`}
                                className="w-full h-auto rounded-lg"
                                loading="lazy"
                              />
                              <span className="sr-only"> (opens full size in a new tab)</span>
                            </a>
                            {selectedProject.detailCaptions?.[idx] && (
                              <figcaption className="mt-3 px-1 text-base text-ink leading-relaxed">{selectedProject.detailCaptions[idx]}</figcaption>
                            )}
                          </figure>
                        ))}
                      </div>
                    </section>
                  )}
                </div>
              </div>

              {/* End-of-case navigation */}
              {next && (
                <nav aria-label="Continue" className="mt-20 pt-10 border-t border-violet-100 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                  <BackButton onClick={close} />
                  <button
                    type="button"
                    onClick={() => goTo(next)}
                    className="group text-left md:text-right flex items-center md:flex-row-reverse gap-4 rounded-2xl bg-white border border-violet-100 shadow-card hover:shadow-lift p-5 pr-6 transition-shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-violet"
                  >
                    <span aria-hidden="true" className="shrink-0 w-11 h-11 rounded-full bg-violet text-white flex items-center justify-center">
                      <ArrowRight size={20} />
                    </span>
                    <span>
                      <span className="block text-xs font-bold text-violet uppercase tracking-wider mb-1">Next case</span>
                      <span className="block font-display font-bold text-plum group-hover:text-violet transition-colors">{next.title}</span>
                    </span>
                  </button>
                </nav>
              )}
            </article>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
};
