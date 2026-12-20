import React, { useState, useEffect, useRef, useCallback } from 'react';
import { PROJECTS } from '../constants';
import { Project, Discipline } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Play } from 'lucide-react';

// Diagrams and case-study infographics are shown whole; photos and screens fill the frame.
const imgFit = (src: string) => (src.endsWith('.svg') || src.includes('-hero.') ? 'object-contain' : 'object-cover');
/** Infographic backdrop color, so letterboxing blends into the graphic. */
const frameBg = (src: string) => (src.includes('-hero.') ? 'bg-[#D3DEF7]' : 'bg-mist2');
const shortTitle = (p: Project) => p.title.split(':')[0];
/** Supporting images below the case; the top visual is not repeated. */
const evidence = (p: Project) => p.detailImages.filter(i => i !== (p.hero ?? p.image));
/** Thumbnail for the demo link: a screen from inside the demo, so it doesn't repeat the top visual. */
const demoThumb = (p: Project) => evidence(p)[0];

/** URL-friendly id for each case: the part of the title before the colon. */
export const caseSlug = (p: Project) =>
  shortTitle(p).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const CASE_PREFIX = '#case/';
const idFromHash = (hash: string): number | null => {
  if (!hash.startsWith(CASE_PREFIX)) return null;
  const slug = decodeURIComponent(hash.slice(CASE_PREFIX.length));
  return PROJECTS.find(p => caseSlug(p) === slug)?.id ?? null;
};

type Filter = 'all' | Discipline;
const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'gtm', label: 'GTM Enablement' },
  { id: 'learning', label: 'Learning Experience' },
];

const listFor = (f: Filter): Project[] => {
  if (f === 'all') return PROJECTS;
  // Cases that belong only to this filter come first; shared ones (e.g. The Discovery Lab) go last.
  return PROJECTS.filter(p => p.disciplines.includes(f)).sort((a, b) => a.disciplines.length - b.disciplines.length);
};

/** Mint or lilac surface by discipline, so the grid is easy to scan without relying on color alone (the label says it too). */
const tone = (p: Project) => (p.disciplines.includes('gtm') && !p.disciplines.includes('learning') ? 'bg-lilac text-plum' : 'bg-[#E3F7F3] text-mint-ink');

const btnPrimary =
  'inline-flex items-center gap-2 min-h-[44px] text-[1.0625rem] font-semibold text-mint-ink hover:text-plum underline-offset-4 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-plum focus-visible:ring-offset-2';

export const Portfolio: React.FC = () => {
  const [filter, setFilter] = useState<Filter>('all');
  const [selectedId, setSelectedId] = useState<number | null>(() => idFromHash(window.location.hash));
  const closeRef = useRef<HTMLButtonElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);
  const openedInApp = useRef(false);

  // Keep the open case in sync with the URL (#case/slug): Back button, shared links and the simulations' return links all work.
  useEffect(() => {
    const onHash = () => setSelectedId(idFromHash(window.location.hash));
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const close = useCallback(() => {
    if (openedInApp.current) {
      openedInApp.current = false;
      window.history.back();
      return;
    }
    window.history.replaceState(null, '', '#work');
    setSelectedId(null);
    window.setTimeout(() => document.getElementById('work')?.scrollIntoView(), 0);
  }, []);

  // Lock body scroll, focus the back button, close on Escape; return focus to the card on close.
  useEffect(() => {
    if (selectedId === null) {
      document.body.style.overflow = '';
      const t = lastTrigger.current;
      (t?.isConnected ? t : t?.dataset.case ? document.querySelector<HTMLElement>(`[data-case="${t.dataset.case}"]`) : null)?.focus();
      return;
    }
    document.body.style.overflow = 'hidden';
    const t = window.setTimeout(() => closeRef.current?.focus(), 50);
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [selectedId, close]);

  // Previous/next follow the active filter, so returning keeps the same context.
  const current = listFor(filter);
  const list = current.some(p => p.id === selectedId) ? current : PROJECTS;
  const index = list.findIndex(p => p.id === selectedId);
  const project = index >= 0 ? list[index] : undefined;
  const prev = index >= 0 && list.length > 1 ? list[(index - 1 + list.length) % list.length] : undefined;
  const next = index >= 0 && list.length > 1 ? list[(index + 1) % list.length] : undefined;

  const open = (p: Project, el: HTMLElement) => {
    lastTrigger.current = el;
    openedInApp.current = true;
    window.location.hash = CASE_PREFIX.slice(1) + caseSlug(p);
  };

  const goTo = (p: Project) => {
    window.history.replaceState(null, '', CASE_PREFIX + caseSlug(p));
    lastTrigger.current = document.querySelector<HTMLElement>(`[data-case="${caseSlug(p)}"]`);
    setSelectedId(p.id);
    scrollerRef.current?.scrollTo({ top: 0 });
    window.setTimeout(() => closeRef.current?.focus(), 50);
  };

  useEffect(() => {
    if (project && !lastTrigger.current) {
      lastTrigger.current = document.querySelector<HTMLElement>(`[data-case="${caseSlug(project)}"]`);
    }
  }, [project]);

  // A render helper, not a component, so the button keeps its DOM node and focus can return to it.
  const readCase = (p: Project, className = '', light = false) => (
    <button
      type="button"
      data-case={caseSlug(p)}
      onClick={(e) => open(p, e.currentTarget)}
      className={`${light ? 'inline-flex items-center gap-2 min-h-[44px] text-[1.0625rem] font-semibold text-white hover:text-mint underline-offset-4 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-plum' : btnPrimary} ${className}`}
      aria-label={`Read case study: ${shortTitle(p)}`}
    >
      Read case study <ArrowRight size={18} aria-hidden="true" />
    </button>
  );

  return (
    <section id="work" aria-labelledby="work-title" className="scroll-mt-16 px-4 sm:px-6 lg:px-8 py-14 md:py-20">
      <div className="max-w-[1240px] mx-auto">
        <h2 id="work-title" className="font-display text-[2rem] md:text-5xl md:leading-[1.15] font-bold tracking-tight text-plum mb-6">
          Selected work<span className="text-mint-ink">.</span>
        </h2>

        {/* Filters: the list updates in place; the active filter is shown by fill and by aria-pressed */}
        <div role="group" aria-label="Filter case studies" className="flex flex-wrap gap-2 mb-8">
          {FILTERS.map(f => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={`min-h-[44px] px-5 text-base font-semibold border-2 border-plum transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-mint-ink focus-visible:ring-offset-2 ${
                filter === f.id ? 'bg-plum text-white' : 'bg-white text-plum hover:bg-lilac'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">
          {`${FILTERS.find(f => f.id === filter)?.label}: ${current.length} case studies`}
        </p>

          <>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {current.map(p => (
                <article key={p.id} className="flex flex-col bg-white border border-lilac-strong">
                  <div className={`relative aspect-[16/10] overflow-hidden ${frameBg(p.image)}`}>
                    <img src={p.image} alt="" loading="lazy" width={1200} height={750} className={`w-full h-full ${imgFit(p.image)}`} />
                    {p.video && (
                      <span aria-hidden="true" className="keep-round absolute inset-0 m-auto w-12 h-12 bg-plum/90 text-white flex items-center justify-center">
                        <Play size={20} className="ml-0.5" />
                      </span>
                    )}
                  </div>
                  <p className={`px-5 py-2 text-sm font-semibold uppercase tracking-wider ${tone(p)}`}>{p.category}</p>
                  <div className="p-5 flex flex-col gap-2 flex-1">
                    <h3 className="font-display text-[1.375rem] md:text-[1.625rem] font-bold text-plum leading-snug">{shortTitle(p)}</h3>
                    <p className="text-ink text-base md:text-lg leading-relaxed">{p.description}</p>
                    <p className="text-[0.9375rem] text-ink">{p.year}</p>
                    <div className="mt-auto pt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
                      {readCase(p)}
                      {p.link && (
                        <a href={p.link.href} className="inline-flex items-center gap-1.5 min-h-[44px] text-base font-semibold text-plum underline underline-offset-4 hover:text-mint-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-plum">
                          {p.link.label} <ArrowUpRight size={15} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>

          </>
      </div>

      {/* Case study view */}
      <AnimatePresence>
        {project && (
          <motion.div
            ref={scrollerRef}
            key="case"
            className="fixed inset-0 z-[100] bg-white overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="sticky top-0 z-10 bg-white border-b border-lilac">
              <nav aria-label="Case navigation" className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
                <button
                  ref={closeRef}
                  type="button"
                  onClick={close}
                  className="inline-flex items-center gap-2 min-h-[44px] font-semibold text-mint-ink hover:text-plum focus:outline-none focus-visible:ring-2 focus-visible:ring-plum"
                >
                  <ArrowLeft size={18} aria-hidden="true" /> Back to work
                </button>
                <div className="flex items-center gap-1 sm:gap-4 text-sm">
                  <span className="hidden sm:inline text-ink">Case {index + 1} of {list.length}</span>
                  {prev && (
                    <button type="button" onClick={() => goTo(prev)} aria-label={`Previous case: ${shortTitle(prev)}`} className="min-h-[44px] px-2 font-semibold text-plum hover:text-mint-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-plum">
                      ← Previous
                    </button>
                  )}
                  {next && (
                    <button type="button" onClick={() => goTo(next)} aria-label={`Next case: ${shortTitle(next)}`} className="min-h-[44px] px-2 font-semibold text-plum hover:text-mint-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-plum">
                      Next →
                    </button>
                  )}
                </div>
              </nav>
            </div>

            <article className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
              {/* 01 Identification */}
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-mint-ink mb-3">{project.category}</p>
              <h2 id="case-title" className="font-display text-[2.1rem] leading-[1.1] md:text-5xl md:leading-[1.12] font-bold tracking-tight text-plum mb-3 [text-wrap:balance]">{project.title}</h2>
              {/* Hook: the project's main visual comes before the summary */}
              <figure className={`mt-5 mb-6 border border-lilac-strong ${frameBg(project.hero ?? project.image)}`}>
                {project.video ? (
                  <video
                    key={project.video}
                    src={project.video}
                    poster={project.image}
                    controls
                    muted
                    loop
                    playsInline
                    preload="none"
                    aria-label={project.videoLabel ?? project.title}
                    className="w-full h-auto max-h-[560px] bg-mist2"
                  />
                ) : (
                  <img
                    src={project.hero ?? project.image}
                    alt={project.heroAlt ?? project.imageAlt}
                    className="w-full h-auto max-h-[560px] object-contain"
                  />
                )}
              </figure>
              <p className="text-lg text-ink leading-relaxed max-w-[70ch] mb-1">{project.summary ?? project.description}</p>
              <p className="text-sm text-ink mb-6">{project.year}</p>

              {/* Demo first: a thumbnail card that reads clearly as clickable */}
              {project.link && (
                <a
                  href={project.link.href}
                  className="group mb-8 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 p-3 sm:pr-6 border-2 border-plum bg-white hover:bg-lilac transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-mint-ink focus-visible:ring-offset-2"
                >
                  <span className="relative block shrink-0 w-full sm:w-56 aspect-[16/10] overflow-hidden bg-lilac border border-lilac-strong">
                    {demoThumb(project) && (
                      <img src={demoThumb(project)} alt="" width={448} height={280} className={`w-full h-full ${imgFit(demoThumb(project)!)} transition-transform duration-300 group-hover:scale-105`} />
                    )}
                    <span aria-hidden="true" className="keep-round absolute inset-0 m-auto w-12 h-12 bg-plum/90 text-white flex items-center justify-center">
                      <Play size={20} className="ml-0.5" />
                    </span>
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="block text-sm font-semibold uppercase tracking-[0.12em] text-mint-ink mb-1">
                      Interactive demo{project.demoDuration ? ` · ${project.demoDuration}` : ''}
                    </span>
                    <span className="flex items-center gap-2 font-display text-xl md:text-2xl font-bold text-plum">
                      {project.link.label} <ArrowRight size={22} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                    </span>
                    {project.link.note && <span className="block mt-1 text-base text-ink leading-relaxed">{project.link.note}</span>}
                  </span>
                </a>
              )}

              {/* 02 Executive summary */}
              <dl className="grid sm:grid-cols-2 border-t border-l border-lilac-strong bg-mist2 mb-6">
                {[
                  ['Role', project.role],
                  ['Timeline', project.timeline],
                  ['Scope', project.scope],
                  ['Audience', project.audience],
                ].filter(([, v]) => v).map(([k, v]) => (
                  <div key={k} className="p-5 border-b border-r border-lilac-strong">
                    <dt className="font-semibold text-mint-ink mb-1">{k}</dt>
                    <dd className="text-plum text-base md:text-lg leading-relaxed">{v}</dd>
                  </div>
                ))}
              </dl>

              {/* 03 Key insight */}
              {project.keyInsight && (
                <aside aria-label="Key insight" className="bg-[#E3F7F3] border-l-4 border-mint-ink p-5 md:p-6 mb-8">
                  <p className="text-sm font-semibold uppercase tracking-[0.12em] text-mint-ink mb-2">Key insight</p>
                  <p className="font-display text-xl md:text-2xl font-bold leading-snug text-plum">{project.keyInsight}</p>
                </aside>
              )}


              <div className="space-y-12">
                <section>
                  <h3 className="font-display text-2xl md:text-[1.75rem] font-bold text-plum mb-4">Challenge</h3>
                  <p className="text-lg text-ink leading-relaxed max-w-[70ch]">{project.overview}</p>
                  {project.challenges.length > 0 && (
                    <ul className="mt-6 grid md:grid-cols-2 gap-4">
                      {project.challenges.map(c => (
                        <li key={c.title} className="border border-lilac-strong p-5">
                          <p className="font-bold text-plum mb-2">{c.title}</p>
                          <p className="text-ink text-base md:text-lg leading-relaxed">{c.description}</p>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>

                {project.decisions && (
                  <section>
                    <h3 className="font-display text-2xl md:text-[1.75rem] font-bold text-plum mb-4">Design decisions</h3>
                    <ol className="grid md:grid-cols-3 gap-4">
                      {project.decisions.items.map((d, i) => (
                        <li key={d.title} className="border-t-4 border-lilac-strong bg-mist2 p-5">
                          <span className="block text-sm font-bold text-mint-ink mb-2">{String(i + 1).padStart(2, '0')}</span>
                          <p className="font-bold text-plum mb-2">{d.title}</p>
                          <p className="text-ink text-base md:text-lg leading-relaxed">{d.description}</p>
                        </li>
                      ))}
                    </ol>
                  </section>
                )}

                {project.solution && (
                  <section>
                    <h3 className="font-display text-2xl md:text-[1.75rem] font-bold text-plum mb-4">Delivery</h3>
                    <p className="text-lg text-ink leading-relaxed max-w-[70ch]">{project.solution}</p>
                    <p className="mt-5 text-[0.9375rem] text-ink"><span className="font-semibold text-plum">Tools: </span>{project.tools.join(' · ')}</p>
                  </section>
                )}

                {evidence(project).length > 0 && (
                  <section>
                    <h3 className="font-display text-2xl md:text-[1.75rem] font-bold text-plum mb-4">Evidence</h3>
                    <div className="grid gap-6">
                      {evidence(project).map(img => {
                        const di = project.detailImages.indexOf(img);
                        const caption = project.detailCaptions?.[di];
                        return (
                          <figure key={img} className="border border-lilac-strong bg-white">
                            <a href={img} target="_blank" rel="noopener noreferrer" className="block bg-mist2 focus:outline-none focus-visible:ring-2 focus-visible:ring-plum">
                              <img src={img} alt="" loading="lazy" className="w-full h-auto" />
                              <span className="sr-only">Open full-size image in a new tab</span>
                            </a>
                            {caption && <figcaption className="p-4 text-[0.9375rem] md:text-base text-ink leading-relaxed">{caption}</figcaption>}
                          </figure>
                        );
                      })}
                    </div>
                  </section>
                )}

                {project.accessibility && (
                  <section>
                    <h3 className="font-display text-2xl md:text-[1.75rem] font-bold text-plum mb-4">Accessibility testing</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="border border-lilac-strong p-5">
                        <p className="font-bold text-plum mb-3">Completed</p>
                        <ul className="space-y-2 list-disc pl-5 text-ink leading-relaxed marker:text-mint-ink">{project.accessibility.done.map(x => <li key={x}>{x}</li>)}</ul>
                      </div>
                      <div className="border border-lilac-strong p-5">
                        <p className="font-bold text-plum mb-3">Next</p>
                        <ul className="space-y-2 list-disc pl-5 text-ink leading-relaxed marker:text-plum">{project.accessibility.next.map(x => <li key={x}>{x}</li>)}</ul>
                      </div>
                    </div>
                  </section>
                )}

                {project.outcome && (
                  <section className="bg-plum text-white p-6 md:p-8">
                    <h3 className="font-display text-2xl md:text-[1.75rem] font-bold text-white mb-3">Outcome<span className="text-mint">.</span></h3>
                    <p className="text-lg md:text-xl leading-relaxed max-w-[68ch]">{project.outcome}</p>
                  </section>
                )}
              </div>

              <nav aria-label="Continue" className="mt-14 pt-8 border-t border-lilac flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
                <button type="button" onClick={close} className="inline-flex items-center gap-2 min-h-[44px] font-semibold text-mint-ink hover:text-plum focus:outline-none focus-visible:ring-2 focus-visible:ring-plum">
                  <ArrowLeft size={18} aria-hidden="true" /> Back to work
                </button>
                <a href="#contact" onClick={() => { openedInApp.current = false; setSelectedId(null); }} className="inline-flex items-center min-h-[44px] font-semibold text-plum underline underline-offset-4 hover:text-mint-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-plum">
                  Get in touch
                </a>
                {next && (
                  <button type="button" onClick={() => goTo(next)} className="inline-flex items-center gap-2 min-h-[44px] text-left font-semibold text-mint-ink hover:text-plum focus:outline-none focus-visible:ring-2 focus-visible:ring-plum">
                    Next case: {shortTitle(next)} <ArrowRight size={18} aria-hidden="true" />
                  </button>
                )}
              </nav>
            </article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
