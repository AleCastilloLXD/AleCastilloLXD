import React from 'react';

/** Short and factual: trajectory, performance focus, international work, with AI and accessibility shown through real examples. */
const POINTS = [
  {
    title: 'Performance first',
    text: 'I start from what people need to do differently. At a global SaaS company, a call simulation built from real Gong recordings showed sellers needed product depth, not discovery training, and that finding shaped the whole program.',
  },
  {
    title: 'Accessible by default',
    text: 'I design to WCAG from the first storyboard. The Discovery Lab and The Front Desk were checked keyboard-only, reflow to 320 px and respect reduced-motion settings; screen reader testing is next on the list.',
  },
  {
    title: 'AI with human judgment',
    text: 'I use AI to prototype and build faster: both simulations here were built with AI-assisted coding, and NotebookLM helped prototype the Hand Hygiene recreation. Every learning decision stays mine.',
  },
];

export const About: React.FC = () => (
  <section id="about" aria-labelledby="about-title" className="scroll-mt-16 px-4 sm:px-6 lg:px-8 py-14 md:py-20">
    <div className="max-w-[1240px] mx-auto grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
      <div>
        <h2 id="about-title" className="font-display text-[2rem] md:text-[2.75rem] font-bold tracking-tight text-plum mb-5">
          About me<span className="text-mint-ink">.</span>
        </h2>
        <p className="text-lg text-ink leading-relaxed mb-4">
          For 10 years I've designed learning for people who need to perform: eight years of healthcare compliance e-learning at
          MedTrainer, including modules for clinics in tribal and remote US communities, then global sales enablement for
          sellers across NORAM and EMEA at SaaS companies.
        </p>
        <p className="text-lg text-ink leading-relaxed">
          I work remotely from Querétaro, Mexico, on US Central Time, in English and Spanish, alongside enablement
          teams, subject-matter experts and partners.
        </p>
      </div>
      <ul className="divide-y divide-lilac border-y border-lilac">
        {POINTS.map(p => (
          <li key={p.title} className="py-6 grid sm:grid-cols-[12rem_minmax(0,1fr)] gap-2 sm:gap-6">
            <p className="font-display text-lg font-bold text-plum">{p.title}</p>
            <p className="text-ink leading-relaxed">{p.text}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
